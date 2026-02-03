import requests
import time

time.sleep(2)  # Wait for server

try:
    r = requests.get("http://localhost:8000/api/health", timeout=3)
    print(f"Status: {r.status_code}")
    print(f"Response: {r.json()}")
    if r.status_code == 200:
        print("✓ /api/health endpoint is working!")
    else:
        print("✗ /api/health returned wrong status code")
except requests.exceptions.ConnectionError:
    print("✗ Cannot connect - server not running")
except Exception as e:
    print(f"✗ Error: {e}")
