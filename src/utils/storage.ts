import type { Todo, Priority, Section } from '../types/todo';
import {
  getTodosFromIndexedDB,
  saveTodosToIndexedDB as saveTodosToIndexedDBFunc,
  isIndexedDBAvailable,
} from './indexedDB';
import {
  getTodosFromStorage as getTodosFromLocalStorage,
  saveTodosToStorage as saveTodosToLocalStorage,
} from './localStorage';

/**
 * Migrates old todo format to new format
 */
const migrateTodo = (todo: any): Todo => {
  const { categoryId, ...rest } = todo;
  return {
    ...rest,
    priority: (todo.priority as Priority) || 'medium',
    section: (todo.section as Section) || (todo.completed ? 'done' : 'todo'),
  };
};

/**
 * Gets todos from IndexedDB (preferred) or localStorage (fallback)
 * Also migrates data from localStorage to IndexedDB if needed
 */
export const getTodosFromStorage = async (): Promise<Todo[]> => {
  try {
    // Try IndexedDB first
    if (isIndexedDBAvailable()) {
      const indexedTodos = await getTodosFromIndexedDB();
      if (indexedTodos.length > 0) {
        return indexedTodos.map(migrateTodo);
      }

      // If IndexedDB is empty, try to migrate from localStorage
      const localTodos = getTodosFromLocalStorage();
      if (localTodos.length > 0) {
        // Migrate to IndexedDB
        await saveTodosToIndexedDBFunc(localTodos);
        return localTodos.map(migrateTodo);
      }
    }

    // Fallback to localStorage
    return getTodosFromLocalStorage().map(migrateTodo);
  } catch (error) {
    console.error('Error reading todos:', error);
    // Fallback to localStorage
    return getTodosFromLocalStorage().map(migrateTodo);
  }
};

/**
 * Saves todos to IndexedDB (preferred) or localStorage (fallback)
 */
export const saveTodosToStorage = async (todos: Todo[]): Promise<void> => {
  try {
    // Try IndexedDB first
    if (isIndexedDBAvailable()) {
      await saveTodosToIndexedDBFunc(todos);
      // Also save to localStorage as backup
      saveTodosToLocalStorage(todos);
      return;
    }

    // Fallback to localStorage
    saveTodosToLocalStorage(todos);
  } catch (error) {
    console.error('Error saving todos to IndexedDB, falling back to localStorage:', error);
    // Fallback to localStorage
    saveTodosToLocalStorage(todos);
  }
};

