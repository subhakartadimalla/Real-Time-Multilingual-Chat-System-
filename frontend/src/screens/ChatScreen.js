import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { useChat } from '../context/ChatContext';
import * as Animatable from 'react-native-animatable';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'zh', name: 'Chinese' }
];

export default function ChatScreen({ navigation }) {
  const [message, setMessage] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const flatListRef = useRef(null);
  const {
    messages,
    isConnected,
    username,
    selectedLanguage,
    setSelectedLanguage,
    sendMessage
  } = useChat();

  useEffect(() => {
    if (messages.length > 0) {
      flatListRef.current?.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const handleSend = () => {
    if (!message.trim()) return;
    
    sendMessage(message, sourceLang, selectedLanguage);
    setMessage('');
  };

  const getSentimentEmoji = (sentiment) => {
    if (!sentiment) return '😐';
    const label = sentiment.label;
    if (label === 'positive') return '😊';
    if (label === 'negative') return '😢';
    return '😐';
  };

  const renderMessage = ({ item, index }) => {
    const isOwn = item.username === username;
    
    return (
      <Animatable.View
        animation="fadeInUp"
        duration={300}
        style={[
          styles.messageContainer,
          isOwn ? styles.ownMessage : styles.otherMessage
        ]}
      >
        {!isOwn && (
          <Text style={styles.username}>{item.username}</Text>
        )}
        <View style={[
          styles.messageBubble,
          isOwn ? styles.ownBubble : styles.otherBubble
        ]}>
          <Text style={[
            styles.messageText,
            isOwn ? styles.ownMessageText : styles.otherMessageText
          ]}>
            {item.message}
          </Text>
          {item.original_message && item.original_message !== item.message && (
            <Text style={styles.originalText}>
              Original: {item.original_message}
            </Text>
          )}
        </View>
        <View style={styles.messageFooter}>
          <Text style={styles.sentimentEmoji}>
            {getSentimentEmoji(item.sentiment)}
          </Text>
          <Text style={styles.timestamp}>
            {new Date(item.timestamp * 1000).toLocaleTimeString()}
          </Text>
          {item.latency && (
            <Text style={styles.latency}>⚡ {item.latency}</Text>
          )}
        </View>
      </Animatable.View>
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
      keyboardVerticalOffset={90}
    >
      <View style={styles.header}>
        <View style={styles.statusContainer}>
          <View style={[
            styles.statusIndicator,
            isConnected ? styles.connected : styles.disconnected
          ]} />
          <Text style={styles.statusText}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.dashboardButton}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Text style={styles.dashboardButtonText}>📊 Dashboard</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item, index) => `msg-${index}-${item.timestamp}`}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContent}
      />

      <View style={styles.inputArea}>
        <View style={styles.languageSelector}>
          <Text style={styles.langLabel}>From:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  styles.langButton,
                  sourceLang === lang.code && styles.langButtonActive
                ]}
                onPress={() => setSourceLang(lang.code)}
              >
                <Text style={[
                  styles.langButtonText,
                  sourceLang === lang.code && styles.langButtonTextActive
                ]}>
                  {lang.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor="#999"
            value={message}
            onChangeText={setMessage}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[styles.sendButton, !message.trim() && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={!message.trim() || !isConnected}
          >
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIndicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  connected: {
    backgroundColor: '#10b981',
  },
  disconnected: {
    backgroundColor: '#ef4444',
  },
  statusText: {
    fontSize: 14,
    color: '#666',
  },
  dashboardButton: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  dashboardButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    padding: 15,
  },
  messageContainer: {
    marginBottom: 15,
  },
  ownMessage: {
    alignItems: 'flex-end',
  },
  otherMessage: {
    alignItems: 'flex-start',
  },
  username: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
    marginLeft: 10,
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 18,
  },
  ownBubble: {
    backgroundColor: '#6366f1',
  },
  otherBubble: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  messageText: {
    fontSize: 16,
  },
  ownMessageText: {
    color: '#fff',
  },
  otherMessageText: {
    color: '#000',
  },
  originalText: {
    fontSize: 12,
    marginTop: 5,
    opacity: 0.7,
    fontStyle: 'italic',
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginLeft: 10,
  },
  sentimentEmoji: {
    fontSize: 14,
    marginRight: 8,
  },
  timestamp: {
    fontSize: 11,
    color: '#999',
    marginRight: 8,
  },
  latency: {
    fontSize: 11,
    color: '#10b981',
    fontWeight: '600',
  },
  inputArea: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    padding: 10,
  },
  languageSelector: {
    marginBottom: 10,
  },
  langLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  langButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
  },
  langButtonActive: {
    backgroundColor: '#6366f1',
  },
  langButtonText: {
    fontSize: 12,
    color: '#666',
  },
  langButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    maxHeight: 100,
    marginRight: 10,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  sendButtonDisabled: {
    backgroundColor: '#ccc',
  },
  sendButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

