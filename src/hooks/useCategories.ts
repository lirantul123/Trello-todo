import { useState, useEffect } from 'react';
import { defaultCategories, getDefaultCategory } from '../utils/categories';
import type { Category } from '../types/todo';

const STORAGE_KEY = 'trello-categories';

/**
 * Custom hook for managing categories with localStorage persistence
 */
export const useCategories = (): [Category[], React.Dispatch<React.SetStateAction<Category[]>>] => {
  const [categories, setCategories] = useState<Category[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Category[];
        // Merge with defaults to ensure all default categories exist
        const merged = [...defaultCategories];
        parsed.forEach((cat) => {
          if (!merged.find((c) => c.id === cat.id)) {
            merged.push(cat);
          }
        });
        return merged;
      }
      return defaultCategories;
    } catch (error) {
      console.error('Error reading categories from localStorage:', error);
      return defaultCategories;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
    } catch (error) {
      console.error('Error saving categories to localStorage:', error);
    }
  }, [categories]);

  return [categories, setCategories];
};

