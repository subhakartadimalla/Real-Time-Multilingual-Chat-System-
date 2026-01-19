from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
from textblob import TextBlob
import re

class SentimentService:
    def __init__(self):
        self.analyzer = SentimentIntensityAnalyzer()
        # Support for 5 languages: English, Spanish, French, German, Chinese
        self.supported_languages = ['en', 'es', 'fr', 'de', 'zh']
    
    def analyze(self, text, language='en'):
        """
        Analyze sentiment of text in multiple languages
        Returns sentiment score and label
        """
        if not text or not text.strip():
            return {
                'score': 0,
                'label': 'neutral',
                'confidence': 0
            }
        
        # Clean text
        text = self._clean_text(text)
        
        # Use VADER for English (best performance)
        if language == 'en':
            scores = self.analyzer.polarity_scores(text)
            compound = scores['compound']
        else:
            # For other languages, use TextBlob (supports multiple languages)
            try:
                blob = TextBlob(text)
                # TextBlob returns polarity between -1 and 1
                compound = blob.sentiment.polarity
            except:
                # Fallback to VADER if TextBlob fails
                scores = self.analyzer.polarity_scores(text)
                compound = scores['compound']
        
        # Classify sentiment
        if compound >= 0.05:
            label = 'positive'
        elif compound <= -0.05:
            label = 'negative'
        else:
            label = 'neutral'
        
        # Calculate confidence (absolute value of compound score)
        confidence = abs(compound)
        
        return {
            'score': round(compound, 3),
            'label': label,
            'confidence': round(confidence, 3),
            'language': language
        }
    
    def _clean_text(self, text):
        """Clean and preprocess text"""
        # Remove URLs
        text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
        # Remove extra whitespace
        text = ' '.join(text.split())
        return text.strip()
    
    def get_sentiment_stats(self, messages):
        """Calculate aggregate sentiment statistics"""
        if not messages:
            return {
                'positive': 0,
                'negative': 0,
                'neutral': 0,
                'total': 0,
                'positive_percentage': 0
            }
        
        sentiment_counts = {'positive': 0, 'negative': 0, 'neutral': 0}
        
        for msg in messages:
            sentiment = msg.get('sentiment', {})
            label = sentiment.get('label', 'neutral')
            sentiment_counts[label] = sentiment_counts.get(label, 0) + 1
        
        total = len(messages)
        positive_pct = (sentiment_counts['positive'] / total * 100) if total > 0 else 0
        
        return {
            'positive': sentiment_counts['positive'],
            'negative': sentiment_counts['negative'],
            'neutral': sentiment_counts['neutral'],
            'total': total,
            'positive_percentage': round(positive_pct, 2)
        }

