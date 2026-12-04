#!/usr/bin/env python3
"""
Serveur local pour l'Éditeur Visuel — Rose is Alive.
Gère Messages, Appels 5s, Kefa, Photos, Notes, Dictaphone, Surfari, NéoBanque,
Amazoof, Messagerie vocale, Musique, Plans, Médias (upload direct) et publication GitHub.
"""
import base64
import http.server
import json
import mimetypes
import re
import socketserver
import subprocess
import sys
import unicodedata
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PORT = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 8766

ALLOWED_APP_FILES = {
    "kefa": {"profils": {}, "publications": [], "dms": []},
    "notes": [],
    "photos": [],
    "dictaphone": [],
    "surfari": [],
    "banque": {"solde": "1 248,60 €", "carte": "4912", "iban": "FR76 •••• 9042", "transactions": []},
    "amazoof": {"commandes": [], "catalogue": []},
    "voicemails": [],
    "musique": [],
    "plans": [],
    "fichiers": [],
}

ALLOWED_MEDIA_FOLDERS = {
    "photos",
    "fichiers",
    "enregistrements",
    "boite-vocale",
    "appels",
    "musique",
    "icones",
    "fonds-ecran",
}


def safe_slug(name: str, fallback: str = "perso") -> str:
    n = unicodedata.normalize("NFD", str(name or ""))
    n = "".join(ch for ch in n if unicodedata.category(ch) != "Mn")
    n = re.sub(r"[^a-zA-Z0-9_-]+", "_", n.strip().lower()).strip("_")
    return n or fallback


def safe_filename(name: str) -> str:
    base = Path(str(name or "fichier")).name
    stem = safe_slug(Path(base).stem, "media")
    ext = re.sub(r"[^a-zA-Z0-9.]", "", Path(base).suffix.lower())
    return f"{stem}{ext}"


def run_build():
    proc = subprocess.run(
        ["node", "build.js"],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
    )
    return proc.returncode == 0, (proc.stdout + proc.stderr).strip()


def read_json_folder(rel_dir: str):
    folder = ROOT / rel_dir
    folder.mkdir(parents=True, exist_ok=True)
    results = []
    for f in sorted(folder.iterdir()):
        if not f.is_file() or f.name.startswith(".") or f.name.startswith("_") or f.suffix.lower() != ".json":
            continue
        try:
            data = json.loads(f.read_text(encoding="utf-8"))
            data["_filename"] = f.name
            results.append(data)
        except Exception as exc:
            results.append({"_filename": f.name, "_error": str(exc)})
    return results


def read_app_json(app_key: str):
    default_val = ALLOWED_APP_FILES[app_key]
    p = ROOT / "scenario" / f"{app_key}.json"
    if not p.exists():
        return json.loads(json.dumps(default_val))
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return json.loads(json.dumps(default_val))


def write_app_json(app_key: str, data):
    folder = ROOT / "scenario"
    folder.mkdir(parents=True, exist_ok=True)
    p = folder / f"{app_key}.json"
    p.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def list_media_folder(folder_name: str):
    folder = ROOT / "media" / folder_name
    folder.mkdir(parents=True, exist_ok=True)
    return sorted(
        f.name
        for f in folder.iterdir()
        if f.is_file() and not f.name.startswith(".")
    )


