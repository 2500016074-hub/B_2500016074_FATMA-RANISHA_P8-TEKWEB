import { useState } from 'react';

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) {
      setError('Nama tugas tidak boleh kosong.');
      return;
    }

    onAddTodo(text.trim());
    setText('');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', gap: '0.65rem' }}>
        <input
          type="text"
          className="todo-input"
          placeholder="Tulis tugas baru Anda..."
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError('');
          }}
          style={{
            flex: 1,
            padding: '0.82rem 1.05rem',
            fontSize: '0.94rem',
            fontFamily: 'inherit',
            borderRadius: '14px',
            border: error ? '1.5px solid #dc2626' : '1.5px solid #cad4c5',
            backgroundColor: '#f5f8f3',
            color: '#1c2820',
            outline: 'none',
            transition: 'all 0.25s ease',
          }}
        />
        <button
          type="submit"
          className="btn-primary"
          style={{
            padding: '0.82rem 1.5rem',
            fontSize: '0.92rem',
            fontWeight: '700',
            fontFamily: 'inherit',
            background: 'linear-gradient(135deg, #3a5a40 0%, #588157 100%)',
            color: '#ffffff',
            border: 'none',
            borderRadius: '14px',
            cursor: 'pointer',
            boxShadow: '0 8px 18px -4px rgba(58, 90, 64, 0.35)',
            whiteSpace: 'nowrap',
          }}
        >
          Tambah
        </button>
      </div>

      {error && (
        <p style={{ color: '#dc2626', fontSize: '0.82rem', fontWeight: '600', marginTop: '0.45rem', paddingLeft: '0.2rem' }}>
          {error}
        </p>
      )}
    </form>
  );
}

export default TodoForm;