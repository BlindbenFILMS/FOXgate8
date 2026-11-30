# a local copy of the live site for testing: files from the working copy first, anything missing is fetched once from the public GitHub repo and kept in ../cache
import http.server, os, sys, time, urllib.request, urllib.parse, urllib.error, mimetypes, socketserver
ROOT = '/home/claude/ap/repo'; CACHE = '/home/claude/ap/cache'; RAW = 'https://raw.githubusercontent.com/blindbenfilms/FOXgate8/main/'
mimetypes.add_type('text/javascript', '.js'); mimetypes.add_type('application/json', '.json'); mimetypes.add_type('font/woff2', '.woff2'); mimetypes.add_type('image/webp', '.webp'); mimetypes.add_type('model/gltf-binary', '.glb')
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        path = urllib.parse.unquote(self.path.split('?')[0].split('#')[0]).lstrip('/')
        if path == '' or path.endswith('/'): path += 'index.html'
        if '..' in path: self.send_error(400); return
        f = os.path.join(ROOT, path)
        if not os.path.isfile(f):
            f = os.path.join(CACHE, path)
            if not os.path.isfile(f):
                if os.path.isfile(f + '.404'): self.send_error(404); return
                data = None
                for attempt in range(6):
                    try:
                        data = urllib.request.urlopen(RAW + urllib.parse.quote(path), timeout=40).read(); break
                    except urllib.error.HTTPError as e:
                        if e.code == 429: time.sleep(4 + attempt * 3); continue
                        if e.code == 404:
                            os.makedirs(os.path.dirname(f), exist_ok=True); open(f + '.404', 'w').close()
                        sys.stderr.write('MISSING %s %s\n' % (path, e)); self.send_error(404); return
                    except Exception as e:
                        time.sleep(2)
                if data is None: sys.stderr.write('GAVE UP %s\n' % path); self.send_error(404); return
                os.makedirs(os.path.dirname(f), exist_ok=True); open(f, 'wb').write(data); sys.stderr.write('fetched %s (%d)\n' % (path, len(data)))
        data = open(f, 'rb').read(); self.send_response(200); self.send_header('Content-Type', mimetypes.guess_type(f)[0] or 'application/octet-stream'); self.send_header('Content-Length', str(len(data))); self.send_header('Cache-Control', 'no-store'); self.end_headers()
        try: self.wfile.write(data)
        except Exception: pass
    do_HEAD = do_GET
class S(socketserver.ThreadingMixIn, http.server.HTTPServer): daemon_threads = True; allow_reuse_address = True
S(('127.0.0.1', 8766), H).serve_forever()
