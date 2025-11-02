import { Task } from '../types';

const TASKS_KEY = 'tasks';
const THEME_KEY = 'theme';

export const loadTasksFromStorage = (): Task[] => {
  try {
    const tasksJson = localStorage.getItem(TASKS_KEY);
    return tasksJson ? JSON.parse(tasksJson) : [];
  } catch (error) {
    console.error('Error loading tasks from localStorage:', error);
    return [];
  }
};

export const saveTasksToStorage = (tasks: Task[]): void => {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks to localStorage:', error);
  }
};

export const loadThemeFromStorage = (): 'light' | 'dark' => {
  try {
    const theme = localStorage.getItem(THEME_KEY);
    return (theme === 'dark' ? 'dark' : 'light') as 'light' | 'dark';
  } catch (error) {
    console.error('Error loading theme from localStorage:', error);
    return 'light';
  }
};

export const saveThemeToStorage = (theme: 'light' | 'dark'): void => {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error('Error saving theme to localStorage:', error);
  }
};
