#!/usr/bin/env python
"""
Alternative way to run the server - tries to import and run
"""
import sys

try:
    from main import app
    import uvicorn
    
    print("Starting SJSU Parking Platform API...")
    print("Server will be available at: http://localhost:8000")
    print("API docs at: http://localhost:8000/docs")
    print("\nPress Ctrl+C to stop the server\n")
    
    uvicorn.run(app, host="0.0.0.0", port=8000)
except ImportError as e:
    print(f"Error: {e}")
    print("\nFastAPI or uvicorn not found.")
    print("Please install dependencies:")
    print("  pip install fastapi uvicorn[standard] pydantic python-multipart")
    print("\nOr use a Python installation that has these packages.")
    sys.exit(1)
