import React, { useState, useEffect } from 'react';

const overlay = {
  position: 'fixed', inset: 0,
  background: 'rgba(0,0,0,0.7)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  zIndex: 1000, padding: '16px',
};
const modal = {
  background: 'var(--bg2)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
  padding: '32px',
  width: '100%', maxWidth: '480px',
  boxShadow: 'var(--shadow)',
};
const title = {
  fontFamily: 'var(--font-display)',
  fontSize: '20px', fontWeight: 700,
  marginBottom: '24px',
};
const field = { marginBottom: '16px' };
const label = {
  display: 'block', fontSize: '12px', fontWeight: 600,
  color: 'var(--text2)', marginBottom: '6px',
  textTransform: 'uppercase', letterSpacing: '0.5px',
};
const actions = { display: 'flex', gap: '10px', marginTop: '8px' };
const btnPrimary = {
  flex: 1, padding: '11px',
  background: 'var(--accent)', color: '#fff',
  borderRadius: 'var(--radius)', fontWeight: 700, fontSize: '14px',
};
const btnSecondary = {
  flex: 1, padding: '11px',
  background: 'var(--bg3)', color: 'var(--text2)',
  borderRadius: 'var(--radius)', fontWeight: 600, fontSize: '14px',
  border: '1px solid var(--border)',
};

export default function TaskModal({ task, onClose, onSave, loading }) {
  const [form, setForm] = useState({
    title: '', description: '', status: 'pending', priority: 'medium',
  });

  useEffect(() => {
    if (task) setForm({ title: task.title, description: task.description || '', status: task.status, priority: task.priority });
  }, [task]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div style={overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={modal}>
        <div style={title}>{task ? '✏️ Edit Task' : '➕ New Task'}</div>
        <form onSubmit={handleSubmit}>
          <div style={field}>
            <label style={label}>Title *</label>
            <input name="title" value={form.title} onChange={handleChange} placeholder="Task title" required />
          </div>
          <div style={field}>
            <label style={label}>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange}
              placeholder="Optional description…" rows={3}
              style={{ resize: 'vertical' }} />
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ ...field, flex: 1 }}>
              <label style={label}>Status</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div style={{ ...field, flex: 1 }}>
              <label style={label}>Priority</label>
              <select name="priority" value={form.priority} onChange={handleChange}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div style={actions}>
            <button type="button" style={btnSecondary} onClick={onClose}>Cancel</button>
            <button type="submit" style={btnPrimary} disabled={loading}>
              {loading ? 'Saving…' : task ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}