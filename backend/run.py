from app import create_app, socketio
import os

app = create_app()

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('FLASK_ENV') == 'development'
    
    print(f"🚀 Starting Real-Time Multilingual Chat Server on port {port}")
    print(f"📡 WebSocket support enabled")
    print(f"🌍 Supporting 5 languages: English, Spanish, French, German, Chinese")
    print(f"⚡ Target latency: <500ms")
    
    socketio.run(
        app,
        host='0.0.0.0',
        port=port,
        debug=debug,
        use_reloader=False
    )

