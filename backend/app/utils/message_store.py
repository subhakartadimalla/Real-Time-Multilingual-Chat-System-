from collections import deque
from datetime import datetime, timedelta
import threading

class MessageStore:
    def __init__(self, max_messages=1000):
        self.messages = deque(maxlen=max_messages)
        self.users = {}  # {socket_id: {username, language, joined_at}}
        self.sentiment_stats = {
            'positive': 0,
            'negative': 0,
            'neutral': 0,
            'total': 0
        }
        self.lock = threading.Lock()
    
    def add_message(self, message_data):
        """Add a message to the store"""
        with self.lock:
            self.messages.append(message_data)
            
            # Update sentiment stats
            sentiment = message_data.get('sentiment', {})
            label = sentiment.get('label', 'neutral')
            if label in self.sentiment_stats:
                self.sentiment_stats[label] += 1
            self.sentiment_stats['total'] += 1
    
    def get_recent_messages(self, limit=50):
        """Get recent messages"""
        with self.lock:
            return list(self.messages)[-limit:]
    
    def add_user(self, socket_id, username, language='en'):
        """Add a user to the store"""
        with self.lock:
            self.users[socket_id] = {
                'username': username,
                'language': language,
                'joined_at': datetime.now()
            }
    
    def remove_user(self, socket_id):
        """Remove a user from the store"""
        with self.lock:
            if socket_id in self.users:
                del self.users[socket_id]
    
    def get_active_users_count(self):
        """Get count of active users"""
        with self.lock:
            return len(self.users)
    
    def get_sentiment_stats(self):
        """Get sentiment statistics"""
        with self.lock:
            total = self.sentiment_stats['total']
            if total == 0:
                return {
                    'positive': 0,
                    'negative': 0,
                    'neutral': 0,
                    'total': 0,
                    'positive_percentage': 0,
                    'negative_percentage': 0,
                    'neutral_percentage': 0
                }
            
            return {
                'positive': self.sentiment_stats['positive'],
                'negative': self.sentiment_stats['negative'],
                'neutral': self.sentiment_stats['neutral'],
                'total': total,
                'positive_percentage': round(
                    (self.sentiment_stats['positive'] / total) * 100, 2
                ),
                'negative_percentage': round(
                    (self.sentiment_stats['negative'] / total) * 100, 2
                ),
                'neutral_percentage': round(
                    (self.sentiment_stats['neutral'] / total) * 100, 2
                )
            }

