/**
 * Represents the completion status of a todo item
 */
export type TodoStatus = 'all' | 'active' | 'completed';

/**
 * Priority levels for todos
 */
export type Priority = 'high' | 'medium' | 'low';

/**
 * Section/Category for organizing todos (like Trello columns)
 */
export type Section = 'todo' | 'in-progress' | 'waiting-for-review' | 'waiting-for-tests' | 'done';

/**
 * Subtask interface
 */
export interface Subtask {
  id: string;
  text: string;
  completed: boolean;
}

/**
 * Core todo item interface
 */
export interface Todo {
  id: string;
  text: string;
  description?: string;
  completed: boolean;
  createdAt: number;
  priority: Priority;
  storyPoints?: number;
  section: Section;
  subtasks?: Subtask[];
}

/**
 * Filter function type for filtering todos
 */
export type TodoFilter = (todo: Todo) => boolean;

/**
 * Section configuration
 */
export interface SectionConfig {
  id: Section;
  title: string;
  color: string;
}


