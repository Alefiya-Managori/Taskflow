import React, { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  const colors = {
    success: { bg: 'rgba(52,211,153,0.12)', border: 'rgba(52,211,153,0.3)', text: '#34d399' },
    error: { bg: 'rgba(248,113,113,0.12)', border: 'rgba(248,113,113,0.3)', text: '#f87171' },
    info: { bg: 'rgba(124,106,247,0.12)', border: 'rgba(124,106,247,0.3)', text: '#a78bfa' },
  };
  const c = colors[type] || colors.info;

  return (
    <div style={{
      position: 'fixed', bottom: '24px', right: '24px',
      background: c.bg, border: `1px solid ${c.border}`, color: c.text,
      borderRadius: 'var(--radius)', padding: '12px 18px',
      fontSize: '14px', fontWeight: 500, zIndex: 9999,
      boxShadow: 'var(--shadow)',
      animation: 'slideUp 0.3s ease',
      maxWidth: '320px',
    }}>
      {message}
    </div>
  );
}