from flask import Blueprint, jsonify, request
from app.services.sentiment_service import SentimentService
from app.services.translation_service import TranslationService
from app.utils.message_store import MessageStore

main = Blueprint('main', __name__)
sentiment_service = SentimentService()
translation_service = TranslationService()
message_store = MessageStore()

@main.route('/')
def index():
    return jsonify({
        'status': 'success',
        'message': 'Real-Time Multilingual Chat API',
        'version': '1.0.0'
    })

@main.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'latency': '<500ms',
        'active_users': message_store.get_active_users_count()
    })

@main.route('/api/sentiment/dashboard', methods=['GET'])
def sentiment_dashboard():
    """Get sentiment analytics for dashboard"""
    stats = message_store.get_sentiment_stats()
    return jsonify(stats)

@main.route('/api/languages', methods=['GET'])
def get_languages():
    """Get supported languages"""
    return jsonify({
        'languages': translation_service.get_supported_languages()
    })

@main.route('/api/messages/history', methods=['GET'])
def get_message_history():
    """Get recent message history"""
    limit = request.args.get('limit', 50, type=int)
    messages = message_store.get_recent_messages(limit)
    return jsonify({'messages': messages})

