import React from 'react';

const statusColor = { pending: '#fbbf24', in_progress: '#7c6af7', completed: '#34d399' };
const priorityColor = { low: '#34d399', medium: '#fbbf24', high: '#f87171' };

const card = {
  background: 'var(--bg2)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius)',
  padding: '18px',
  transition: 'border-color 0.2s, transform 0.15s',
};

export default function TaskCard({ task, onEdit, onDelete, isAdmin }) {
  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div style={card}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none'; }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '15px', marginBottom: '6px' }}>
            {task.title}
          </div>
          {task.description && (
            <div style={{ color: 'var(--text2)', fontSize: '13px', marginBottom: '10px', lineHeight: 1.5 }}>
              {task.description}
            </div>
          )}
          {isAdmin && task.owner_username && (
            <div style={{ fontSize: '12px', color: 'var(--text3)', marginBottom: '8px' }}>
              👤 {task.owner_username}
            </div>
          )}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <Badge color={statusColor[task.status]} label={task.status.replace('_', ' ')} />
            <Badge color={priorityColor[task.priority]} label={task.priority} />
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text3)', marginTop: '10px' }}>
            {fmt(task.created_at)}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
          <IconBtn onClick={() => onEdit(task)} title="Edit" color="var(--accent)">✏️</IconBtn>
          <IconBtn onClick={() => onDelete(task.id)} title="Delete" color="var(--red)">🗑️</IconBtn>
        </div>
      </div>
    </div>
  );
}

function Badge({ color, label }) {
  return (
    <span style={{
      background: color + '18', color, border: `1px solid ${color}40`,
      borderRadius: '20px', padding: '2px 10px', fontSize: '11px', fontWeight: 600,
      textTransform: 'capitalize',
    }}>{label}</span>
  );
}

function IconBtn({ onClick, title, color, children }) {
  return (
    <button onClick={onClick} title={title} style={{
      background: 'var(--bg3)', border: '1px solid var(--border)',
      borderRadius: '8px', padding: '6px 8px', fontSize: '14px',
      transition: 'border-color 0.2s',
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = color}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
      {children}
    </button>
  );
}