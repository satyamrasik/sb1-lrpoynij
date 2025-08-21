import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { X } from 'lucide-react-native';

interface CelebrationModalProps {
  visible: boolean;
  onClose: () => void;
}

const celebrationMessages = [
  "🎉 Incredible! You completed all 10 tasks!",
  "🌟 What a productive day! All tasks done!",
  "🚀 Outstanding work! 10/10 completed!",
  "✨ You're on fire! Perfect day achieved!",
  "🏆 Champion! All your tasks are complete!",
  "💪 Unstoppable! You crushed today's goals!",
  "🎯 Bullseye! Perfect task completion!",
  "⭐ Superstar performance today!",
];

const motivationalQuotes = [
  "Success is the sum of small efforts repeated day in and day out.",
  "The secret to getting ahead is getting started.",
  "Don't wait for opportunity. Create it.",
  "Progress, not perfection, is the goal.",
  "Small daily improvements lead to stunning results.",
  "You are capable of amazing things.",
  "Every accomplishment starts with the decision to try.",
  "Focus on progress, not perfection.",
];

export function CelebrationModal({ visible, onClose }: CelebrationModalProps) {
  const [scaleAnim] = useState(new Animated.Value(0));
  const [bounceAnim] = useState(new Animated.Value(0));
  const [message] = useState(() => 
    celebrationMessages[Math.floor(Math.random() * celebrationMessages.length)]
  );
  const [quote] = useState(() => 
    motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]
  );

  useEffect(() => {
    if (visible) {
      // Entrance animation
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.loop(
          Animated.sequence([
            Animated.timing(bounceAnim, {
              toValue: 1,
              duration: 800,
              useNativeDriver: true,
            }),
            Animated.timing(bounceAnim, {
              toValue: 0,
              duration: 800,
              useNativeDriver: true,
            }),
          ]),
          { iterations: 3 }
        ),
      ]).start();
    } else {
      // Reset animations
      scaleAnim.setValue(0);
      bounceAnim.setValue(0);
    }
  }, [visible, scaleAnim, bounceAnim]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.modal,
            {
              transform: [
                { scale: scaleAnim },
                {
                  translateY: bounceAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -10],
                  }),
                },
              ],
            },
          ]}
        >
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <X size={24} color="#6B7280" />
          </TouchableOpacity>

          <View style={styles.content}>
            <Text style={styles.emoji}>🎊</Text>
            <Text style={styles.title}>Congratulations!</Text>
            <Text style={styles.message}>{message}</Text>
            
            <View style={styles.stats}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>10</Text>
                <Text style={styles.statLabel}>Tasks</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>100%</Text>
                <Text style={styles.statLabel}>Complete</Text>
              </View>
            </View>

            <View style={styles.quoteContainer}>
              <Text style={styles.quote}>"{quote}"</Text>
            </View>

            <TouchableOpacity style={styles.doneButton} onPress={onClose}>
              <Text style={styles.doneButtonText}>Awesome! 🎉</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modal: {
    backgroundColor: '#1E293B',
    borderRadius: 24,
    padding: 24,
    width: width * 0.9,
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 25,
    borderWidth: 1,
    borderColor: '#334155',
  },
  closeButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  content: {
    alignItems: 'center',
  },
  emoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    fontSize: 18,
    color: '#60A5FA',
    marginBottom: 24,
    textAlign: 'center',
    fontWeight: '600',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 24,
  },
  statItem: {
    alignItems: 'center',
    backgroundColor: '#0F172A',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 16,
    minWidth: 80,
    borderWidth: 1,
    borderColor: '#334155',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: '700',
    color: '#60A5FA',
  },
  statLabel: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 4,
  },
  quoteContainer: {
    backgroundColor: '#0F172A',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
    borderWidth: 1,
    borderColor: '#334155',
  },
  quote: {
    fontSize: 16,
    color: '#CBD5E1',
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
  },
  doneButton: {
    background: 'linear-gradient(135deg, #10B981, #059669)',
    backgroundColor: '#10B981',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    width: '100%',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  doneButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
});