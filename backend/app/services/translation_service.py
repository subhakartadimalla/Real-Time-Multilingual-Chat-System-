from googletrans import Translator
import time

class TranslationService:
    def __init__(self):
        self.translator = Translator()
        self.supported_languages = {
            'en': 'English',
            'es': 'Spanish',
            'fr': 'French',
            'de': 'German',
            'zh': 'Chinese'
        }
        self.cache = {}
        self.cache_ttl = 3600  # 1 hour
    
    def translate(self, text, source_lang='en', target_lang='en'):
        """
        Translate text from source language to target language
        """
        if source_lang == target_lang:
            return text
        
        if not text or not text.strip():
            return text
        
        # Check cache
        cache_key = f"{source_lang}:{target_lang}:{text}"
        if cache_key in self.cache:
            cached_data = self.cache[cache_key]
            if time.time() - cached_data['timestamp'] < self.cache_ttl:
                return cached_data['translation']
        
        try:
            # Translate text
            result = self.translator.translate(
                text,
                src=source_lang,
                dest=target_lang
            )
            translated_text = result.text
            
            # Cache result
            self.cache[cache_key] = {
                'translation': translated_text,
                'timestamp': time.time()
            }
            
            return translated_text
        except Exception as e:
            print(f"Translation error: {e}")
            # Return original text if translation fails
            return text
    
    def detect_language(self, text):
        """Detect the language of the text"""
        try:
            result = self.translator.detect(text)
            return result.lang
        except:
            return 'en'  # Default to English
    
    def get_supported_languages(self):
        """Get list of supported languages"""
        return [
            {'code': code, 'name': name}
            for code, name in self.supported_languages.items()
        ]

