from flask_socketio import emit, join_room, leave_room
from flask import request
from app.services.sentiment_service import SentimentService
from app.services.translation_service import TranslationService
from app.utils.message_store import MessageStore
import time

sentiment_service = SentimentService()
translation_service = TranslationService()
message_store = MessageStore()

def register_socket_handlers(socketio):
    @socketio.on('connect')
    def handle_connect():
        print(f'Client connected: {request.sid}')
        emit('connected', {'message': 'Connected to chat server'})
    
    @socketio.on('disconnect')
    def handle_disconnect():
        print(f'Client disconnected: {request.sid}')
        message_store.remove_user(request.sid)
    
    @socketio.on('join')
    def handle_join(data):
        username = data.get('username', 'Anonymous')
        user_language = data.get('language', 'en')
        
        message_store.add_user(request.sid, username, user_language)
        join_room('chat')
        
        emit('joined', {
            'username': username,
            'message': f'{username} joined the chat',
            'timestamp': time.time()
        }, room='chat')
    
    @socketio.on('message')
    def handle_message(data):
        start_time = time.time()
        
        username = data.get('username', 'Anonymous')
        message_text = data.get('message', '')
        source_language = data.get('source_language', 'en')
        target_language = data.get('target_language', 'en')
        
        if not message_text:
            return
        
        # Perform sentiment analysis
        sentiment_result = sentiment_service.analyze(message_text, source_language)
        
        # Translate message if needed
        translated_message = message_text
        if source_language != target_language:
            translated_message = translation_service.translate(
                message_text, 
                source_language, 
                target_language
            )
        
        # Store message
        message_data = {
            'username': username,
            'message': message_text,
            'translated_message': translated_message,
            'source_language': source_language,
            'target_language': target_language,
            'sentiment': sentiment_result,
            'timestamp': time.time(),
            'user_id': request.sid
        }
        
        message_store.add_message(message_data)
        
        # Calculate latency
        latency = (time.time() - start_time) * 1000  # in milliseconds
        
        # Broadcast message to all clients
        emit('message', {
            'username': username,
            'message': translated_message,
            'original_message': message_text,
            'source_language': source_language,
            'target_language': target_language,
            'sentiment': sentiment_result,
            'timestamp': time.time(),
            'latency': f'{latency:.2f}ms'
        }, room='chat', include_self=True)
        
        # Emit sentiment update for dashboard
        emit('sentiment_update', {
            'sentiment': sentiment_result,
            'username': username
        }, room='chat')
    
    @socketio.on('typing')
    def handle_typing(data):
        username = data.get('username', 'Anonymous')
        emit('typing', {
            'username': username,
            'is_typing': data.get('is_typing', False)
        }, room='chat', include_self=False)

