# Spartans Parking - Backend API

A FastAPI-based backend service for managing parking garage data, slot availability, and bookings for the Spartans Parking system.

## 🚀 Quick Start

### Prerequisites
- **Python 3.10** (required - FastAPI is installed for this version)
- Windows OS (batch scripts provided)

### Starting the Server

**Option 1: Using the batch file (Recommended)**
```bash
.\start_server.bat
```

**Option 2: Using Python directly**
```bash
python3.10 main.py
```

**Option 3: Using full Python path**
```bash
C:\Users\User\AppData\Local\Microsoft\WindowsApps\python3.10.exe main.py
```

### Stopping the Server

```bash
.\stop_server.bat
```

This will gracefully stop all processes running on port 8000.

---

## 📡 API Endpoints

Once running, the API is available at: **http://localhost:8000**

### Available Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Root endpoint |
| `/health` | GET | Health check (no /api prefix) |
| `/api/health` | GET | Health check (with /api prefix) |
| `/api/garages` | GET | Get all parking garages |
| `/api/garages/{id}` | GET | Get specific garage details |
| `/api/garages/{id}/slots` | GET | Get all slots in a garage |
| `/api/bookings` | GET | Get user bookings |
| `/api/bookings` | POST | Create a new booking |
| `/docs` | GET | Interactive API documentation (Swagger UI) |

### Testing the API

**Health Check:**
```bash
curl http://localhost:8000/api/health
```

**Get All Garages:**
```bash
curl http://localhost:8000/api/garages
```

**Interactive Documentation:**
Open in browser: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## ⚙️ Setup Instructions

### Python Version Requirements

This project requires **Python 3.10** with FastAPI installed. Your system has multiple Python installations:
- `python` command → Python 3.11.4 (no pip/FastAPI)
- `python3.10` command → Python 3.10 (has FastAPI) ✅

**Always use `python3.10` or the batch files to run the server.**

### Installing Dependencies

If you need to reinstall dependencies or set up on a new machine:

```bash
python3.10 -m pip install -r requirements.txt
```

### Virtual Environment Setup (Optional)

For a cleaner isolated environment:

```bash
# Create virtual environment
python3.10 -m venv venv

# Activate it
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt

# Run server
python main.py
```

---

## 🔧 Troubleshooting

### Server Won't Start

**Issue:** Port 8000 already in use

**Solution:**
```bash
# Stop all servers on port 8000
.\stop_server.bat

# Or manually with PowerShell:
Get-NetTCPConnection -LocalPort 8000 | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }

# Then restart
.\start_server.bat
```

### Getting 404 Errors

1. Make sure you're using the correct Python version:
   ```bash
   python3.10 main.py
   ```

2. Verify the server started without errors (check console output)

3. Ensure you're using the correct endpoint URLs (see API Endpoints section above)

### Import Errors / Module Not Found

**Issue:** `ModuleNotFoundError: No module named 'fastapi'`

**Solution:** You're using the wrong Python installation
```bash
# Use Python 3.10 specifically
python3.10 main.py
```

### Finding Which Python Has FastAPI

```bash
python -c "import fastapi; print('This Python has FastAPI')" 2>nul || python3.10 -c "import fastapi; print('Python 3.10 has FastAPI')"
```

---

## 📁 Project Structure

```
backend/
├── main.py              # FastAPI application entry point
├── models.py            # Pydantic data models
├── storage.py           # In-memory data storage and management
├── routers/             # API route handlers
├── requirements.txt     # Python dependencies
├── start_server.bat     # Start the backend server
├── stop_server.bat      # Stop the backend server
└── test_*.py           # API test files
```

---

## 🧪 Running Tests

Test the API endpoints:

```bash
python test_endpoints.py
python test_health.py
```

---

## 💻 Development

### Making Changes

1. Edit Python files as needed
2. **Restart the server** to apply changes:
   ```bash
   .\stop_server.bat
   .\start_server.bat
   ```

### Adding New Endpoints

1. Create or modify route handlers in `routers/`
2. Register routers in `main.py`
3. Update models in `models.py` if needed
4. Restart server and test via `/docs`

---

## 🔗 Integration with Frontend

The frontend expects the backend to be running on **port 8000**.

Before starting the frontend:
1. Ensure backend is running: `.\start_server.bat`
2. Verify it's working: Visit [http://localhost:8000/api/health](http://localhost:8000/api/health)
3. Start the frontend:
   ```bash
   cd ..\frontend
   npm run dev
   ```

---

## 📝 Notes

- The server runs on port **8000** by default
- Data is stored **in-memory** (resets on server restart)
- Server updates are reflected immediately in the frontend
- CORS is enabled for local development

---

## 🆘 Need Help?

- Check the **Interactive API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)
- Review server console output for error messages
- Ensure you're using Python 3.10: `python3.10 --version`
