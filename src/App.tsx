import { useState, useMemo, DragEvent } from 'react';
import { TodoForm } from './components/TodoForm/TodoForm';
import { Section } from './components/Section/Section';
import { TaskModal } from './components/TaskModal/TaskModal';
import { useLocalStorage } from './hooks/useLocalStorage';
import { createTodo, sectionConfigs } from './utils/todoHelpers';
import type { Todo, Priority, Section as SectionType } from './types/todo';
import styles from './App.module.css';

/**
 * Main App component
 * Manages todo state, sections, drag & drop, and all CRUD operations
 */
function App() {
  const [todos, setTodos] = useLocalStorage();
  const [draggedTodo, setDraggedTodo] = useState<Todo | null>(null);
  const [selectedTask, setSelectedTask] = useState<Todo | null>(null);

  /**
   * Adds a new todo to the list
   */
  const handleAddTodo = (text: string, priority: Priority, storyPoints?: number) => {
    const newTodo = createTodo(text, priority, 'todo', storyPoints);
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };

  /**
   * Toggles the completion state of a todo
   */
  const handleToggleTodo = (id: string) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        if (todo.id === id) {
          const newCompleted = !todo.completed;
          // Update section based on completion
          const newSection: SectionType = newCompleted ? 'done' : 'todo';
          return { ...todo, completed: newCompleted, section: newSection };
        }
        return todo;
      })
    );
  };

  /**
   * Deletes a todo from the list
   */
  const handleDeleteTodo = (id: string) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  /**
   * Updates the text of an existing todo
   */
  const handleEditTodo = (id: string, newText: string) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
  };

  /**
   * Updates the description of a todo
   */
  const handleUpdateDescription = (id: string, description: string) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, description } : todo))
    );
  };

  /**
   * Updates the subtasks of a todo
   */
  const handleUpdateSubtasks = (id: string, subtasks: Todo['subtasks']) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, subtasks } : todo))
    );
  };

  /**
   * Updates the priority of a todo
   */
  const handlePriorityChange = (id: string, priority: Priority) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, priority } : todo))
    );
  };

  /**
   * Handles task click - opens modal
   */
  const handleTaskClick = (todo: Todo) => {
    setSelectedTask(todo);
  };

  /**
   * Handles task update from modal
   */
  const handleTaskUpdate = (id: string, updates: Partial<Todo>) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, ...updates } : todo))
    );
    // Update selected task to reflect changes
    if (selectedTask && selectedTask.id === id) {
      setSelectedTask({ ...selectedTask, ...updates });
    }
  };

  /**
   * Handles drag start
   */
  const handleDragStart = (e: DragEvent, todo: Todo) => {
    setDraggedTodo(todo);
    e.dataTransfer.effectAllowed = 'move';
  };

  /**
   * Handles drag end
   */
  const handleDragEnd = (e: DragEvent) => {
    setDraggedTodo(null);
  };

  /**
   * Handles drag over
   */
  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  /**
   * Handles drop - moves todo to target section
   */
  const handleDrop = (e: DragEvent, targetSection: SectionType) => {
    e.preventDefault();
    if (!draggedTodo) return;

    setTodos((prevTodos) =>
      prevTodos.map((todo) => {
        if (todo.id === draggedTodo.id) {
          const newCompleted = targetSection === 'done';
          return {
            ...todo,
            section: targetSection,
            completed: newCompleted,
          };
        }
        return todo;
      })
    );

    setDraggedTodo(null);
  };

  /**
   * Groups todos by section
   */
  const todosBySection = useMemo(() => {
    const grouped: Record<SectionType, Todo[]> = {
      todo: [],
      'in-progress': [],
      'waiting-for-review': [],
      'waiting-for-tests': [],
      done: [],
    };

    todos.forEach((todo) => {
      if (grouped[todo.section]) {
        grouped[todo.section].push(todo);
      }
    });

    return grouped;
  }, [todos]);

  return (
    <div className={styles.app}>
      <main className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Trello TODO App</h1>
          <p className={styles.subtitle}>Drag tasks between sections to organize your work</p>
        </header>

        <TodoForm onAddTodo={handleAddTodo} />

        <div className={styles.sectionsContainer}>
          {sectionConfigs.map((sectionConfig) => (
            <Section
              key={sectionConfig.id}
              section={sectionConfig.id}
              todos={todosBySection[sectionConfig.id]}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
              onEdit={handleEditTodo}
              onUpdateDescription={handleUpdateDescription}
              onUpdateSubtasks={handleUpdateSubtasks}
              onPriorityChange={handlePriorityChange}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onTaskClick={handleTaskClick}
            />
          ))}
        </div>

        {todos.length > 0 && (
          <footer className={styles.footer}>
            <p className={styles.footerText}>
              {todos.length} {todos.length === 1 ? 'task' : 'tasks'} total
            </p>
          </footer>
        )}
      </main>

      {selectedTask && (
        <TaskModal
          todo={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdate={(updates) => handleTaskUpdate(selectedTask.id, updates)}
          onDelete={handleDeleteTodo}
        />
      )}
    </div>
  );
}

export default App;


