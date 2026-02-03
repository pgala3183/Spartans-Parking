# SJSU Parking Platform

A premium frontend-focused parking lot management platform for San José State University (SJSU) with a static campus map, garage dashboards, slot selection, and booking system.

## Features

- **Static Campus Map**: Interactive map with 4 garage markers (West, East, North, South)
- **Garage Dashboards**: Real-time availability, capacity visualization, status indicators, and busy hours charts
- **Visual Slot Selection**: See and select specific parking slots with visual indicators
  - Available slots in transparent color
  - Booked slots in grey
  - Hover to see price (available) or booking end time (booked)
- **Booking System**: Book specific parking slots with duration selection
- **My Bookings**: View active bookings and history, cancel bookings
- **Admin Controls**: Toggle admin mode to update garage occupancy and status
- **Session-based**: Simple session management (no authentication required)

## Quick Start

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Start the server:
```bash
python3.10 main.py
```

**Or use the batch file:**
```bash
.\start_server.bat
```

**Note:** On Windows, use `python3.10` instead of `python` because FastAPI is installed in Python 3.10.

The backend will run on `http://localhost:8001` (port 8001 to avoid conflicts)

**Helper Scripts:**
- `.\start_server.bat` - Start the server
- `.\check_server.bat` - Check if server is running
- `.\stop_server.bat` - Stop the server

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies (if not already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

1. **View Campus Map**: Navigate to the home page to see the campus map with 4 garage markers
2. **Select Garage**: Click on any garage marker to view its dashboard
3. **Book Parking**: Click "Book Parking" button, select a slot, choose duration, and confirm
4. **View Bookings**: Navigate to "My Bookings" to see active bookings and history
5. **Admin Mode**: Toggle admin mode (top-right) to update garage occupancy and status

## API Endpoints

### Garages
- `GET /api/garages` - Get all garages
- `GET /api/garages/{id}` - Get specific garage
- `PATCH /api/garages/{id}` - Update garage (admin)
- `GET /api/garages/{id}/slots` - Get garage slots

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings?user_id={id}` - Get user bookings
- `GET /api/bookings/{id}` - Get booking details
- `DELETE /api/bookings/{id}?user_id={id}` - Cancel booking

## Project Structure

```
.
├── backend/
│   ├── main.py              # FastAPI app
│   ├── models.py            # Pydantic models
│   ├── storage.py           # In-memory data store
│   ├── routers/
│   │   ├── garages.py       # Garage endpoints
│   │   └── bookings.py      # Booking endpoints
│   ├── start_server.bat     # Start server script
│   ├── check_server.bat     # Check server status
│   ├── stop_server.bat      # Stop server script
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   ├── services/        # API service
│   │   ├── contexts/        # React contexts
│   │   ├── types/           # Type definitions
│   │   └── utils/           # Utility functions
│   └── package.json
└── README.md
```

## Troubleshooting

### Backend Issues

**"ModuleNotFoundError: No module named 'fastapi'"**
- Use `python3.10 main.py` instead of `python main.py`
- Or install dependencies: `pip install -r requirements.txt`

**"Port 8001 already in use"**
- Server is already running
- Check with: `.\check_server.bat`
- Stop with: `.\stop_server.bat`
- Note: We use port 8001 to avoid conflicts with other services

### Frontend Issues

**Blank Page**
- Make sure backend is running first
- Check browser console (F12) for errors
- Verify backend is accessible at `http://localhost:8000/api/health`

**"Failed to fetch" or Network Errors**
- Backend server is not running
- Start backend: `cd backend && python3.10 main.py 8001`

## Tech Stack

### Frontend
- React 18
- Vite
- React Router DOM
- TanStack Query (React Query)
- Tailwind CSS
- Framer Motion
- Recharts

### Backend
- FastAPI
- Python 3.10+
- Pydantic
- Uvicorn

## Notes

- The backend uses in-memory storage (data resets on server restart)
- Bookings automatically expire when their end_time passes
- Slot availability updates in real-time
- Admin mode persists in localStorage
- Session-based user IDs are stored in sessionStorage

## License

MIT
