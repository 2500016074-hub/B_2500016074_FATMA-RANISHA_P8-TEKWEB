import { useState } from 'react';
import TodoForm from './TodoForm.jsx';
import TodoList from './TodoList.jsx';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  };

  const handleToggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const filterTabs = [
    { key: 'all', label: 'Semua' },
    { key: 'active', label: 'Aktif' },
    { key: 'completed', label: 'Selesai' },
  ];

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', padding: '3rem 1.25rem 4rem' }}>
      <main
        className="popup-container"
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: '28px',
          border: '1px solid #d5dfd0',
          boxShadow:
            '0 28px 55px -15px rgba(52, 78, 65, 0.18), 0 10px 25px -8px rgba(88, 129, 87, 0.12)',
          overflow: 'hidden',
        }}
      >
        {/* Header Gradasi Ceremonial Matcha */}
        <header
          style={{
            background: 'linear-gradient(135deg, #2d4739 0%, #3a5a40 50%, #588157 100%)',
            padding: '2.1rem 2.25rem',
            color: '#ffffff',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-45px',
              right: '-45px',
              width: '190px',
              height: '190px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(218, 215, 205, 0.28) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <span
            style={{
              display: 'inline-block',
              fontSize: '0.72rem',
              fontWeight: '700',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#f0f4ed',
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              border: '1px solid rgba(255, 255, 255, 0.28)',
              padding: '0.32rem 0.9rem',
              borderRadius: '999px',
              marginBottom: '0.75rem',
            }}
          >
            Teknologi Web • Tugas Praktikum
          </span>
          <h1 style={{ fontSize: '1.95rem', fontWeight: '800', letterSpacing: '-0.025em', color: '#ffffff' }}>
            To-Do List
          </h1>
          <p style={{ fontSize: '0.92rem', color: '#dad7cd', marginTop: '0.2rem' }}>
            Kelola daftar tugas harian Anda secara terstruktur.
          </p>
        </header>

        {/* Body Utama */}
        <div style={{ padding: '2rem 2.25rem 2.25rem' }}>
          <TodoForm onAddTodo={handleAddTodo} />

          {/* Bar Statistik & Filter */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              paddingBottom: '1.1rem',
              marginBottom: '1.1rem',
              borderBottom: '1px solid #e6ece2',
            }}
          >
            <div style={{ display: 'flex', gap: '0.55rem', fontSize: '0.83rem', fontWeight: '600' }}>
              <span
                style={{
                  backgroundColor: '#eef3ea',
                  color: '#344e41',
                  border: '1px solid #d5dfd0',
                  padding: '0.34rem 0.85rem',
                  borderRadius: '10px',
                }}
              >
                Total Tugas: <strong>{totalTodos}</strong>
              </span>
              <span
                style={{
                  backgroundColor: '#e4ede0',
                  color: '#2d4739',
                  border: '1px solid #c7d6c0',
                  padding: '0.34rem 0.85rem',
                  borderRadius: '10px',
                }}
              >
                Tugas Selesai: <strong>{completedTodos}</strong>
              </span>
            </div>

            {/* Tab Filter */}
            <div
              style={{
                display: 'inline-flex',
                backgroundColor: '#f0f4ed',
                padding: '0.28rem',
                borderRadius: '12px',
                border: '1px solid #d5dfd0',
              }}
            >
              {filterTabs.map((tab) => {
                const isActive = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    style={{
                      padding: '0.34rem 0.85rem',
                      fontSize: '0.8rem',
                      fontWeight: '700',
                      fontFamily: 'inherit',
                      borderRadius: '9px',
                      border: 'none',
                      cursor: 'pointer',
                      background: isActive
                        ? 'linear-gradient(135deg, #3a5a40 0%, #588157 100%)'
                        : 'transparent',
                      color: isActive ? '#ffffff' : '#3a5a40',
                      boxShadow: isActive ? '0 4px 12px -2px rgba(58, 90, 64, 0.35)' : 'none',
                      transform: isActive ? 'scale(1.03)' : 'scale(1)',
                      transition: 'all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <TodoList
            todos={filteredTodos}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
            currentFilter={filter}
          />
        </div>
      </main>
    </div>
  );
}

export default App;