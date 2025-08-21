import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Settings as SettingsIcon, Trash2, Info, Star } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { TaskManager } from '@/services/TaskManager';

export default function SettingsScreen() {
  const clearAllHistory = async () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to delete all your progress history? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await TaskManager.clearHistory();
            Alert.alert('Success', 'History cleared successfully.');
          }
        }
      ]
    );
  };

  const showAbout = () => {
    Alert.alert(
      'About Daily 10 To-Do',
      'A minimalist productivity app that limits you to exactly 10 tasks per day to prevent overwhelm and promote focus.\n\n✨ Features:\n• Exactly 10 daily tasks\n• 3 priority tasks per day\n• Automatic daily reset\n• Progress tracking\n• Celebration rewards\n• History analytics\n\nVersion 1.0.0',
      [{ text: 'OK' }]
    );
  };

  const showTips = () => {
    Alert.alert(
      'Productivity Tips',
      '🎯 Tips for Success:\n\n• Start with your 3 priority tasks (⭐)\n• Break large tasks into smaller ones\n• Use specific, actionable language\n• Focus on completing all 10 tasks daily\n• Review your progress in the History tab\n\n✨ Remember: Less is more. Quality over quantity!',
      [{ text: 'Got it!' }]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <SettingsIcon size={28} color="#3B82F6" />
          <Text style={styles.title}>Settings</Text>
        </View>
      </View>

      {/* Settings List */}
      <ScrollView style={styles.settingsList} showsVerticalScrollIndicator={false}>
        {/* App Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>
          
          <TouchableOpacity style={styles.settingItem} onPress={showAbout}>
            <View style={styles.settingLeft}>
              <Info size={24} color="#3B82F6" />
              <Text style={styles.settingText}>About</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem} onPress={showTips}>
            <View style={styles.settingLeft}>
              <Star size={24} color="#F59E0B" />
              <Text style={styles.settingText}>Productivity Tips</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Data Management Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Management</Text>
          
          <TouchableOpacity style={styles.settingItem} onPress={clearAllHistory}>
            <View style={styles.settingLeft}>
              <Trash2 size={24} color="#EF4444" />
              <Text style={[styles.settingText, { color: '#EF4444' }]}>
                Clear All History
              </Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* App Features Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>🎯 Daily 10 To-Do Philosophy</Text>
          <Text style={styles.infoText}>
            This app is designed around the principle that limiting yourself to exactly 10 tasks per day helps prevent overwhelm and improves focus. Research shows that people perform better when they have clear, manageable goals.
          </Text>
          
          <View style={styles.featureList}>
            <View style={styles.featureItem}>
              <Text style={styles.featureBullet}>🔢</Text>
              <Text style={styles.featureText}>Exactly 10 tasks maximum per day</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureBullet}>⭐</Text>
              <Text style={styles.featureText}>3 priority tasks to focus on first</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureBullet}>🌅</Text>
              <Text style={styles.featureText}>Fresh start every day at midnight</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureBullet}>🎉</Text>
              <Text style={styles.featureText}>Celebrations for completing all tasks</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureBullet}>📊</Text>
              <Text style={styles.featureText}>Progress tracking and history</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    backgroundColor: '#1E293B',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F1F5F9',
    marginLeft: 12,
  },
  settingsList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E2E8F0',
    marginBottom: 12,
    marginLeft: 4,
  },
  settingItem: {
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingText: {
    fontSize: 16,
    color: '#F1F5F9',
    marginLeft: 12,
    fontWeight: '500',
  },
  settingArrow: {
    fontSize: 20,
    color: '#64748B',
  },
  infoCard: {
    backgroundColor: '#1E293B',
    padding: 20,
    borderRadius: 16,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 15,
    color: '#94A3B8',
    lineHeight: 22,
    marginBottom: 20,
  },
  featureList: {
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  featureBullet: {
    fontSize: 16,
    marginRight: 12,
    marginTop: 2,
  },
  featureText: {
    fontSize: 15,
    color: '#CBD5E1',
    flex: 1,
    lineHeight: 20,
  },
  bottomPadding: {
    height: 100,
  },
});