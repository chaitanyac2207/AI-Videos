# -*- coding: utf-8 -*-
"""
Rock-solid Cloudflare tunnel runner:
- Starts Remotion Studio on port 3000 if not open
- Runs cloudflared logging to file (avoids pipe deadlock)
- Stays permanently connected to Cloudflare edge
"""
import os
import re
import socket
import subprocess
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

def is_port_open(port=3000):
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    res = s.connect_ex(('127.0.0.1', port))
    s.close()
    return res == 0

print("Checking Remotion Studio on port 3000...")
remotion_proc = None

if not is_port_open(3000):
    print("Port 3000 is closed. Launching Remotion Studio...")
    remotion_proc = subprocess.Popen(
        ['npx.cmd', 'remotion', 'studio', '--no-open', '--port=3000'],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL
    )
    for i in range(25):
        time.sleep(1)
        if is_port_open(3000):
            print(f"Remotion Studio is now active on port 3000! ({i+1}s)")
            break
        print(f"Waiting for Studio... ({i+1}s)")

if not is_port_open(3000):
    print("Warning: Port 3000 not responding, continuing anyway...")
else:
    print("Confirmed: Remotion Studio is listening on port 3000.")

log_path = os.path.join(ROOT, "cloudflared.log")
log_f = open(log_path, "w", encoding="utf-8")

cf_path = os.path.join(ROOT, "cloudflared.exe")
print("Starting Cloudflare Tunnel...")
cf_proc = subprocess.Popen(
    [cf_path, 'tunnel', '--url', 'http://localhost:3000'],
    stdout=log_f,
    stderr=log_f
)

tunnel_url = None
start = time.time()
while time.time() - start < 25:
    time.sleep(1)
    if os.path.exists(log_path):
        with open(log_path, "r", encoding="utf-8", errors="ignore") as f:
            content = f.read()
            m = re.search(r'https://[a-zA-Z0-9-]+\.trycloudflare\.com', content)
            if m and 'api.trycloudflare.com' not in m.group(0):
                tunnel_url = m.group(0)
                break

if tunnel_url:
    print("\n" + "=" * 60)
    print(f"PUBLIC SHARE LINK: {tunnel_url}")
    print("=" * 60 + "\n")
    with open("SHARE_URL.txt", "w", encoding="utf-8") as f:
        f.write(tunnel_url)
    sys.stdout.flush()
else:
    print("Could not retrieve tunnel URL from Cloudflare.")

# Keep running continuously without blocking stderr
try:
    while True:
        time.sleep(2)
        if cf_proc.poll() is not None:
            print("Cloudflare process ended.")
            break
except KeyboardInterrupt:
    cf_proc.terminate()
    if remotion_proc:
        remotion_proc.terminate()
