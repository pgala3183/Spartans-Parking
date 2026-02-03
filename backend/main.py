from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import garages, bookings

app = FastAPI(title="SJSU Parking Platform API", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers first
app.include_router(garages.router)
app.include_router(bookings.router)

# Then define other routes
@app.get("/")
async def root():
    return {"message": "SJSU Parking Platform API"}

@app.get("/health")
async def health():
    """Health check endpoint"""
    return {"status": "healthy"}

@app.get("/api/health")
async def health_api():
    """Health check endpoint with /api prefix"""
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    import sys
    # Use port 8001 to avoid conflict with other services
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8001
    print(f"Starting SJSU Parking Platform API on port {port}...")
    print(f"API will be available at: http://localhost:{port}")
    print(f"API docs at: http://localhost:{port}/docs")
    uvicorn.run(app, host="0.0.0.0", port=port)
