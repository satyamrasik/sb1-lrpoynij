import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Star, Check } from 'lucide-react-native';

interface Task {
  id: number;
  text: string;
  completed: boolean;
  priority: boolean;
}

interface TaskItemProps {
  task: Task;
  onUpdateText: (taskId: number, text: string) => void;
  onToggleCompletion: (taskId: number) => void;
  onTogglePriority: (taskId: number) => void;
  canAddPriority: boolean;
}

export function TaskItem({
  task,
  onUpdateText,
  onToggleCompletion,
  onTogglePriority,
  canAddPriority,
}: TaskItemProps) {
  const [scaleAnim] = useState(new Animated.Value(1));

  const handleToggleCompletion = () => {
    // Animate button press
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    onToggleCompletion(task.id);
  };

  const handleTogglePriority = () => {
    if (!task.priority && !canAddPriority) {
      return;
    }
    onTogglePriority(task.id);
  };

  return (
    <Animated.View
      style={[
        styles.container,
        task.completed && styles.completedContainer,
        { transform: [{ scale: scaleAnim }] },
      ]}
    >
      <View style={styles.numberContainer}>
        <Text style={[styles.number, task.completed && styles.completedNumber]}>
          {task.id}
        </Text>
      </View>

      <View style={styles.content}>
        <TextInput
          style={[
            styles.textInput,
            task.completed && styles.completedText,
          ]}
          placeholder={`Task ${task.id}...`}
          placeholderTextColor="#64748B"
          value={task.text}
          onChangeText={(text) => onUpdateText(task.id, text)}
          multiline
          maxLength={100}
        />
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[
            styles.actionButton,
            styles.priorityButton,
            (!task.priority && !canAddPriority) && styles.disabledButton,
          ]}
          onPress={handleTogglePriority}
          disabled={!task.priority && !canAddPriority}
        >
          <Star
            size={20}
            color={task.priority ? '#F59E0B' : '#D1D5DB'}
            fill={task.priority ? '#F59E0B' : 'transparent'}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.actionButton,
            styles.completeButton,
            task.completed && styles.completedButton,
          ]}
          onPress={handleToggleCompletion}
        >
          <Check
            size={20}
            color={task.completed ? '#FFFFFF' : '#D1D5DB'}
          />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#334155',
  },
  completedContainer: {
    opacity: 0.7,
    backgroundColor: '#0F172A',
    borderColor: '#1E293B',
  },
  numberContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#60A5FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    shadowColor: '#60A5FA',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  number: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  completedNumber: {
    opacity: 0.7,
  },
  content: {
    flex: 1,
    marginRight: 12,
  },
  textInput: {
    fontSize: 16,
    color: '#F1F5F9',
    lineHeight: 22,
    minHeight: 22,
    paddingVertical: 4,
    placeholderTextColor: '#64748B',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#64748B',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#334155',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  priorityButton: {
    backgroundColor: '#451A03',
    borderWidth: 1,
    borderColor: '#F59E0B',
  },
  completeButton: {
    backgroundColor: '#374151',
  },
  completedButton: {
    backgroundColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 4,
  },
  disabledButton: {
    opacity: 0.5,
    backgroundColor: '#1E293B',
  },
});