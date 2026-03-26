import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getTasks, createTask, updateTask, deleteTask } from '../services/api';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import Toast from '../components/Toast';

const s = {
  page: { minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' },
  nav: {
    background: 'var(--bg2)', borderBottom: '1px solid var(--border)',
    padding: '0 32px', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', height: '60px', position: 'sticky', top: 0, zIndex: 100,
  },
  navLogo: { fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '20px', color: 'var(--accent2)' },
  navRight: { display: 'flex', alignItems: 'center', gap: '16px' },
  badge: (isAdmin) => ({
    background: isAdmin ? 'rgba(251,191,36,0.12)' : 'var(--accent-dim)',
    color: isAdmin ? '#fbbf24' : 'var(--accent2)',
    border: `1px solid ${isAdmin ? 'rgba(251,191,36,0.3)' : 'rgba(124,106,247,0.3)'}`,
    borderRadius: '20px', padding: '2px 10px', fontSize: '12px', fontWeight: 600,
  }),
  logoutBtn: {
    background: 'var(--bg3)', border: '1px solid var(--border)', color: 'var(--text2)',
    borderRadius: 'var(--radius)', padding: '7px 14px', fontSize: '13px', fontWeight: 600,
  },
  main: { flex: 1, padding: '32px', maxWidth: '1100px', width: '100%', margin: '0 auto' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' },
  heading: { fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 800 },
  newBtn: {
    background: 'var(--accent)', color: '#fff',
    borderRadius: 'var(--radius)', padding: '10px 20px', fontWeight: 700, fontSize: '14px',
  },
  filters: { display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' },
  filterSelect: { width: 'auto', fontSize: '13px', padding: '8px 12px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '14px' },
  empty: {
    gridColumn: '1/-1', textAlign: 'center', padding: '60px 20px',
    color: 'var(--text3)', fontFamily: 'var(--font-display)', fontSize: '18px',
  },
  statsRow: { display: 'flex', gap: '12px', marginBottom: '28px', flexWrap: 'wrap' },
  stat: (color) => ({
    background: 'var(--bg2)', border: `1px solid ${color}30`,
    borderRadius: 'var(--radius)', padding: '14px 20px', flex: '1', minWidth: '100px',
  }),
  statNum: (color) => ({ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 800, color }),
  statLabel: { fontSize: '11px', color: 'var(--text3)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' },
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modal, setModal] = useState(null); // null | { task? }
  const [toast, setToast] = useState(null);
  const [filters, setFilters] = useState({ status: '', priority: '' });

  const showToast = (message, type = 'success') => setToast({ message, type });

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      const { data } = await getTasks(params);
      setTasks(data.data.tasks);
    } catch (e) {
      showToast('Failed to load tasks', 'error');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleSave = async (form) => {
    setSaving(true);
    try {
      if (modal?.task) {
        await updateTask(modal.task.id, form);
        showToast('Task updated!');
      } else {
        await createTask(form);
        showToast('Task created!');
      }
      setModal(null);
      fetchTasks();
    } catch (e) {
      showToast(e.response?.data?.message || 'Failed to save task', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await deleteTask(id);
      showToast('Task deleted');
      fetchTasks();
    } catch {
      showToast('Failed to delete task', 'error');
    }
  };

  const counts = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };

  return (
    <div style={s.page}>
      {/* Navbar */}
      <nav style={s.nav}>
        <div style={s.navLogo}>⚡ TaskFlow</div>
        <div style={s.navRight}>
          <span style={{ color: 'var(--text2)', fontSize: '14px' }}>{user?.username}</span>
          <span style={s.badge(user?.role === 'admin')}>{user?.role}</span>
          {user?.role === 'admin' && (
            <a href="/admin" style={{ ...s.logoutBtn, background: 'rgba(251,191,36,0.1)', color: '#fbbf24', border: '1px solid rgba(251,191,36,0.3)', borderRadius: 'var(--radius)', padding: '7px 14px', fontSize: '13px', fontWeight: 600 }}>Admin Panel</a>
          )}
          <button style={s.logoutBtn} onClick={logout}>Sign Out</button>
        </div>
      </nav>

      {/* Main */}
      <main style={s.main}>
        <div style={s.statsRow}>
          <div style={s.stat('var(--text3)')}>
            <div style={s.statNum('var(--text)')}>{counts.total}</div>
            <div style={s.statLabel}>Total</div>
          </div>
          <div style={s.stat('#fbbf24')}>
            <div style={s.statNum('#fbbf24')}>{counts.pending}</div>
            <div style={s.statLabel}>Pending</div>
          </div>
          <div style={s.stat('var(--accent)')}>
            <div style={s.statNum('var(--accent2)')}>{counts.in_progress}</div>
            <div style={s.statLabel}>In Progress</div>
          </div>
          <div style={s.stat('var(--green)')}>
            <div style={s.statNum('var(--green)')}>{counts.completed}</div>
            <div style={s.statLabel}>Completed</div>
          </div>
        </div>

        <div style={s.header}>
          <div style={s.heading}>My Tasks</div>
          <button style={s.newBtn} onClick={() => setModal({})}>+ New Task</button>
        </div>

        <div style={s.filters}>
          <select style={s.filterSelect} value={filters.status}
            onChange={e => setFilters({ ...filters, status: e.target.value })}>
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <select style={s.filterSelect} value={filters.priority}
            onChange={e => setFilters({ ...filters, priority: e.target.value })}>
            <option value="">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div style={s.grid}>
          {loading
            ? <div style={s.empty}>Loading tasks…</div>
            : tasks.length === 0
              ? <div style={s.empty}>No tasks yet. Create your first one! 🚀</div>
              : tasks.map(t => (
                <TaskCard key={t.id} task={t} isAdmin={user?.role === 'admin'}
                  onEdit={(task) => setModal({ task })}
                  onDelete={handleDelete} />
              ))
          }
        </div>
      </main>

      {modal !== null && (
        <TaskModal
          task={modal.task}
          onClose={() => setModal(null)}
          onSave={handleSave}
          loading={saving}
        />
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}