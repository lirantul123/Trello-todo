import type { Todo } from '../types/todo';

const DB_NAME = 'TrelloTodoDB';
const DB_VERSION = 1;
const STORE_NAME = 'todos';

/**
 * Opens IndexedDB database
 */
const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const objectStore = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        objectStore.createIndex('section', 'section', { unique: false });
        objectStore.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
  });
};

/**
 * Gets all todos from IndexedDB
 */
export const getTodosFromIndexedDB = async (): Promise<Todo[]> => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result || []);
    });
  } catch (error) {
    console.error('Error reading from IndexedDB:', error);
    return [];
  }
};

/**
 * Saves todos to IndexedDB
 * Uses put() to update existing or add new todos
 */
export const saveTodosToIndexedDB = async (todos: Todo[]): Promise<void> => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      // Get all existing todos to remove ones not in new list
      const getAllRequest = store.getAll();
      
      getAllRequest.onsuccess = () => {
        const existingTodos = getAllRequest.result || [];
        const existingIds = new Set(existingTodos.map((t: Todo) => t.id));
        const newIds = new Set(todos.map((t) => t.id));

        // Delete todos that are no longer in the list
        existingIds.forEach((id) => {
          if (!newIds.has(id)) {
            store.delete(id);
          }
        });

        // Put all todos (updates existing, adds new)
        if (todos.length === 0) {
          transaction.oncomplete = () => resolve();
          return;
        }

        let completed = 0;
        todos.forEach((todo) => {
          const putRequest = store.put(todo);
          putRequest.onsuccess = () => {
            completed++;
            if (completed === todos.length) {
              resolve();
            }
          };
          putRequest.onerror = () => reject(putRequest.error);
        });
      };

      getAllRequest.onerror = () => reject(getAllRequest.error);
      transaction.onerror = () => reject(transaction.error);
    });
  } catch (error) {
    console.error('Error saving to IndexedDB:', error);
    throw error;
  }
};

/**
 * Checks if IndexedDB is available
 */
export const isIndexedDBAvailable = (): boolean => {
  return typeof indexedDB !== 'undefined';
};

