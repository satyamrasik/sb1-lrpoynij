import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Calendar, TrendingUp, Award, ChartBar as BarChart3 } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { TaskManager } from '@/services/TaskManager';

interface HistoryEntry {
  date: string;
  completedTasks: number;
  totalTasks: number;
  completionRate: number;
}

export default function HistoryScreen() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [stats, setStats] = useState({
    totalDays: 0,
    perfectDays: 0,
    averageCompletion: 0,
    streak: 0,
  });

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const historyData = await TaskManager.getCompletionHistory();
    setHistory(historyData);
    calculateStats(historyData);
  };

  const calculateStats = (historyData: HistoryEntry[]) => {
    if (historyData.length === 0) {
      setStats({ totalDays: 0, perfectDays: 0, averageCompletion: 0, streak: 0 });
      return;
    }

    const totalDays = historyData.length;
    const perfectDays = historyData.filter(day => day.completionRate === 100).length;
    const averageCompletion = historyData.reduce((sum, day) => sum + day.completionRate, 0) / totalDays;
    
    // Calculate current streak (consecutive days with 100% completion from most recent)
    let streak = 0;
    for (let i = historyData.length - 1; i >= 0; i--) {
      if (historyData[i].completionRate === 100) {
        streak++;
      } else {
        break;
      }
    }

    setStats({
      totalDays,
      perfectDays,
      averageCompletion: Math.round(averageCompletion),
      streak,
    });
  };

  const getCompletionColor = (rate: number) => {
    if (rate === 100) return '#10B981';
    if (rate >= 80) return '#3B82F6';
    if (rate >= 60) return '#F59E0B';
    return '#EF4444';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      weekday: 'short'
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <BarChart3 size={28} color="#3B82F6" />
          <Text style={styles.title}>Progress History</Text>
        </View>
        
        {/* Stats Cards */}
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Calendar size={24} color="#3B82F6" />
            <Text style={styles.statNumber}>{stats.totalDays}</Text>
            <Text style={styles.statLabel}>Total Days</Text>
          </View>
          
          <View style={styles.statCard}>
            <Award size={24} color="#10B981" />
            <Text style={styles.statNumber}>{stats.perfectDays}</Text>
            <Text style={styles.statLabel}>Perfect Days</Text>
          </View>
          
          <View style={styles.statCard}>
            <TrendingUp size={24} color="#F59E0B" />
            <Text style={styles.statNumber}>{stats.averageCompletion}%</Text>
            <Text style={styles.statLabel}>Avg. Completion</Text>
          </View>
          
          <View style={styles.statCard}>
            <Text style={styles.streakEmoji}>🔥</Text>
            <Text style={styles.statNumber}>{stats.streak}</Text>
            <Text style={styles.statLabel}>Current Streak</Text>
          </View>
        </View>
      </View>

      {/* History List */}
      <ScrollView style={styles.historyList} showsVerticalScrollIndicator={false}>
        {history.length === 0 ? (
          <View style={styles.emptyState}>
            <Calendar size={64} color="#D1D5DB" />
            <Text style={styles.emptyTitle}>No History Yet</Text>
            <Text style={styles.emptyText}>
              Complete your first day of tasks to see your progress history here.
            </Text>
          </View>
        ) : (
          history.slice().reverse().map((entry, index) => (
            <View key={`${entry.date}-${index}`} style={styles.historyItem}>
              <View style={styles.historyLeft}>
                <Text style={styles.historyDate}>{formatDate(entry.date)}</Text>
                <Text style={styles.historyTasks}>
                  {entry.completedTasks}/{entry.totalTasks} tasks
                </Text>
              </View>
              
              <View style={styles.historyRight}>
                <View
                  style={[
                    styles.completionBadge,
                    { backgroundColor: getCompletionColor(entry.completionRate) }
                  ]}
                >
                  <Text style={styles.completionText}>
                    {entry.completionRate}%
                  </Text>
                </View>
                {entry.completionRate === 100 && (
                  <Text style={styles.perfectEmoji}>🎉</Text>
                )}
              </View>
            </View>
          ))
        )}
        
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
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F1F5F9',
    marginLeft: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#334155',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F1F5F9',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },
  streakEmoji: {
    fontSize: 24,
  },
  historyList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#F1F5F9',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 32,
  },
  historyItem: {
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  historyLeft: {
    flex: 1,
  },
  historyDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F1F5F9',
  },
  historyTasks: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 2,
  },
  historyRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  completionBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  completionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  perfectEmoji: {
    fontSize: 20,
    marginLeft: 8,
  },
  bottomPadding: {
    height: 100,
  },
});