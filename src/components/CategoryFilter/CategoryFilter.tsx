import type { Category } from '../../types/todo';
import styles from './CategoryFilter.module.css';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategoryId: string | null;
  onCategoryChange: (categoryId: string | null) => void;
}

/**
 * Category filter component for filtering todos by category
 */
export const CategoryFilter = ({
  categories,
  selectedCategoryId,
  onCategoryChange,
}: CategoryFilterProps) => {
  return (
    <div className={styles.filterContainer} role="group" aria-label="Filter by category">
      <button
        type="button"
        onClick={() => onCategoryChange(null)}
        className={`${styles.filterButton} ${selectedCategoryId === null ? styles.active : ''}`}
        aria-pressed={selectedCategoryId === null}
        aria-label="Show all categories"
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onCategoryChange(category.id)}
          className={`${styles.filterButton} ${selectedCategoryId === category.id ? styles.active : ''}`}
          style={{
            borderColor: category.color,
            backgroundColor: selectedCategoryId === category.id ? category.color : 'transparent',
            color: selectedCategoryId === category.id ? 'white' : category.color,
          }}
          aria-pressed={selectedCategoryId === category.id}
          aria-label={`Filter by ${category.name} category`}
        >
          {category.icon && <span className={styles.icon}>{category.icon}</span>}
          <span>{category.name}</span>
        </button>
      ))}
    </div>
  );
};

