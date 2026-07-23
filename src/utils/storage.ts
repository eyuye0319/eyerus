import { TodoItem, Theme } from '../types/todo';
import { INITIAL_TODOS } from '../data/initialData';

const STORAGE_KEY_TODOS = 'wubgzer_todos_v1';
const STORAGE_KEY_THEME = 'wubgzer_todo_theme_v1';

/**
 * Load todos from localStorage. If none exist, populate with demo dataset.
 */
export const loadTodos = (): TodoItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TODOS);
    if (!raw) {
      saveTodos(INITIAL_TODOS);
      return INITIAL_TODOS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return INITIAL_TODOS;
  } catch (error) {
    console.error('Failed to load todos from localStorage:', error);
    return INITIAL_TODOS;
  }
};

/**
 * Save todos array to localStorage.
 */
export const saveTodos = (todos: TodoItem[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY_TODOS, JSON.stringify(todos));
  } catch (error) {
    console.error('Failed to save todos to localStorage:', error);
  }
};

/**
 * Reset todos to initial demo dataset.
 */
export const resetToDemoTodos = (): TodoItem[] => {
  saveTodos(INITIAL_TODOS);
  return INITIAL_TODOS;
};

/**
 * Load theme preference ('light' | 'dark'). Defaults to system preference or 'dark'.
 */
export const loadTheme = (): Theme => {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY_THEME) as Theme | null;
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch (error) {
    console.error('Failed to load theme preference:', error);
  }
  return 'dark'; // modern dark default
};

/**
 * Save theme preference to localStorage.
 */
export const saveTheme = (theme: Theme): void => {
  try {
    localStorage.setItem(STORAGE_KEY_THEME, theme);
  } catch (error) {
    console.error('Failed to save theme preference:', error);
  }
};

/**
 * Export todos as a downloadable JSON file.
 */
export const exportTodosJSON = (todos: TodoItem[]): void => {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(todos, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `wubgzer-todo-backup-${new Date().toISOString().slice(0, 10)}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
};

/**
 * Validate and parse imported JSON string into TodoItem array.
 */
export const parseImportedTodos = (jsonContent: string): TodoItem[] | null => {
  try {
    const parsed = JSON.parse(jsonContent);
    if (!Array.isArray(parsed)) return null;

    // Validate essential keys in each item
    const valid = parsed.every((item: any) => 
      typeof item.id === 'string' &&
      typeof item.title === 'string' &&
      typeof item.completed === 'boolean'
    );

    if (!valid) return null;

    return parsed.map((item: any) => ({
      id: item.id || `import-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title: item.title,
      description: item.description || '',
      completed: !!item.completed,
      priority: ['high', 'medium', 'low'].includes(item.priority) ? item.priority : 'medium',
      category: item.category || 'General',
      dueDate: item.dueDate || undefined,
      createdAt: item.createdAt || new Date().toISOString(),
      updatedAt: item.updatedAt || new Date().toISOString(),
      pinned: !!item.pinned,
      tags: Array.isArray(item.tags) ? item.tags : [],
      subtasks: Array.isArray(item.subtasks) ? item.subtasks : []
    }));
  } catch (err) {
    console.error('Failed to parse imported file:', err);
    return null;
  }
};
