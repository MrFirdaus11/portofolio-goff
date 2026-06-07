'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.success) {
        router.replace('/admin');
      } else {
        setError('Password salah. Silakan coba lagi.');
        setPassword('');
      }
    } catch {
      setError('Terjadi kesalahan. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #080F1E; font-family: 'Inter', system-ui, sans-serif; }

        .login-bg {
          min-height: 100vh;
          background: #080F1E;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          position: relative;
          overflow: hidden;
        }

        .login-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(94,234,212,0.06) 0%, transparent 70%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .login-card {
          background: #0D1829;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 40px 36px;
          width: 100%;
          max-width: 400px;
          position: relative;
          z-index: 1;
          box-shadow: 0 24px 64px rgba(0,0,0,0.4);
        }

        .login-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .login-icon-wrap {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, rgba(94,234,212,0.2), rgba(59,130,246,0.2));
          border: 1px solid rgba(94,234,212,0.25);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          margin: 0 auto 20px;
        }

        .login-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #F1F5F9;
          letter-spacing: -0.02em;
          margin-bottom: 6px;
        }

        .login-subtitle {
          font-size: 0.875rem;
          color: #475569;
        }

        .login-form { display: flex; flex-direction: column; gap: 16px; }

        .login-field { display: flex; flex-direction: column; gap: 8px; }

        .login-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: #64748B;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .login-input {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          padding: 13px 16px;
          color: #E2E8F0;
          font-size: 0.9375rem;
          font-family: inherit;
          outline: none;
          width: 100%;
          transition: all 0.15s;
          letter-spacing: 0.05em;
        }

        .login-input::placeholder { color: #334155; letter-spacing: 0; }
        .login-input:hover { border-color: rgba(255,255,255,0.16); }
        .login-input:focus { border-color: #5EEAD4; background: rgba(94,234,212,0.04); box-shadow: 0 0 0 3px rgba(94,234,212,0.1); }
        .login-input.error-state { border-color: rgba(248,113,113,0.5); }

        .login-error {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(248,113,113,0.08);
          border: 1px solid rgba(248,113,113,0.2);
          border-radius: 8px;
          padding: 10px 14px;
          color: #F87171;
          font-size: 0.8125rem;
          font-weight: 500;
        }

        .login-btn {
          background: #5EEAD4;
          color: #0A1628;
          border: none;
          border-radius: 10px;
          padding: 14px;
          font-size: 0.9375rem;
          font-weight: 700;
          font-family: inherit;
          cursor: pointer;
          width: 100%;
          transition: all 0.2s;
          letter-spacing: -0.01em;
          margin-top: 4px;
        }

        .login-btn:hover:not(:disabled) {
          background: #7AF0DC;
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(94,234,212,0.3);
        }

        .login-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .login-footer {
          margin-top: 24px;
          text-align: center;
          font-size: 0.8125rem;
          color: #334155;
        }

        .login-footer a { color: #5EEAD4; text-decoration: none; }
        .login-footer a:hover { text-decoration: underline; }

        .login-spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid rgba(10,22,40,0.4);
          border-top-color: #0A1628;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          vertical-align: middle;
          margin-right: 6px;
        }

        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div className="login-bg">
        <div className="login-glow" />
        <div className="login-card">
          <div className="login-header">
            <div className="login-icon-wrap">⚡</div>
            <h1 className="login-title">Admin Panel</h1>
            <p className="login-subtitle">Kelola konten portfolio kamu</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-field">
              <label className="login-label" htmlFor="admin-password">Password</label>
              <input
                id="admin-password"
                type="password"
                className={`login-input${error ? ' error-state' : ''}`}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="••••••••"
                required
                autoFocus
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="login-error">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                {error}
              </div>
            )}

            <button id="admin-login-btn" type="submit" className="login-btn" disabled={loading}>
              {loading && <span className="login-spinner" />}
              {loading ? 'Memverifikasi...' : 'Masuk ke Admin'}
            </button>
          </form>

          <div className="login-footer">
            <a href="/" target="_blank" rel="noopener noreferrer">← Kembali ke Portfolio</a>
          </div>
        </div>
      </div>
    </>
  );
}
