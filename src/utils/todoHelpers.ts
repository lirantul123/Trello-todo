import type { Todo, TodoStatus, TodoFilter, Priority, Section, SectionConfig } from '../types/todo';

/**
 * Generates a unique ID for a new todo
 * @returns Unique string ID
 */
export const generateTodoId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Common story point values (Fibonacci sequence)
 */
export const STORY_POINTS = [1, 2, 3, 5, 8, 13, 21];

/**
 * Creates a new todo item
 * @param text - The todo text content
 * @param priority - Priority level (default: 'medium')
 * @param section - Section/category (default: 'todo')
 * @param storyPoints - Story points estimate (optional)
 * @returns New Todo object
 */
export const createTodo = (
  text: string,
  priority: Priority = 'medium',
  section: Section = 'todo',
  storyPoints?: number
): Todo => {
  return {
    id: generateTodoId(),
    text: text.trim(),
    completed: section === 'done',
    createdAt: Date.now(),
    priority,
    storyPoints,
    section,
  };
};

/**
 * Section configurations for Trello-like columns
 * Using gentle, pastel colors for better visual comfort
 */
export const sectionConfigs: SectionConfig[] = [
  { id: 'todo', title: 'To Do', color: '#93c5fd' },
  { id: 'in-progress', title: 'In Progress', color: '#fcd34d' },
  { id: 'waiting-for-review', title: 'Waiting for Review', color: '#c4b5fd' },
  { id: 'waiting-for-tests', title: 'Waiting for Tests', color: '#fbbf24' },
  { id: 'done', title: 'Done', color: '#86efac' },
];

/**
 * Filter functions for different todo statuses
 */
export const todoFilters: Record<TodoStatus, TodoFilter> = {
  all: () => true,
  active: (todo) => !todo.completed,
  completed: (todo) => todo.completed,
};

/**
 * Gets the appropriate filter function based on status
 * @param status - The filter status
 * @returns Filter function
 */
export const getFilterFunction = (status: TodoStatus): TodoFilter => {
  return todoFilters[status];
};


