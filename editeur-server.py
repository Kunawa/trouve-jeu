#!/usr/bin/env python3
"""
Serveur local pour l'Éditeur Visuel de Scénario (Trouvé — Téléphone Perdu).
Permet d'écrire des discussions Messages, des appels 5 secondes et de publier sur Samsung sans coder.
"""
import http.server
import json
import os
import re
import socketserver
import subprocess
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PORT = 8766


def safe_slug(name: str, fallback: str = "perso") -> str:
    n = unicodedata.normalize("NFD", str(name or ""))
    n = "".join(ch for ch in n if unicodedata.category(ch) != "Mn")
    n = re.sub(r"[^a-zA-Z0-9_-]+", "_", n.strip().lower()).strip("_")
    return n or fallback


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


def list_call_audios():
    folder = ROOT / "media" / "appels"
    folder.mkdir(parents=True, exist_ok=True)
    exts = {".mp3", ".m4a", ".wav", ".ogg"}
    return sorted(
        f.name for f in folder.iterdir()
        if f.is_file() and not f.name.startswith(".") and f.suffix.lower() in exts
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
        if self.path in ("/", "/index.html", "/editeur-scenario.html"):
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

        if self.path == "/api/data":
            cfg_path = ROOT / "config" / "codes.json"
            cfg = {}
            if cfg_path.exists():
                try:
                    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
                except Exception:
                    cfg = {}
            self._send_json({
                "messages": read_json_folder("scenario/messages"),
                "appels": read_json_folder("scenario/appels"),
                "config": cfg,
                "callAudios": list_call_audios(),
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
            c = subprocess.run(
                ["git", "commit", "-m", "Mise a jour scenario depuis Editeur Visuel"],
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
            self._send_json({"ok": True, "message": "Publié sur GitHub ! Ton Samsung va se mettre à jour automatiquement.", "log": build_msg})
            return

        self.send_error(404)

    def log_message(self, fmt, *args):
        pass


class ReusableServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True


if __name__ == "__main__":
    print(f"Éditeur Visuel de Scénario lancé sur http://localhost:{PORT}")
    with ReusableServer(("127.0.0.1", PORT), EditorHandler) as httpd:
        httpd.serve_forever()
