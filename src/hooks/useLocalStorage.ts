import { useState, useEffect } from 'react';
import { getTodosFromStorage, saveTodosToStorage } from '../utils/storage';
import type { Todo } from '../types/todo';

/**
 * Custom hook for managing todos with IndexedDB (with localStorage fallback) persistence
 * @param initialValue - Initial todos array (used only on first render)
 * @returns Tuple of [todos, setTodos] similar to useState
 */
export const useLocalStorage = (initialValue: Todo[] = []): [Todo[], React.Dispatch<React.SetStateAction<Todo[]>>] => {
  const [todos, setTodos] = useState<Todo[]>(initialValue);
  const [isLoading, setIsLoading] = useState(true);

  // Load todos from storage on mount
  useEffect(() => {
    const loadTodos = async () => {
      try {
        const stored = await getTodosFromStorage();
        if (stored.length > 0) {
          setTodos(stored);
        }
      } catch (error) {
        console.error('Error loading todos:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadTodos();
  }, []);

  // Sync to storage whenever todos change (debounced)
  useEffect(() => {
    if (!isLoading) {
      const timeoutId = setTimeout(() => {
        saveTodosToStorage(todos).catch((error) => {
          console.error('Error saving todos:', error);
        });
      }, 300); // Debounce saves by 300ms

      return () => clearTimeout(timeoutId);
    }
  }, [todos, isLoading]);

  return [todos, setTodos];
};


