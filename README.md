# TODO Application

A production-quality TODO application built with React, TypeScript, and CSS Modules. Features a clean, modern UI with full keyboard support, accessibility best practices, and persistent local storage.

## 🚀 Features

- ✅ **Add, edit, and delete todos** - Full CRUD operations
- ✅ **Toggle completion state** - Mark todos as complete/incomplete
- ✅ **Filter by status** - View All, Active, or Completed todos
- ✅ **Persistent storage** - Todos are saved to localStorage automatically
- ✅ **Keyboard support** - Enter to add/edit, Esc to cancel edit
- ✅ **Accessibility** - ARIA labels, keyboard navigation, focus management
- ✅ **Responsive design** - Works on desktop and mobile devices
- ✅ **Type-safe** - Full TypeScript coverage

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory. Preview it with:

```bash
npm run preview
```

## 🏗️ Architecture

### Project Structure

```
src/
├── components/          # Reusable React components
│   ├── TodoForm/       # Form for adding new todos
│   ├── TodoItem/       # Individual todo item with edit capability
│   ├── TodoList/       # List container for todos
│   └── FilterButtons/  # Filter controls (All/Active/Completed)
├── hooks/              # Custom React hooks
│   └── useLocalStorage.ts  # Hook for localStorage persistence
├── types/              # TypeScript type definitions
│   └── todo.ts         # Todo-related types and interfaces
├── utils/              # Utility functions
│   ├── localStorage.ts # localStorage helper functions
│   └── todoHelpers.ts  # Todo creation and filtering utilities
├── App.tsx             # Main application component
├── App.module.css      # App component styles
├── main.tsx            # Application entry point
└── index.css           # Global styles and CSS variables
```

### Key Design Decisions

#### 1. **Component Architecture**
- **Separation of Concerns**: Each component has a single responsibility
- **Reusability**: Components are designed to be reusable and composable
- **Props Interface**: Strong typing ensures type safety across components

#### 2. **State Management**
- **Local State**: Uses React's `useState` for component-level state
- **Custom Hook**: `useLocalStorage` hook abstracts persistence logic
- **Memoization**: `useMemo` optimizes filtered todo lists and counts

#### 3. **Data Persistence**
- **localStorage**: Todos are automatically saved and restored
- **Error Handling**: Graceful fallback if localStorage is unavailable
- **Synchronization**: State changes automatically sync to localStorage

#### 4. **Type Safety**
- **TypeScript**: Full type coverage with strict mode enabled
- **Interfaces**: Well-defined types for todos, filters, and props
- **Type Guards**: Helper functions ensure type safety

#### 5. **Accessibility**
- **ARIA Labels**: All interactive elements have descriptive labels
- **Keyboard Navigation**: Full keyboard support (Enter, Esc, Tab)
- **Focus Management**: Proper focus handling during edit operations
- **Semantic HTML**: Uses appropriate HTML elements (form, button, list)

#### 6. **Styling**
- **CSS Modules**: Scoped styles prevent conflicts
- **CSS Variables**: Themeable design with CSS custom properties
- **Responsive**: Mobile-first approach with media queries
- **Dark Mode Ready**: CSS variables support dark mode (via media query)

### Data Flow

1. **User Input** → `TodoForm` → `App.handleAddTodo()` → `setTodos()` → `useLocalStorage` → localStorage
2. **Filter Change** → `FilterButtons` → `App.setFilter()` → `useMemo` → Filtered todos displayed
3. **Todo Edit** → `TodoItem` → `App.handleEditTodo()` → `setTodos()` → localStorage
4. **Todo Toggle** → `TodoItem` → `App.handleToggleTodo()` → `setTodos()` → localStorage
5. **Todo Delete** → `TodoItem` → `App.handleDeleteTodo()` → `setTodos()` → localStorage

### Keyboard Shortcuts

- **Enter** (in input field): Add new todo or save edited todo
- **Esc** (in edit mode): Cancel edit and restore original text
- **Double-click** (on todo text): Enter edit mode
- **Tab**: Navigate between interactive elements

## 🛠️ Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS Modules** - Scoped styling
- **localStorage API** - Data persistence

## 📝 Code Quality

- **TypeScript Strict Mode**: Enabled for maximum type safety
- **ESLint**: Configured for React and TypeScript best practices
- **Comments**: Clear, descriptive comments throughout the codebase
- **Consistent Formatting**: Follows React and TypeScript conventions

## 🎨 Customization

The app uses CSS variables for theming. You can customize colors by modifying the variables in `src/index.css`:

```css
:root {
  --primary-color: #3b82f6;
  --text-primary: #1f2937;
  /* ... more variables */
}
```

## 📄 License

This project is open source and available for use.


