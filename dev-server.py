#!/usr/bin/env python3
"""Local Wi-Fi dev server with no-cache headers and live-reload version endpoint."""
import http.server
import os
import socket
import socketserver

PORT = 8765
ROOT = os.path.dirname(os.path.abspath(__file__))


def get_lan_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


def get_project_mtime():
    latest = 0.0
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in ("site-web", ".git", "__pycache__")]
        for fn in filenames:
            if fn.endswith((".html", ".css", ".js", ".jpg", ".png", ".json", ".m4a")):
                try:
                    m = os.path.getmtime(os.path.join(dirpath, fn))
                    if m > latest:
                        latest = m
                except OSError:
                    pass
    return f"{latest:.3f}"


class DevHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        super().end_headers()

    def do_GET(self):
        if self.path.split("?")[0] == "/__version":
            payload = get_project_mtime().encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return
        super().do_GET()

    def log_message(self, format, *args):
        pass


class ReusableTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    lan_ip = get_lan_ip()
    with ReusableTCPServer(("0.0.0.0", PORT), DevHandler) as httpd:
        print(f"LOCAL_URL=http://localhost:{PORT}/", flush=True)
        print(f"LAN_URL=http://{lan_ip}:{PORT}/", flush=True)
        httpd.serve_forever()
