import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';
import { useChat } from '../context/ChatContext';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'zh', name: 'Chinese' }
];

export default function WelcomeScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [selectedLang, setSelectedLang] = useState('en');
  const { connect } = useChat();

  const handleJoin = () => {
    if (!username.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }

    connect(username, selectedLang);
    navigation.navigate('Chat');
  };

  return (
    <LinearGradient
      colors={['#6366f1', '#8b5cf6', '#ec4899']}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <Animatable.View
          animation="fadeInDown"
          duration={1000}
          style={styles.content}
        >
          <Animatable.Text
            animation="pulse"
            iterationCount="infinite"
            style={styles.title}
          >
            🌍 Real-Time Multilingual Chat
          </Animatable.Text>
          
          <Text style={styles.subtitle}>
            Connect with 100+ users in 5 languages
          </Text>
          <Text style={styles.subtitle}>
            ⚡ <500ms latency • 🤖 AI Sentiment Analysis
          </Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Your Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              placeholderTextColor="#a0a0a0"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Preferred Language</Text>
            <View style={styles.languageGrid}>
              {languages.map((lang) => (
                <TouchableOpacity
                  key={lang.code}
                  style={[
                    styles.languageButton,
                    selectedLang === lang.code && styles.languageButtonActive
                  ]}
                  onPress={() => setSelectedLang(lang.code)}
                >
                  <Text
                    style={[
                      styles.languageText,
                      selectedLang === lang.code && styles.languageTextActive
                    ]}
                  >
                    {lang.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={styles.joinButton}
            onPress={handleJoin}
          >
            <Text style={styles.joinButtonText}>Join Chat 🚀</Text>
          </TouchableOpacity>
        </Animatable.View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 5,
    opacity: 0.9,
  },
  inputContainer: {
    marginTop: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: '#000',
  },
  languageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  languageButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  languageButtonActive: {
    backgroundColor: '#fff',
    borderColor: '#6366f1',
  },
  languageText: {
    color: '#fff',
    fontWeight: '600',
  },
  languageTextActive: {
    color: '#6366f1',
  },
  joinButton: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 12,
    marginTop: 30,
    alignItems: 'center',
  },
  joinButtonText: {
    color: '#6366f1',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

