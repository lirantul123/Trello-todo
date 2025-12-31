import type { TodoStatus } from '../../types/todo';
import styles from './FilterButtons.module.css';

interface FilterButtonsProps {
  currentFilter: TodoStatus;
  onFilterChange: (filter: TodoStatus) => void;
  activeCount: number;
  completedCount: number;
}

/**
 * Filter buttons component for filtering todos by status
 * Shows counts for active and completed todos
 */
export const FilterButtons = ({
  currentFilter,
  onFilterChange,
  activeCount,
  completedCount,
}: FilterButtonsProps) => {
  const filters: { status: TodoStatus; label: string }[] = [
    { status: 'all', label: 'All' },
    { status: 'active', label: 'Active' },
    { status: 'completed', label: 'Completed' },
  ];

  return (
    <div className={styles.filterContainer} role="group" aria-label="Filter todos">
      {filters.map(({ status, label }) => (
        <button
          key={status}
          type="button"
          onClick={() => onFilterChange(status)}
          className={`${styles.filterButton} ${currentFilter === status ? styles.active : ''}`}
          aria-pressed={currentFilter === status}
          aria-label={`Filter by ${label.toLowerCase()}`}
        >
          {label}
          {status === 'active' && activeCount > 0 && (
            <span className={styles.count} aria-label={`${activeCount} active todos`}>
              {activeCount}
            </span>
          )}
          {status === 'completed' && completedCount > 0 && (
            <span className={styles.count} aria-label={`${completedCount} completed todos`}>
              {completedCount}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};


