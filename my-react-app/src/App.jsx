import { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import EmptyState from './components/EmptyState';
import { fetchTasks, createTask, updateTask, deleteTask } from './api/tasks';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ status: '', priority: '' });
  const [editingTask, setEditingTask] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await fetchTasks(filters);
      setTasks(data);
      setError('');
    } catch (err) {
      setError('Failed to connect to server. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [filters]);

  const handleCreate = async (taskData) => {
    try {
      await createTask(taskData);
      showToast('Task created successfully!');
      setShowForm(false);
      loadTasks();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleUpdate = async (id, updates) => {
    if (updates === null) {
      // Enter edit mode
      const task = tasks.find((t) => t._id === id);
      setEditingTask(task);
      setShowForm(true);
      return;
    }
    try {
      await updateTask(id, updates);
      showToast('Task updated!');
      setEditingTask(null);
      setShowForm(false);
      loadTasks();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleEditSubmit = async (taskData) => {
    await handleUpdate(editingTask._id, taskData);
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      showToast('Task deleted');
      loadTasks();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  return (
    <div className="app">
      <div className="bg-gradient"></div>
      <div className="bg-grid"></div>

      <Header taskCount={tasks.length} completedCount={completedCount} />

      <main className="main-content">
        <div className="toolbar">
          <FilterBar filters={filters} onFilterChange={setFilters} />
          <button
            className="btn-add"
            onClick={() => {
              setEditingTask(null);
              setShowForm(!showForm);
            }}
          >
            {showForm ? '✕ Close' : '+ New Task'}
          </button>
        </div>

        {showForm && (
          <div className="form-container">
            <TaskForm
              onSubmit={editingTask ? handleEditSubmit : handleCreate}
              initialData={editingTask}
              onCancel={() => {
                setEditingTask(null);
                setShowForm(false);
              }}
            />
          </div>
        )}

        {error && (
          <div className="error-banner">
            <span>⚠️</span>
            <p>{error}</p>
          </div>
        )}

        {loading ? (
          <div className="loading-state">
            <div className="loader"></div>
            <p>Loading tasks...</p>
          </div>
        ) : tasks.length === 0 ? (
          <EmptyState hasFilters={!!(filters.status || filters.priority)} />
        ) : (
          <TaskList tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
        )}
      </main>

      <footer className="app-footer">
        <p>Taskflow — Built with React + Express + MongoDB</p>
      </footer>

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.type === 'success' ? '✓' : '✕'} {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;
