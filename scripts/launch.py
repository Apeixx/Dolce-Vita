"""Serve only the packaged game on loopback for Chromium desktops that block file URLs."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from subprocess import Popen
from sys import argv
from urllib.request import urlopen

directory = Path(__file__).resolve().parents[1] / 'dist'
address = ('127.0.0.1', 38527)
url = 'http://%s:%s/' % address

class Game(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path != '/' or self.headers.get('Host') != '%s:%s' % address:
            self.send_error(404)
            return
        content = (directory / 'Dolce Vita.html').read_bytes()
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=UTF-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(content)))
        self.send_header('X-Dolce-Vita', '1')
        self.end_headers()
        self.wfile.write(content)

if __name__ == '__main__':
    try:
        server = ThreadingHTTPServer(address, Game)
    except OSError:
        with urlopen(url,timeout=2) as response:
            if response.headers.get('X-Dolce-Vita')!='1':
                raise RuntimeError('Port already in use')
        server = None
    if len(argv)>1:
        Popen([argv[1],url])
    if server:
        server.serve_forever()
