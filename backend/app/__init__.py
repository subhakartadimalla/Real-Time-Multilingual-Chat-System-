from flask import Flask
from flask_socketio import SocketIO
from flask_cors import CORS
import os
from dotenv import load_dotenv

load_dotenv()

socketio = SocketIO(cors_allowed_origins="*", async_mode='eventlet')
cors = CORS()

def create_app():
    app = Flask(__name__)
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'your-secret-key-here')
    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URI', 'sqlite:///chat.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    
    cors.init_app(app)
    socketio.init_app(app)
    
    from app.routes import main
    from app.socket_handlers import register_socket_handlers
    
    app.register_blueprint(main)
    register_socket_handlers(socketio)
    
    return app
