import { useState, FormEvent, KeyboardEvent } from 'react';
import type { Priority } from '../../types/todo';
import { STORY_POINTS } from '../../utils/todoHelpers';
import styles from './TodoForm.module.css';

interface TodoFormProps {
  onAddTodo: (text: string, priority: Priority, storyPoints?: number) => void;
}

/**
 * Form component for adding new todos
 * Supports Enter key to submit, priority, and story points
 */
export const TodoForm = ({ onAddTodo }: TodoFormProps) => {
  const [inputValue, setInputValue] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [storyPoints, setStoryPoints] = useState<number | ''>('');

  /**
   * Handles form submission
   */
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddTodo(inputValue, priority, storyPoints || undefined);
      setInputValue('');
      setPriority('medium'); // Reset to default
      setStoryPoints(''); // Reset to default
    }
  };

  /**
   * Handles Enter key press for adding todos
   */
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (inputValue.trim()) {
        onAddTodo(inputValue, priority, storyPoints || undefined);
        setInputValue('');
        setPriority('medium'); // Reset to default
        setStoryPoints(''); // Reset to default
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <label htmlFor="todo-input" className={styles.label}>
        Add a new task
      </label>
      <div className={styles.inputGroup}>
        <input
          id="todo-input"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="What needs to be done?"
          className={styles.input}
          aria-label="Todo input"
          aria-describedby="todo-input-hint"
        />
        <div className={styles.controlsGroup}>
          <select
            id="priority-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className={styles.prioritySelect}
            aria-label="Priority level"
            title="Priority"
          >
            <option value="low">💚 Low</option>
            <option value="medium">⚡ Normal</option>
            <option value="high">🔥 Urgent</option>
          </select>
          <select
            id="story-points-select"
            value={storyPoints}
            onChange={(e) => setStoryPoints(e.target.value === '' ? '' : Number(e.target.value))}
            className={styles.storyPointsSelect}
            aria-label="Story points"
            title="Story Points"
          >
            <option value="">No SP</option>
            {STORY_POINTS.map((sp) => (
              <option key={sp} value={sp}>
                {sp} SP
              </option>
            ))}
          </select>
        </div>
      </div>
      <span id="todo-input-hint" className={styles.hint}>
        Press Enter to add • Set priority and story points
      </span>
    </form>
  );
};


