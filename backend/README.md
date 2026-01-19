# Backend - Real-Time Multilingual Chat

Flask backend with WebSocket support for real-time multilingual chat.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env with your settings
```

3. Run the server:
```bash
python run.py
```

## API Endpoints

- `GET /` - Health check
- `GET /api/health` - Server status
- `GET /api/sentiment/dashboard` - Sentiment analytics
- `GET /api/languages` - Supported languages
- `GET /api/messages/history` - Message history

## WebSocket Events

See main README for WebSocket event documentation.

