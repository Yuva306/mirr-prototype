"""Static server for the prototype with caching disabled (so edits show up on reload)."""
import http.server, os, sys

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 5180
    print(f"Open http://localhost:{port}", flush=True)
    http.server.ThreadingHTTPServer(("", port), NoCache).serve_forever()
