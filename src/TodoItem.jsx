import { useState } from 'react';

function TodoItem({ todo, onToggle, onDelete }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <li
      className="todo-item-pop"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.85rem',
        padding: '0.95rem 1.15rem',
        borderRadius: '16px',
        backgroundColor: todo.completed ? '#eef2eb' : '#ffffff',
        border: isHovered ? '1.5px solid #84a98c' : '1.5px solid #dde5d8',
        boxShadow: todo.completed
          ? 'none'
          : isHovered
          ? '0 14px 28px -8px rgba(58, 90, 64, 0.18), 0 4px 10px -4px rgba(88, 129, 87, 0.12)'
          : '0 4px 12px -2px rgba(58, 90, 64, 0.07)',
        transform: isHovered && !todo.completed ? 'translateY(-3px) scale(1.01)' : 'translateY(0) scale(1)',
        transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
      <label
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.85rem',
          flex: 1,
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          style={{
            width: '19px',
            height: '19px',
            accentColor: '#3a5a40',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontSize: '0.95rem',
            fontWeight: todo.completed ? '400' : '600',
            color: todo.completed ? '#7d8a7e' : '#1c2820',
            textDecoration: todo.completed ? 'line-through' : 'none',
            transition: 'color 0.2s ease',
            wordBreak: 'break-word',
          }}
        >
          {todo.text}
        </span>
      </label>

      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        title="Hapus tugas"
        style={{
          padding: '0.42rem 0.85rem',
          fontSize: '0.8rem',
          fontWeight: '600',
          fontFamily: 'inherit',
          color: '#b91c1c',
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '10px',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          flexShrink: 0,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#fee2e2';
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#fef2f2';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        Hapus
      </button>
    </li>
  );
}

export default TodoItem;