"""Local web server for the browser tests:  python3 tests/serve.py 8000

Like "python3 -m http.server", but with a longer queue. The site loads more than ten files at once, and the
standard queue has only 5 places. When it is full, a connection can hang and a test waits for 30 seconds.
"""
import functools
import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

DOCS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "docs")


class Server(ThreadingHTTPServer):
    request_queue_size = 128


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    Server(("127.0.0.1", port), functools.partial(Quiet, directory=DOCS)).serve_forever()
