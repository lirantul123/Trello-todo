import type { Priority } from '../types/todo';

/**
 * Gets priority icon and label
 */
export const getPriorityInfo = (priority: Priority): { icon: string; label: string; color: string } => {
  switch (priority) {
    case 'high':
      return { icon: '🔥', label: 'Urgent', color: '#dc2626' };
    case 'medium':
      return { icon: '⚡', label: 'Normal', color: '#d97706' };
    case 'low':
      return { icon: '💚', label: 'Low', color: '#16a34a' };
    default:
      return { icon: '⚡', label: 'Normal', color: '#d97706' };
  }
};

