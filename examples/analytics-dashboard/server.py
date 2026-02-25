import http.server
import socketserver

class CustomHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add your custom headers here
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("X-Custom-Header", "MyCustomValue")
        super().end_headers()

PORT = 5174

with socketserver.TCPServer(("", PORT), CustomHandler) as httpd:
    print(f"Serving on port {PORT}")
    httpd.serve_forever()