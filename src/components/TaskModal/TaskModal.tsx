import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import type { Todo, Priority, Subtask } from '../../types/todo';
import { getPriorityInfo } from '../../utils/taskHelpers';
import { STORY_POINTS } from '../../utils/todoHelpers';
import styles from './TaskModal.module.css';

interface TaskModalProps {
  todo: Todo;
  onClose: () => void;
  onUpdate: (updates: Partial<Todo>) => void;
  onDelete: (id: string) => void;
}

/**
 * Generates a unique ID for a subtask
 */
const generateSubtaskId = (): string => {
  return `subtask-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Task detail modal component
 * Opens when clicking a task card, shows all task details
 */
export const TaskModal = ({ todo, onClose, onUpdate, onDelete }: TaskModalProps) => {
  const [title, setTitle] = useState(todo.text);
  const [description, setDescription] = useState(todo.description || '');
  const [priority, setPriority] = useState<Priority>(todo.priority);
  const [storyPoints, setStoryPoints] = useState<number | ''>(todo.storyPoints || '');
  const [subtasks, setSubtasks] = useState<Subtask[]>(todo.subtasks || []);
  const [newSubtaskText, setNewSubtaskText] = useState('');
  const titleInputRef = useRef<HTMLInputElement>(null);
  const handleSaveRef = useRef<() => void>();

  const priorityInfo = getPriorityInfo(priority);
  const completedSubtasks = subtasks.filter((st) => st.completed).length;

  // Save changes when closing
  const handleSave = () => {
    onUpdate({
      text: title.trim() || todo.text,
      description: description.trim() || undefined,
      priority,
      storyPoints: storyPoints || undefined,
      subtasks: subtasks.length > 0 ? subtasks : undefined,
    });
    onClose();
  };

  // Keep handleSave ref updated
  handleSaveRef.current = handleSave;

  // Focus title input on mount
  useEffect(() => {
    if (titleInputRef.current) {
      titleInputRef.current.focus();
      titleInputRef.current.select();
    }
  }, []);

  // Handle Escape key
  useEffect(() => {
    const handleEscape = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape' && handleSaveRef.current) {
        handleSaveRef.current();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  const handleAddSubtask = () => {
    if (newSubtaskText.trim()) {
      const newSubtask: Subtask = {
        id: generateSubtaskId(),
        text: newSubtaskText.trim(),
        completed: false,
      };
      setSubtasks([...subtasks, newSubtask]);
      setNewSubtaskText('');
    }
  };

  const handleToggleSubtask = (subtaskId: string) => {
    setSubtasks(
      subtasks.map((st) => (st.id === subtaskId ? { ...st, completed: !st.completed } : st))
    );
  };

  const handleDeleteSubtask = (subtaskId: string) => {
    setSubtasks(subtasks.filter((st) => st.id !== subtaskId));
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(todo.id);
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={handleSave}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <input
            ref={titleInputRef}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={styles.titleInput}
            placeholder="Task title"
          />
          <button
            type="button"
            onClick={handleSave}
            className={styles.closeButton}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.section}>
            <label className={styles.label}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a description..."
              className={styles.descriptionInput}
              rows={4}
            />
          </div>

          <div className={styles.metadata}>
            <div className={styles.metadataItem}>
              <label className={styles.label}>Priority</label>
              <div className={styles.priorityButtons}>
                {(['low', 'medium', 'high'] as Priority[]).map((p) => {
                  const info = getPriorityInfo(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={`${styles.priorityButton} ${priority === p ? styles.active : ''}`}
                      style={{
                        borderColor: info.color,
                        backgroundColor: priority === p ? `${info.color}20` : 'transparent',
                        color: priority === p ? info.color : 'var(--text-primary)',
                      }}
                    >
                      <span>{info.icon}</span>
                      <span>{info.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.metadataItem}>
              <label className={styles.label}>Story Points</label>
              <select
                value={storyPoints}
                onChange={(e) => setStoryPoints(e.target.value === '' ? '' : Number(e.target.value))}
                className={styles.storyPointsSelect}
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

          <div className={styles.section}>
            <label className={styles.label}>
              Subtasks ({completedSubtasks}/{subtasks.length})
            </label>
            <div className={styles.subtasksList}>
              {subtasks.map((subtask) => (
                <div key={subtask.id} className={styles.subtask}>
                  <input
                    type="checkbox"
                    checked={subtask.completed}
                    onChange={() => handleToggleSubtask(subtask.id)}
                    className={styles.subtaskCheckbox}
                  />
                  <input
                    type="text"
                    value={subtask.text}
                    onChange={(e) =>
                      setSubtasks(
                        subtasks.map((st) =>
                          st.id === subtask.id ? { ...st, text: e.target.value } : st
                        )
                      )
                    }
                    className={`${styles.subtaskInput} ${subtask.completed ? styles.completed : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteSubtask(subtask.id)}
                    className={styles.subtaskDelete}
                  >
                    ×
                  </button>
                </div>
              ))}
              <div className={styles.addSubtask}>
                <input
                  type="text"
                  value={newSubtaskText}
                  onChange={(e) => setNewSubtaskText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddSubtask();
                    }
                  }}
                  placeholder="Add a subtask..."
                  className={styles.newSubtaskInput}
                />
                <button
                  type="button"
                  onClick={handleAddSubtask}
                  className={styles.addSubtaskButton}
                  disabled={!newSubtaskText.trim()}
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button type="button" onClick={handleDelete} className={styles.deleteButton}>
            Delete Task
          </button>
          <button type="button" onClick={handleSave} className={styles.saveButton}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