class EditorHandler(http.server.BaseHTTPRequestHandler):
    def _send_json(self, payload, status=200):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def _read_json_body(self):
        length = int(self.headers.get("Content-Length", "0") or 0)
        raw = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        req_path = urllib.parse.unquote(parsed.path)

        if req_path in ("/", "/index.html", "/editeur-scenario.html"):
            html_path = ROOT / "editeur-scenario.html"
            if not html_path.exists():
                self.send_error(404, "editeur-scenario.html introuvable")
                return
            data = html_path.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)
            return

        if req_path.startswith("/media/"):
            rel = req_path[len("/media/"):]
            parts = Path(rel).parts
            if len(parts) == 2 and parts[0] in ALLOWED_MEDIA_FOLDERS:
                target = ROOT / "media" / parts[0] / parts[1]
                if target.is_file():
                    ctype, _ = mimetypes.guess_type(str(target))
                    data = target.read_bytes()
                    self.send_response(200)
                    self.send_header("Content-Type", ctype or "application/octet-stream")
                    self.send_header("Content-Length", str(len(data)))
                    self.send_header("Cache-Control", "no-store")
                    self.end_headers()
                    self.wfile.write(data)
                    return
            self.send_error(404)
            return

        if req_path == "/api/data":
            cfg_path = ROOT / "config" / "codes.json"
            cfg = {}
            if cfg_path.exists():
                try:
                    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
                except Exception:
                    cfg = {}
            apps_payload = {k: read_app_json(k) for k in ALLOWED_APP_FILES}
            media_payload = {k: list_media_folder(k) for k in ALLOWED_MEDIA_FOLDERS}
            self._send_json({
                "messages": read_json_folder("scenario/messages"),
                "appels": read_json_folder("scenario/appels"),
                "config": cfg,
                "apps": apps_payload,
                "media": media_payload,
                "callAudios": media_payload.get("appels", []),
            })
            return

        self.send_error(404)

    def do_POST(self):
        try:
            body = self._read_json_body()
        except Exception as exc:
            self._send_json({"ok": False, "error": f"JSON invalide : {exc}"}, 400)
            return

        if self.path == "/api/save-message":
            old_file = body.pop("_oldFilename", None)
            body.pop("_filename", None)
            body.pop("_dirty", None)
            slug = safe_slug(body.get("id") or body.get("nom"), "discussion")
            body["id"] = slug
            folder = ROOT / "scenario" / "messages"
            folder.mkdir(parents=True, exist_ok=True)
            target = folder / f"{slug}.json"
            if old_file and old_file != target.name and not old_file.startswith("_"):
                old_p = folder / Path(old_file).name
                if old_p.exists():
                    old_p.unlink()
            target.write_text(json.dumps(body, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            ok, msg = run_build()
            self._send_json({"ok": ok, "filename": target.name, "buildOutput": msg})
            return

        if self.path == "/api/delete-message":
            fname = Path(str(body.get("filename", ""))).name
            p = ROOT / "scenario" / "messages" / fname
            if fname and not fname.startswith("_") and p.exists():
                p.unlink()
            ok, msg = run_build()
            self._send_json({"ok": ok, "buildOutput": msg})
            return

        if self.path == "/api/save-call":
            old_file = body.pop("_oldFilename", None)
            body.pop("_filename", None)
            body.pop("_dirty", None)
            slug = safe_slug(body.get("contactId") or body.get("nom"), "appel")
            body["contactId"] = slug
            folder = ROOT / "scenario" / "appels"
            folder.mkdir(parents=True, exist_ok=True)
            target = folder / f"{slug}.json"
            if old_file and old_file != target.name and not old_file.startswith("_"):
                old_p = folder / Path(old_file).name
                if old_p.exists():
                    old_p.unlink()
            target.write_text(json.dumps(body, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            ok, msg = run_build()
            self._send_json({"ok": ok, "filename": target.name, "buildOutput": msg})
            return

        if self.path == "/api/delete-call":
            fname = Path(str(body.get("filename", ""))).name
            p = ROOT / "scenario" / "appels" / fname
            if fname and not fname.startswith("_") and p.exists():
                p.unlink()
            ok, msg = run_build()
            self._send_json({"ok": ok, "buildOutput": msg})
            return

        if self.path == "/api/save-app":
            app_key = str(body.get("app") or "")
            if app_key not in ALLOWED_APP_FILES:
                self._send_json({"ok": False, "error": f"Application inconnue : {app_key}"}, 400)
                return
            write_app_json(app_key, body.get("data"))
            ok, msg = run_build()
            self._send_json({"ok": ok, "app": app_key, "buildOutput": msg})
            return

        if self.path == "/api/upload-media":
            folder_name = str(body.get("folder") or "")
            if folder_name not in ALLOWED_MEDIA_FOLDERS:
                self._send_json({"ok": False, "error": "Dossier média non autorisé"}, 400)
                return
            b64 = str(body.get("dataBase64") or "")
            if "," in b64:
                b64 = b64.split(",", 1)[1]
            try:
                raw_bytes = base64.b64decode(b64)
            except Exception as exc:
                self._send_json({"ok": False, "error": f"Base64 invalide : {exc}"}, 400)
                return
            fname = safe_filename(body.get("filename") or "fichier.bin")
            dest_dir = ROOT / "media" / folder_name
            dest_dir.mkdir(parents=True, exist_ok=True)
            dest = dest_dir / fname
            dest.write_bytes(raw_bytes)
            ok, msg = run_build()
            self._send_json({
                "ok": ok,
                "folder": folder_name,
                "filename": fname,
                "src": f"/media/{folder_name}/{urllib.parse.quote(fname)}",
                "buildOutput": msg,
            })
            return

        if self.path == "/api/delete-media":
            folder_name = str(body.get("folder") or "")
            fname = Path(str(body.get("filename") or "")).name
            if folder_name not in ALLOWED_MEDIA_FOLDERS or not fname or fname.startswith("."):
                self._send_json({"ok": False, "error": "Paramètres invalides"}, 400)
                return
            target = ROOT / "media" / folder_name / fname
            if target.exists():
                target.unlink()
            ok, msg = run_build()
            self._send_json({"ok": ok, "buildOutput": msg})
            return

        if self.path == "/api/save-config":
            cfg_path = ROOT / "config" / "codes.json"
            cfg_path.parent.mkdir(parents=True, exist_ok=True)
            cfg_path.write_text(json.dumps(body, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            ok, msg = run_build()
            self._send_json({"ok": ok, "buildOutput": msg})
            return

        if self.path == "/api/save-all":
            msg_folder = ROOT / "scenario" / "messages"
            call_folder = ROOT / "scenario" / "appels"
            msg_folder.mkdir(parents=True, exist_ok=True)
            call_folder.mkdir(parents=True, exist_ok=True)

            saved_msgs = []
            for item in body.get("messages") or []:
                m = dict(item)
                old_file = m.pop("_oldFilename", None)
                m.pop("_filename", None)
                m.pop("_dirty", None)
                slug = safe_slug(m.get("id") or m.get("nom"), "discussion")
                m["id"] = slug
                target = msg_folder / f"{slug}.json"
                if old_file and old_file != target.name and not old_file.startswith("_"):
                    old_p = msg_folder / Path(old_file).name
                    if old_p.exists():
                        old_p.unlink()
                target.write_text(json.dumps(m, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
                saved_msgs.append(target.name)

            saved_calls = []
            for item in body.get("appels") or []:
                c = dict(item)
                old_file = c.pop("_oldFilename", None)
                c.pop("_filename", None)
                c.pop("_dirty", None)
                slug = safe_slug(c.get("contactId") or c.get("nom"), "appel")
                c["contactId"] = slug
                target = call_folder / f"{slug}.json"
                if old_file and old_file != target.name and not old_file.startswith("_"):
                    old_p = call_folder / Path(old_file).name
                    if old_p.exists():
                        old_p.unlink()
                target.write_text(json.dumps(c, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
                saved_calls.append(target.name)

            if isinstance(body.get("apps"), dict):
                for app_key, app_val in body["apps"].items():
                    if app_key in ALLOWED_APP_FILES:
                        write_app_json(app_key, app_val)

            if isinstance(body.get("config"), dict):
                cfg_path = ROOT / "config" / "codes.json"
                cfg_path.parent.mkdir(parents=True, exist_ok=True)
                cfg_path.write_text(json.dumps(body["config"], ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

            ok, msg = run_build()
            self._send_json({"ok": ok, "savedMessages": saved_msgs, "savedCalls": saved_calls, "buildOutput": msg})
            return

        if self.path == "/api/publish":
            ok, build_msg = run_build()
            if not ok:
                self._send_json({"ok": False, "error": build_msg}, 500)
                return
            subprocess.run(["git", "add", "-A"], cwd=str(ROOT), capture_output=True, text=True)
            subprocess.run(
                ["git", "commit", "-m", "Mise a jour Rose is Alive depuis Editeur Visuel"],
                cwd=str(ROOT),
                capture_output=True,
                text=True,
            )
            p = subprocess.run(
                ["git", "push", "origin", "main"],
                cwd=str(ROOT),
                capture_output=True,
                text=True,
            )
            if p.returncode != 0:
                self._send_json({"ok": False, "error": (p.stderr or p.stdout).strip()}, 500)
                return
            self._send_json({
                "ok": True,
                "message": "Publié sur GitHub ! Ton Samsung va se mettre à jour automatiquement.",
                "log": build_msg,
            })
            return

        self.send_error(404)

    def log_message(self, fmt, *args):
        pass


class ReusableServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    print(f"Éditeur Visuel — Rose is Alive lancé sur http://localhost:{PORT}")
    with ReusableServer(("127.0.0.1", PORT), EditorHandler) as httpd:
        httpd.serve_forever()
