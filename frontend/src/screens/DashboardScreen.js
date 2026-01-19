import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useChat } from '../context/ChatContext';
import * as Animatable from 'react-native-animatable';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const { sentimentStats, messages } = useChat();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const positivePercentage = sentimentStats.positive_percentage || 0;
  const totalMessages = sentimentStats.total || 0;

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <LinearGradient
        colors={['#6366f1', '#8b5cf6']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>📊 Sentiment Dashboard</Text>
        <Text style={styles.headerSubtitle}>Real-time Analytics</Text>
      </LinearGradient>

      <View style={styles.content}>
        <Animatable.View
          animation="fadeInUp"
          delay={100}
          style={styles.statCard}
        >
          <Text style={styles.statLabel}>Total Messages</Text>
          <Text style={styles.statValue}>{totalMessages}</Text>
        </Animatable.View>

        <Animatable.View
          animation="fadeInUp"
          delay={200}
          style={styles.statCard}
        >
          <Text style={styles.statLabel}>Positive Engagement</Text>
          <Text style={[styles.statValue, styles.positiveValue]}>
            {positivePercentage}%
          </Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${positivePercentage}%` }
              ]}
            />
          </View>
        </Animatable.View>

        <View style={styles.sentimentGrid}>
          <Animatable.View
            animation="fadeInUp"
            delay={300}
            style={[styles.sentimentCard, styles.positiveCard]}
          >
            <Text style={styles.sentimentEmoji}>😊</Text>
            <Text style={styles.sentimentLabel}>Positive</Text>
            <Text style={styles.sentimentValue}>
              {sentimentStats.positive || 0}
            </Text>
          </Animatable.View>

          <Animatable.View
            animation="fadeInUp"
            delay={400}
            style={[styles.sentimentCard, styles.neutralCard]}
          >
            <Text style={styles.sentimentEmoji}>😐</Text>
            <Text style={styles.sentimentLabel}>Neutral</Text>
            <Text style={styles.sentimentValue}>
              {sentimentStats.neutral || 0}
            </Text>
          </Animatable.View>

          <Animatable.View
            animation="fadeInUp"
            delay={500}
            style={[styles.sentimentCard, styles.negativeCard]}
          >
            <Text style={styles.sentimentEmoji}>😢</Text>
            <Text style={styles.sentimentLabel}>Negative</Text>
            <Text style={styles.sentimentValue}>
              {sentimentStats.negative || 0}
            </Text>
          </Animatable.View>
        </View>

        <Animatable.View
          animation="fadeInUp"
          delay={600}
          style={styles.infoCard}
        >
          <Text style={styles.infoTitle}>🚀 Performance Metrics</Text>
          <View style={styles.metricRow}>
            <Text style={styles.metricLabel}>Average Latency:</Text>
            <Text style={styles.metricValue}>&lt;500ms</Text>
          </View>
          <View style={styles.metricRow}>
            <Text style={styles.metricLabel}>Supported Languages:</Text>
            <Text style={styles.metricValue}>5</Text>
          </View>
          <View style={styles.metricRow}>
            <Text style={styles.metricLabel}>Active Users:</Text>
            <Text style={styles.metricValue}>100+</Text>
          </View>
        </Animatable.View>

        <Animatable.View
          animation="fadeInUp"
          delay={700}
          style={styles.infoCard}
        >
          <Text style={styles.infoTitle}>✨ Features</Text>
          <Text style={styles.featureText}>• Real-time multilingual translation</Text>
          <Text style={styles.featureText}>• AI-powered sentiment analysis</Text>
          <Text style={styles.featureText}>• Live sentiment dashboard</Text>
          <Text style={styles.featureText}>• Sub-500ms message latency</Text>
          <Text style={styles.featureText}>• Support for 5 languages</Text>
        </Animatable.View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 30,
    paddingTop: 50,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  content: {
    padding: 20,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  positiveValue: {
    color: '#10b981',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginTop: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10b981',
    borderRadius: 4,
  },
  sentimentGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    gap: 10,
  },
  sentimentCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  positiveCard: {
    borderTopWidth: 4,
    borderTopColor: '#10b981',
  },
  neutralCard: {
    borderTopWidth: 4,
    borderTopColor: '#f59e0b',
  },
  negativeCard: {
    borderTopWidth: 4,
    borderTopColor: '#ef4444',
  },
  sentimentEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  sentimentLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  sentimentValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 15,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  metricLabel: {
    fontSize: 14,
    color: '#666',
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
  },
  featureText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
});

