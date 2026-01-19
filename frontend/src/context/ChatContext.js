import React, { createContext, useState, useContext } from 'react';
import { socketService } from '../services/socketService';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [username, setUsername] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [sentimentStats, setSentimentStats] = useState({
    positive: 0,
    negative: 0,
    neutral: 0,
    total: 0,
    positive_percentage: 0
  });

  const connect = (user, language) => {
    setUsername(user);
    setSelectedLanguage(language);
    socketService.connect(user, language);
    
    socketService.onConnect(() => {
      setIsConnected(true);
    });

    socketService.onDisconnect(() => {
      setIsConnected(false);
    });

    socketService.onMessage((message) => {
      setMessages(prev => [...prev, message]);
    });

    socketService.onSentimentUpdate((data) => {
      // Update sentiment stats
      updateSentimentStats(data);
    });
  };

  const disconnect = () => {
    socketService.disconnect();
    setIsConnected(false);
    setMessages([]);
  };

  const sendMessage = (text, sourceLang, targetLang) => {
    socketService.sendMessage({
      username,
      message: text,
      source_language: sourceLang,
      target_language: targetLang
    });
  };

  const updateSentimentStats = (sentimentData) => {
    setSentimentStats(prev => {
      const newStats = { ...prev };
      const label = sentimentData.sentiment?.label || 'neutral';
      if (label in newStats) {
        newStats[label] += 1;
      }
      newStats.total += 1;
      newStats.positive_percentage = newStats.total > 0 
        ? ((newStats.positive / newStats.total) * 100).toFixed(2)
        : 0;
      return newStats;
    });
  };

  const value = {
    messages,
    isConnected,
    username,
    selectedLanguage,
    setSelectedLanguage,
    sentimentStats,
    connect,
    disconnect,
    sendMessage
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};

