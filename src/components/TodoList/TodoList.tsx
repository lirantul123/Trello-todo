import { DragEvent } from 'react';
import { TodoItem } from '../TodoItem/TodoItem';
import type { Todo, Priority } from '../../types/todo';
import styles from './TodoList.module.css';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  onUpdateDescription?: (id: string, description: string) => void;
  onUpdateSubtasks?: (id: string, subtasks: Todo['subtasks']) => void;
  onPriorityChange?: (id: string, priority: Priority) => void;
  onDragStart?: (e: DragEvent, todo: Todo) => void;
  onDragEnd?: (e: DragEvent) => void;
  onTaskClick?: (todo: Todo) => void;
}

/**
 * List component for displaying todos
 * Shows empty state when no todos match the current filter
 */
export const TodoList = ({
  todos,
  onToggle,
  onDelete,
  onEdit,
  onUpdateDescription,
  onUpdateSubtasks,
  onPriorityChange,
  onDragStart,
  onDragEnd,
  onTaskClick,
}: TodoListProps) => {
  if (todos.length === 0) {
    return (
      <div className={styles.emptyState} role="status" aria-live="polite">
        <p className={styles.emptyText}>No tasks in this section</p>
      </div>
    );
  }

  return (
    <ul className={styles.todoList} role="list" aria-label="Todo list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onUpdateDescription={onUpdateDescription}
          onUpdateSubtasks={onUpdateSubtasks}
          onPriorityChange={onPriorityChange}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
          onClick={onTaskClick}
        />
      ))}
    </ul>
  );
};


