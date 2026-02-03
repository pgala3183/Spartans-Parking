# 🚀 Quick Start Guide

## ✅ Current Status

- **Backend**: Running on port **8001** ✅
- **Frontend**: Configured to connect to port **8001** ✅
- **All endpoints**: Working correctly ✅

## Start the Application

### Step 1: Start Backend (Terminal 1)

```bash
cd backend
python3.10 main.py 8001
```

**Or use the batch file:**
```bash
cd backend
.\start_server.bat
```

You should see:
```
Starting SJSU Parking Platform API on port 8001...
API will be available at: http://localhost:8001
```

### Step 2: Start Frontend (Terminal 2)

```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:3000/
```

### Step 3: Open Browser

Go to: **http://localhost:3000**

You should see the SJSU Parking Platform with the campus map!

## Verify Backend is Working

Test these URLs in your browser:

- ✅ Health: http://localhost:8001/api/health
- ✅ Garages: http://localhost:8001/api/garages
- ✅ API Docs: http://localhost:8001/docs

## Important Notes

1. **Port 8001**: We use port 8001 instead of 8000 to avoid conflicts with other services
2. **Python 3.10**: Always use `python3.10` (not `python`) to run the backend
3. **Backend First**: Always start the backend before the frontend

## Troubleshooting

**Frontend shows blank page:**
- Make sure backend is running on port 8001
- Check browser console (F12) for errors
- Verify: http://localhost:8001/api/health returns `{"status":"healthy"}`

**Backend won't start:**
- Use: `python3.10 main.py 8001`
- Check if port 8001 is already in use: `.\check_server.bat`
- Stop existing server: `.\stop_server.bat`

## What You'll See

1. **Campus Map** - Interactive map with 4 garage markers
2. **Garage Dashboard** - Click any garage to see details
3. **Book Parking** - Select a slot, choose duration, and book
4. **My Bookings** - View and manage your bookings
5. **Admin Mode** - Toggle in top-right to update garage data

Enjoy! 🎉
