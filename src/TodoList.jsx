import TodoItem from './TodoItem.jsx';

function TodoList({ todos, onToggle, onDelete, currentFilter }) {
  if (todos.length === 0) {
    const emptyMessage =
      currentFilter === 'active'
        ? 'Tidak ada tugas aktif saat ini'
        : currentFilter === 'completed'
        ? 'Belum ada tugas yang selesai'
        : 'Belum ada tugas';

    return (
      <div
        className="todo-item-pop"
        style={{
          textAlign: 'center',
          padding: '2.75rem 1rem',
          borderRadius: '18px',
          background: 'linear-gradient(135deg, #f3f6f0 0%, #e9efe4 100%)',
          border: '1.5px dashed #a3b18a',
        }}
      >
        <p style={{ fontSize: '0.98rem', fontWeight: '700', color: '#344e41', marginBottom: '0.25rem' }}>
          {emptyMessage}
        </p>
        <p style={{ fontSize: '0.84rem', color: '#588157' }}>
          {currentFilter === 'all'
            ? 'Tambahkan tugas pertama Anda melalui form di atas.'
            : 'Coba ubah tab filter untuk melihat daftar tugas lainnya.'}
        </p>
      </div>
    );
  }

  return (
    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;