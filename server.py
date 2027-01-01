#!/usr/bin/env python3
"""
The Vantage - Zimbabwe Mall Development Portal
Simple HTTP server with JSON API endpoint
"""

import http.server
import json
import os
import urllib.parse
from pathlib import Path

BASE_DIR = Path(__file__).parent
DATA_FILE = BASE_DIR / "data.json"
PORT = int(os.environ.get("PORT", 8080))

# Only these extensions may be served as static files. This keeps source
# files (server.py, .md notes, etc.) and dotfiles from ever being sent
# to a client, even though they live in the same folder as index.html.
STATIC_EXTENSIONS = {".html", ".css", ".js", ".json", ".ico", ".png",
                      ".jpg", ".jpeg", ".svg", ".webp", ".woff", ".woff2"}

MIME_TYPES = {
    ".html": "text/html",
    ".css":  "text/css",
    ".js":   "application/javascript",
    ".json": "application/json",
    ".ico":  "image/x-icon",
    ".png":  "image/png",
    ".jpg":  "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg":  "image/svg+xml",
    ".webp": "image/webp",
    ".woff": "font/woff",
    ".woff2":"font/woff2",
}


def load_data():
    with open(DATA_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


class VantageHandler(http.server.BaseHTTPRequestHandler):

    def log_message(self, fmt, *args):
        print(f"  {self.address_string()} [{self.log_date_time_string()}] {fmt % args}")

    def send_json(self, data, status=200):
        body = json.dumps(data, indent=2).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def send_file(self, path: Path):
        suffix = path.suffix.lower()
        mime = MIME_TYPES.get(suffix, "application/octet-stream")
        try:
            with open(path, "rb") as f:
                content = f.read()
            self.send_response(200)
            self.send_header("Content-Type", mime)
            self.send_header("Content-Length", str(len(content)))
            self.end_headers()
            self.wfile.write(content)
        except FileNotFoundError:
            self.send_error(404, f"File not found: {path.name}")

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path   = parsed.path.rstrip("/") or "/"
        query  = urllib.parse.parse_qs(parsed.query)

        try:
            # --- API routes ---
            if path == "/api/malls":
                data = load_data()
                self.send_json(data["malls"])

            elif path.startswith("/api/mall/"):
                mall_id = path.split("/")[-1]
                data    = load_data()
                mall    = next((m for m in data["malls"] if str(m["id"]) == mall_id), None)
                if mall:
                    self.send_json(mall)
                else:
                    self.send_json({"error": "Mall not found"}, 404)

            elif path == "/api/stats":
                data = load_data()
                self.send_json(data["stats"])

            elif path == "/api/data":
                self.send_json(load_data())

            # --- Static files ---
            elif path == "/" or path == "/index.html":
                self.send_file(BASE_DIR / "index.html")

            else:
                rel = path.lstrip("/")
                target = (BASE_DIR / rel).resolve()
                base = BASE_DIR.resolve()

                is_inside   = target == base or base in target.parents
                is_allowed  = target.suffix.lower() in STATIC_EXTENSIONS
                is_hidden   = any(part.startswith(".") for part in target.relative_to(base).parts) if is_inside else True

                if is_inside and is_allowed and not is_hidden:
                    self.send_file(target)
                else:
                    self.send_error(403, "Forbidden")

        except FileNotFoundError:
            self.send_json({"error": "Data file not found on server"}, 500)
        except json.JSONDecodeError:
            self.send_json({"error": "Data file is malformed"}, 500)
        except Exception as exc:
            self.send_json({"error": "Internal server error", "detail": str(exc)}, 500)


def main():
    print("=" * 60)
    print("  THE VANTAGE — Zimbabwe Mall Development Portal")
    print("=" * 60)
    print(f"  Server running at: http://localhost:{PORT}")
    print(f"  API endpoint:      http://localhost:{PORT}/api/data")
    print("  Press Ctrl+C to stop\n")

    server = http.server.HTTPServer(("", PORT), VantageHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n  Server stopped.")


if __name__ == "__main__":
    main()
