import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAdminStats, getAdminUsers, deleteAdminUser } from '../services/api';
import Toast from '../components/Toast';

const s = {
  page: { minHeight: '100vh', background: 'var(--bg)' },
  nav: {
    background: 'var(--bg2)', borderBottom: '1px solid var(--border)',
    padding: '0 32px', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', height: '60px', position: 'sticky', top: 0, zIndex: 100,
  },
  navLogo: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '20px', color: '#fbbf24' },
  main: { padding: '32px', maxWidth: '1100px', margin: '0 auto' },
  heading: { fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 800, marginBottom: '24px' },
  statsRow: { display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' },
  stat: (color) => ({
    background: 'var(--bg2)', border: `1px solid ${color}30`,
    borderRadius: 'var(--radius)', padding: '16px 24px', flex: '1', minWidth: '120px',
  }),
  statNum: (color) => ({ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800, color }),
  statLabel: { fontSize: '11px', color: 'var(--text3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' },
  section: { marginBottom: '32px' },
  sectionTitle: { fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '14px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    textAlign: 'left', padding: '10px 14px', fontSize: '11px', fontWeight: 700,
    color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.5px',
    background: 'var(--bg3)', borderBottom: '1px solid var(--border)',
  },
  td: { padding: '12px 14px', fontSize: '14px', borderBottom: '1px solid var(--border)', color: 'var(--text)' },
  deleteBtn: {
    background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)',
    color: 'var(--red)', borderRadius: '6px', padding: '4px 10px', fontSize: '12px', fontWeight: 600,
  },
  roleBadge: (role) => ({
    background: role === 'admin' ? 'rgba(251,191,36,0.12)' : 'var(--accent-dim)',
    color: role === 'admin' ? '#fbbf24' : 'var(--accent2)',
    borderRadius: '20px', padding: '2px 10px', fontSize: '12px', fontWeight: 600,
  }),
  backBtn: {
    background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text2)',
    borderRadius: 'var(--radius)', padding: '7px 14px', fontSize: '13px', fontWeight: 600,
  },
};

export default function AdminPanel() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => setToast({ message, type });

  useEffect(() => {
    getAdminStats().then(r => setStats(r.data.data.stats)).catch(() => {});
    getAdminUsers().then(r => setUsers(r.data.data.users)).catch(() => {});
  }, []);

  const handleDelete = async (id, username) => {
    if (!window.confirm(`Delete user "${username}"? This also deletes all their tasks.`)) return;
    try {
      await deleteAdminUser(id);
      setUsers(users.filter(u => u.id !== id));
      showToast(`User "${username}" deleted`);
    } catch (e) {
      showToast(e.response?.data?.message || 'Failed to delete user', 'error');
    }
  };

  return (
    <div style={s.page}>
      <nav style={s.nav}>
        <div style={s.navLogo}>🛡️ Admin Panel</div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <span style={{ color: 'var(--text2)', fontSize: '14px' }}>{user?.username}</span>
          <a href="/" style={s.backBtn}>← Dashboard</a>
          <button style={s.backBtn} onClick={logout}>Sign Out</button>
        </div>
      </nav>

      <main style={s.main}>
        <div style={s.heading}>Platform Overview</div>

        {stats && (
          <div style={s.statsRow}>
            <div style={s.stat('var(--accent)')}>
              <div style={s.statNum('var(--accent2)')}>{stats.total_users}</div>
              <div style={s.statLabel}>Total Users</div>
            </div>
            <div style={s.stat('var(--text3)')}>
              <div style={s.statNum('var(--text)')}>{stats.total_tasks}</div>
              <div style={s.statLabel}>Total Tasks</div>
            </div>
            <div style={s.stat('#fbbf24')}>
              <div style={s.statNum('#fbbf24')}>{stats.tasks_by_status.pending}</div>
              <div style={s.statLabel}>Pending</div>
            </div>
            <div style={s.stat('var(--accent)')}>
              <div style={s.statNum('var(--accent2)')}>{stats.tasks_by_status.in_progress}</div>
              <div style={s.statLabel}>In Progress</div>
            </div>
            <div style={s.stat('var(--green)')}>
              <div style={s.statNum('var(--green)')}>{stats.tasks_by_status.completed}</div>
              <div style={s.statLabel}>Completed</div>
            </div>
          </div>
        )}

        <div style={s.section}>
          <div style={s.sectionTitle}>All Users</div>
          <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th}>ID</th>
                  <th style={s.th}>Username</th>
                  <th style={s.th}>Email</th>
                  <th style={s.th}>Role</th>
                  <th style={s.th}>Joined</th>
                  <th style={s.th}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td style={{ ...s.td, color: 'var(--text3)' }}>#{u.id}</td>
                    <td style={s.td}>{u.username}</td>
                    <td style={{ ...s.td, color: 'var(--text2)' }}>{u.email}</td>
                    <td style={s.td}><span style={s.roleBadge(u.role)}>{u.role}</span></td>
                    <td style={{ ...s.td, color: 'var(--text3)', fontSize: '13px' }}>
                      {new Date(u.created_at).toLocaleDateString('en-IN')}
                    </td>
                    <td style={s.td}>
                      {u.id !== user?.id ? (
                        <button style={s.deleteBtn} onClick={() => handleDelete(u.id, u.username)}>
                          Delete
                        </button>
                      ) : (
                        <span style={{ fontSize: '12px', color: 'var(--text3)' }}>You</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}