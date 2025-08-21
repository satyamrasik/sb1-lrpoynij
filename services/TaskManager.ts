import AsyncStorage from '@react-native-async-storage/async-storage';

interface Task {
  id: number;
  text: string;
  completed: boolean;
  priority: boolean;
}

interface HistoryEntry {
  date: string;
  completedTasks: number;
  totalTasks: number;
  completionRate: number;
}

const TASKS_KEY = 'daily_tasks';
const LAST_RESET_KEY = 'last_reset_date';
const HISTORY_KEY = 'completion_history';

export class TaskManager {
  static createEmptyTasks(): Task[] {
    return Array.from({ length: 10 }, (_, index) => ({
      id: index + 1,
      text: '',
      completed: false,
      priority: false,
    }));
  }

  static async saveTasks(tasks: Task[]): Promise<void> {
    try {
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  }

  static async loadTodaysTasks(): Promise<Task[]> {
    try {
      const tasksJson = await AsyncStorage.getItem(TASKS_KEY);
      if (tasksJson) {
        return JSON.parse(tasksJson);
      }
      return this.createEmptyTasks();
    } catch (error) {
      console.error('Error loading tasks:', error);
      return this.createEmptyTasks();
    }
  }

  static async checkDailyReset(): Promise<boolean> {
    try {
      const today = new Date().toDateString();
      const lastReset = await AsyncStorage.getItem(LAST_RESET_KEY);
      
      if (lastReset !== today) {
        // It's a new day, reset tasks
        const emptyTasks = this.createEmptyTasks();
        await this.saveTasks(emptyTasks);
        await AsyncStorage.setItem(LAST_RESET_KEY, today);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error checking daily reset:', error);
      return false;
    }
  }

  static async saveCompletionHistory(): Promise<void> {
    try {
      const tasks = await this.loadTodaysTasks();
      const completedTasks = tasks.filter(task => task.completed && task.text.trim()).length;
      const totalTasks = tasks.filter(task => task.text.trim()).length;
      
      if (totalTasks === 0) return; // Don't save if no tasks were created
      
      const completionRate = Math.round((completedTasks / totalTasks) * 100);
      const today = new Date().toDateString();
      
      const historyEntry: HistoryEntry = {
        date: today,
        completedTasks,
        totalTasks,
        completionRate,
      };
      
      const existingHistoryJson = await AsyncStorage.getItem(HISTORY_KEY);
      let history: HistoryEntry[] = [];
      
      if (existingHistoryJson) {
        history = JSON.parse(existingHistoryJson);
      }
      
      // Remove any existing entry for today and add the new one
      history = history.filter(entry => entry.date !== today);
      history.push(historyEntry);
      
      // Keep only the last 30 days
      if (history.length > 30) {
        history = history.slice(-30);
      }
      
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch (error) {
      console.error('Error saving completion history:', error);
    }
  }

  static async getCompletionHistory(): Promise<HistoryEntry[]> {
    try {
      const historyJson = await AsyncStorage.getItem(HISTORY_KEY);
      if (historyJson) {
        return JSON.parse(historyJson);
      }
      return [];
    } catch (error) {
      console.error('Error loading completion history:', error);
      return [];
    }
  }

  static async clearHistory(): Promise<void> {
    try {
      await AsyncStorage.removeItem(HISTORY_KEY);
    } catch (error) {
      console.error('Error clearing history:', error);
    }
  }
}