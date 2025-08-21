import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Dimensions,
} from 'react-native';
import { Star, Check, RefreshCw, Calendar } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { TaskManager } from '@/services/TaskManager';
import { ProgressBar } from '@/components/ProgressBar';
import { CelebrationModal } from '@/components/CelebrationModal';
import { TaskItem } from '@/components/TaskItem';

interface Task {
  id: number;
  text: string;
  completed: boolean;
  priority: boolean;
}

const { width } = Dimensions.get('window');

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [priorityCount, setPriorityCount] = useState(0);

  useEffect(() => {
    initializeTasks();
    checkDailyReset();
  }, []);

  const initializeTasks = async () => {
    const loadedTasks = await TaskManager.loadTodaysTasks();
    setTasks(loadedTasks);
    setPriorityCount(loadedTasks.filter(task => task.priority).length);
  };

  const checkDailyReset = async () => {
    const shouldReset = await TaskManager.checkDailyReset();
    if (shouldReset) {
      initializeTasks();
    }
  };

  const updateTaskText = async (taskId: number, text: string) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, text } : task
    );
    setTasks(updatedTasks);
    await TaskManager.saveTasks(updatedTasks);
  };

  const toggleTaskCompletion = async (taskId: number) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
    await TaskManager.saveTasks(updatedTasks);

    // Check if all tasks are completed
    const completedCount = updatedTasks.filter(task => task.completed && task.text.trim()).length;
    const totalTasks = updatedTasks.filter(task => task.text.trim()).length;
    
    if (completedCount === totalTasks && totalTasks === 10) {
      setShowCelebration(true);
      await TaskManager.saveCompletionHistory();
    }
  };

  const toggleTaskPriority = async (taskId: number) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    // If task is not priority and we already have 3 priorities, show alert
    if (!task.priority && priorityCount >= 3) {
      Alert.alert(
        'Priority Limit Reached',
        'You can only mark 3 tasks as priority per day. Remove a star from another task first.',
        [{ text: 'OK' }]
      );
      return;
    }

    const updatedTasks = tasks.map(t =>
      t.id === taskId ? { ...t, priority: !t.priority } : t
    );
    setTasks(updatedTasks);
    setPriorityCount(updatedTasks.filter(t => t.priority).length);
    await TaskManager.saveTasks(updatedTasks);
  };

  const resetTasks = async () => {
    Alert.alert(
      'Reset Tasks',
      'Are you sure you want to clear all tasks for today? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            const freshTasks = TaskManager.createEmptyTasks();
            setTasks(freshTasks);
            setPriorityCount(0);
            await TaskManager.saveTasks(freshTasks);
          }
        }
      ]
    );
  };

  const completedTasks = tasks.filter(task => task.completed && task.text.trim()).length;
  const totalTasks = tasks.filter(task => task.text.trim()).length;

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.titleContainer}>
            <Calendar size={28} color="#3B82F6" />
            <Text style={styles.title}>Daily 10 To-Do</Text>
          </View>
          <TouchableOpacity onPress={resetTasks} style={styles.resetButton}>
            <RefreshCw size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>
        
        <Text style={styles.date}>
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </Text>
        
        <ProgressBar completed={completedTasks} total={Math.max(totalTasks, 1)} />
        
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{completedTasks}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{priorityCount}/3</Text>
            <Text style={styles.statLabel}>Priority</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{Math.round((completedTasks / Math.max(totalTasks, 1)) * 100)}%</Text>
            <Text style={styles.statLabel}>Progress</Text>
          </View>
        </View>
      </View>

      {/* Task List */}
      <ScrollView style={styles.tasksList} showsVerticalScrollIndicator={false}>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onUpdateText={updateTaskText}
            onToggleCompletion={toggleTaskCompletion}
            onTogglePriority={toggleTaskPriority}
            canAddPriority={priorityCount < 3 || task.priority}
          />
        ))}
        
        <View style={styles.bottomPadding} />
      </ScrollView>

      <CelebrationModal
        visible={showCelebration}
        onClose={() => setShowCelebration(false)}
      />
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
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
  resetButton: {
    padding: 8,
  },
  date: {
    fontSize: 16,
    color: '#94A3B8',
    marginBottom: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#60A5FA',
  },
  statLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },
  tasksList: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  bottomPadding: {
    height: 100,
  },
});