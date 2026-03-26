import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg)',
    padding: '24px',
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    background: 'var(--bg2)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: '40px',
    boxShadow: 'var(--shadow)',
  },
  logo: {
    fontFamily: 'var(--font-display)',
    fontSize: '28px',
    fontWeight: 800,
    color: 'var(--accent2)',
    marginBottom: '6px',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    color: 'var(--text2)',
    fontSize: '13px',
    marginBottom: '32px',
  },
  tabs: {
    display: 'flex',
    gap: '4px',
    background: 'var(--bg3)',
    borderRadius: 'var(--radius)',
    padding: '4px',
    marginBottom: '28px',
  },
  tab: (active) => ({
    flex: 1,
    padding: '9px',
    borderRadius: '7px',
    fontSize: '14px',
    fontWeight: 600,
    background: active ? 'var(--accent)' : 'transparent',
    color: active ? '#fff' : 'var(--text2)',
    transition: 'all 0.2s',
  }),
  field: { marginBottom: '16px' },
  label: {
    display: 'block',
    fontSize: '12px',
    fontWeight: 600,
    color: 'var(--text2)',
    marginBottom: '6px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  submitBtn: {
    width: '100%',
    padding: '12px',
    background: 'var(--accent)',
    color: '#fff',
    borderRadius: 'var(--radius)',
    fontWeight: 700,
    fontSize: '15px',
    marginTop: '8px',
    letterSpacing: '0.2px',
  },
  error: {
    background: 'rgba(248,113,113,0.1)',
    border: '1px solid rgba(248,113,113,0.3)',
    borderRadius: 'var(--radius)',
    color: 'var(--red)',
    padding: '10px 14px',
    fontSize: '13px',
    marginBottom: '16px',
  },
  success: {
    background: 'rgba(52,211,153,0.1)',
    border: '1px solid rgba(52,211,153,0.3)',
    borderRadius: 'var(--radius)',
    color: 'var(--green)',
    padding: '10px 14px',
    fontSize: '13px',
    marginBottom: '16px',
  },
};

export default function AuthPage() {
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'user' });
  const [message, setMessage] = useState(null);
  const { login, register, loading } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);
    let result;
    if (tab === 'login') {
      result = await login(form.email, form.password);
    } else {
      result = await register(form.username, form.email, form.password, form.role);
    }
    if (!result.success) {
      setMessage({ type: 'error', text: result.message });
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>⚡ TaskFlow</div>
        <div style={styles.subtitle}>Scalable task management with role-based access</div>

        <div style={styles.tabs}>
          <button style={styles.tab(tab === 'login')} onClick={() => { setTab('login'); setMessage(null); }}>
            Login
          </button>
          <button style={styles.tab(tab === 'register')} onClick={() => { setTab('register'); setMessage(null); }}>
            Register
          </button>
        </div>

        {message && (
          <div style={message.type === 'error' ? styles.error : styles.success}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {tab === 'register' && (
            <div style={styles.field}>
              <label style={styles.label}>Username</label>
              <input name="username" value={form.username} onChange={handleChange} placeholder="johndoe" required />
            </div>
          )}

          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com" required />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="••••••••" required />
          </div>

          {tab === 'register' && (
            <div style={styles.field}>
              <label style={styles.label}>Role</label>
              <select name="role" value={form.role} onChange={handleChange}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? 'Please wait…' : tab === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}