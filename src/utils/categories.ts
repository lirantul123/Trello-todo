import type { Category } from '../types/todo';

/**
 * Default categories with colors and icons
 */
export const defaultCategories: Category[] = [
  { id: 'work', name: 'Work', color: '#3b82f6', icon: '💼' },
  { id: 'personal', name: 'Personal', color: '#10b981', icon: '👤' },
  { id: 'shopping', name: 'Shopping', color: '#f59e0b', icon: '🛒' },
  { id: 'health', name: 'Health', color: '#ef4444', icon: '💊' },
  { id: 'finance', name: 'Finance', color: '#8b5cf6', icon: '💰' },
  { id: 'home', name: 'Home', color: '#ec4899', icon: '🏠' },
  { id: 'other', name: 'Other', color: '#6b7280', icon: '📝' },
];

/**
 * Gets a category by ID
 */
export const getCategoryById = (categories: Category[], id: string): Category | undefined => {
  return categories.find((cat) => cat.id === id);
};

/**
 * Gets the default category (usually 'other')
 */
export const getDefaultCategory = (categories: Category[]): Category => {
  return categories.find((cat) => cat.id === 'other') || categories[0];
};

