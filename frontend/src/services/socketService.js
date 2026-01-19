import { io } from 'socket.io-client';

const SOCKET_URL = __DEV__ 
  ? 'http://localhost:5000' 
  : 'https://your-production-url.com';

class SocketService {
  constructor() {
    this.socket = null;
  }

  connect(username, language) {
    if (this.socket?.connected) {
      return;
    }

    this.socket = io(SOCKET_URL, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    });

    this.socket.on('connect', () => {
      console.log('Connected to server');
      this.socket.emit('join', { username, language });
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  onConnect(callback) {
    if (this.socket) {
      this.socket.on('connect', callback);
    }
  }

  onDisconnect(callback) {
    if (this.socket) {
      this.socket.on('disconnect', callback);
    }
  }

  onMessage(callback) {
    if (this.socket) {
      this.socket.on('message', callback);
    }
  }

  onSentimentUpdate(callback) {
    if (this.socket) {
      this.socket.on('sentiment_update', callback);
    }
  }

  sendMessage(data) {
    if (this.socket && this.socket.connected) {
      this.socket.emit('message', data);
    }
  }

  sendTyping(isTyping) {
    if (this.socket && this.socket.connected) {
      this.socket.emit('typing', { is_typing: isTyping });
    }
  }
}

export const socketService = new SocketService();

