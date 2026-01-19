# Quick Setup Guide

## Prerequisites

- Python 3.11+
- Node.js 18+
- npm or yarn

## Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python run.py
```

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

## Running Both

1. Terminal 1 - Backend:
```bash
cd backend && python run.py
```

2. Terminal 2 - Frontend:
```bash
cd frontend && npm start
```

## Troubleshooting

- **Port 5000 already in use**: Change PORT in backend/.env
- **Socket connection failed**: Update SOCKET_URL in frontend/src/services/socketService.js
- **Module not found**: Run `pip install -r requirements.txt` or `npm install`

