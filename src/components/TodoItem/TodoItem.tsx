import { useState, DragEvent } from 'react';
import type { Todo, Priority } from '../../types/todo';
import { getPriorityInfo } from '../../utils/taskHelpers';
import styles from './TodoItem.module.css';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  onUpdateDescription?: (id: string, description: string) => void;
  onUpdateSubtasks?: (id: string, subtasks: Todo['subtasks']) => void;
  onPriorityChange?: (id: string, priority: Priority) => void;
  onDragStart?: (e: DragEvent, todo: Todo) => void;
  onDragEnd?: (e: DragEvent) => void;
  onClick?: (todo: Todo) => void;
}

/**
 * Trello-style task card component
 * Clickable card that opens modal for details
 */
export const TodoItem = ({
  todo,
  onToggle,
  onDelete,
  onEdit,
  onPriorityChange,
  onDragStart,
  onDragEnd,
  onClick,
}: TodoItemProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const priorityInfo = getPriorityInfo(todo.priority);
  const subtasks = todo.subtasks || [];
  const completedSubtasks = subtasks.filter((st) => st.completed).length;

  /**
   * Handles card click - opens modal
   */
  const handleClick = (e: React.MouseEvent) => {
    // Don't open modal if clicking on checkbox or priority badge
    if (
      (e.target as HTMLElement).closest('input[type="checkbox"]') ||
      (e.target as HTMLElement).closest('.priorityBadge')
    ) {
      return;
    }
    if (onClick) {
      onClick(todo);
    }
  };

  /**
   * Handles priority change
   */
  const handlePriorityClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onPriorityChange) {
      const priorities: Priority[] = ['low', 'medium', 'high'];
      const currentIndex = priorities.indexOf(todo.priority);
      const nextIndex = (currentIndex + 1) % priorities.length;
      onPriorityChange(todo.id, priorities[nextIndex]);
    }
  };

  /**
   * Handles drag start
   */
  const handleDragStart = (e: DragEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', todo.id);
    if (onDragStart) {
      onDragStart(e, todo);
    }
  };

  /**
   * Handles drag end
   */
  const handleDragEnd = (e: DragEvent<HTMLDivElement>) => {
    setIsDragging(false);
    if (onDragEnd) {
      onDragEnd(e);
    }
  };

  return (
    <div
      className={`${styles.taskCard} ${todo.completed ? styles.completed : ''} ${isDragging ? styles.dragging : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick(e as any);
        }
      }}
      aria-label={`Task: ${todo.text}. Click to view details.`}
    >
      <div className={styles.cardHeader}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          onClick={(e) => e.stopPropagation()}
          className={styles.checkbox}
          aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        <div className={styles.badges}>
          {todo.storyPoints && (
            <span className={styles.storyPointsBadge} title={`${todo.storyPoints} story points`}>
              📊 {todo.storyPoints}
            </span>
          )}
          {onPriorityChange && (
            <button
              type="button"
              onClick={handlePriorityClick}
              className={styles.priorityBadge}
              style={{ borderColor: priorityInfo.color }}
              title={`Priority: ${priorityInfo.label}. Click to change.`}
            >
              <span className={styles.priorityIcon}>{priorityInfo.icon}</span>
            </button>
          )}
        </div>
      </div>

      <div className={styles.cardContent}>
        <h3 className={styles.taskTitle}>{todo.text}</h3>
        {todo.description && (
          <p className={styles.taskDescription}>{todo.description}</p>
        )}
      </div>

      {subtasks.length > 0 && (
        <div className={styles.cardFooter}>
          <span className={styles.subtasksInfo}>
            ✓ {completedSubtasks}/{subtasks.length}
          </span>
        </div>
      )}
    </div>
  );
};
