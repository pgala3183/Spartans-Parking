#!/usr/bin/env python3
"""Quick test script to verify all endpoints are working"""
import requests
import time

BASE_URL = "http://localhost:8000"

def test_endpoint(path, expected_status=200):
    try:
        url = f"{BASE_URL}{path}"
        response = requests.get(url, timeout=2)
        if response.status_code == expected_status:
            print(f"✓ {path} - Status: {response.status_code}")
            if response.headers.get('content-type', '').startswith('application/json'):
                print(f"  Response: {response.json()}")
            return True
        else:
            print(f"✗ {path} - Expected {expected_status}, got {response.status_code}")
            print(f"  Response: {response.text}")
            return False
    except requests.exceptions.ConnectionError:
        print(f"✗ {path} - Connection refused (server not running)")
        return False
    except Exception as e:
        print(f"✗ {path} - Error: {e}")
        return False

if __name__ == "__main__":
    print("Testing backend endpoints...")
    print("=" * 50)
    
    # Wait a moment for server to start
    time.sleep(1)
    
    endpoints = [
        ("/", 200),
        ("/api/health", 200),
        ("/api/garages", 200),
        ("/api/garages/west", 200),
    ]
    
    results = []
    for path, status in endpoints:
        results.append(test_endpoint(path, status))
        time.sleep(0.5)
    
    print("=" * 50)
    if all(results):
        print("All endpoints working! ✓")
    else:
        print("Some endpoints failed. Check the server logs.")
