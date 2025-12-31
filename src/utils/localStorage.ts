/**
 * LocalStorage utility functions for persisting todo data
 */

import type { Todo, Priority, Section } from '../types/todo';

const STORAGE_KEY = 'trello-todos';

/**
 * Migrates old todo format to new format with priority and section
 * @param todo - Todo object that may be missing new fields
 * @returns Migrated Todo object
 */
const migrateTodo = (todo: any): Todo => {
  // Remove categoryId if it exists (old format)
  const { categoryId, ...rest } = todo;
  return {
    ...rest,
    priority: (todo.priority as Priority) || 'medium',
    section: (todo.section as Section) || (todo.completed ? 'done' : 'todo'),
  };
};

/**
 * Retrieves todos from localStorage
 * Migrates old todos to new format if needed
 * @returns Array of todos or empty array if none exist
 */
export const getTodosFromStorage = (): Todo[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const todos = JSON.parse(stored) as any[];
    // Migrate old todos to new format
    return todos.map(migrateTodo);
  } catch (error) {
    console.error('Error reading todos from localStorage:', error);
    return [];
  }
};

/**
 * Saves todos to localStorage
 * @param todos - Array of todos to save
 */
export const saveTodosToStorage = (todos: Todo[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Error saving todos to localStorage:', error);
  }
};


