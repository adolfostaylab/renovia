#!/usr/bin/env python3
"""Tiny static server for the renovia site.

Run from anywhere:  python3 renovia/serve.py
Then open:          http://localhost:4871
"""
import functools
import http.server
import os
import socketserver

ROOT = os.path.dirname(os.path.abspath(__file__))
PORT = 4871

Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    with Server(("", PORT), Handler) as httpd:
        print("renovia → http://localhost:%d  (Ctrl+C to stop)" % PORT)
        httpd.serve_forever()
