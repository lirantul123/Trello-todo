import { useState, DragEvent } from 'react';
import { TodoList } from '../TodoList/TodoList';
import type { Todo, Section, Priority } from '../../types/todo';
import { sectionConfigs } from '../../utils/todoHelpers';
import styles from './Section.module.css';

interface SectionProps {
  section: Section;
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  onUpdateDescription?: (id: string, description: string) => void;
  onUpdateSubtasks?: (id: string, subtasks: Todo['subtasks']) => void;
  onPriorityChange: (id: string, priority: Priority) => void;
  onDragStart: (e: DragEvent, todo: Todo) => void;
  onDragEnd: (e: DragEvent) => void;
  onDragOver: (e: DragEvent) => void;
  onDrop: (e: DragEvent, targetSection: Section) => void;
  onTaskClick?: (todo: Todo) => void;
}

/**
 * Section/Column component (like Trello columns)
 * Displays todos in a specific section with drag and drop support
 */
export const Section = ({
  section,
  todos,
  onToggle,
  onDelete,
  onEdit,
  onUpdateDescription,
  onUpdateSubtasks,
  onPriorityChange,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
  onTaskClick,
}: SectionProps) => {
  const config = sectionConfigs.find((c) => c.id === section);
  const [isDragOver, setIsDragOver] = useState(false);

  /**
   * Handles drop event
   */
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    onDrop(e, section);
  };

  /**
   * Handles drag over event
   * Only show drag over effect if section has tasks (not empty)
   */
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    // Only show drag over animation if section has tasks
    if (todos.length > 0) {
      setIsDragOver(true);
    }
    onDragOver(e);
  };

  /**
   * Handles drag leave
   */
  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    // Only set to false if we're leaving the section itself, not a child
    if (e.currentTarget === e.target) {
      setIsDragOver(false);
    }
  };

  return (
    <div
      className={`${styles.section} ${isDragOver && todos.length > 0 ? styles.dragOver : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      aria-label={`${config?.title} section`}
    >
      <div className={styles.header} style={{ borderTopColor: config?.color }}>
        <h2 className={styles.title}>{config?.title}</h2>
        <span className={styles.count} aria-label={`${todos.length} todos`}>
          {todos.length}
        </span>
      </div>
      <div className={styles.content}>
        <TodoList
          todos={todos}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onUpdateDescription={onUpdateDescription}
          onUpdateSubtasks={onUpdateSubtasks}
          onPriorityChange={onPriorityChange}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
          onTaskClick={onTaskClick}
        />
      </div>
    </div>
  );
};

