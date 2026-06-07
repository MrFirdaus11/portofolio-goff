'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { PortfolioData, Experience, Project, Social } from '@/lib/portfolio';
import './admin.css';

/* ============================
   ICONS (inline SVG components)
   ============================ */
const Icon = {
  User: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
  Briefcase: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>,
  Rocket: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10"/><path d="M12 8v4l3 3"/><path d="M16 2s2 2 2 5-2 5-2 5"/><path d="M2.5 8.5s2-1 4.5-1 4.5 1 4.5 1"/></svg>,
  Link: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
  Eye: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Save: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>,
  LogOut: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  Plus: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Trash: () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>,
  Check: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  AlertCircle: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  ChevronDown: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>,
  Globe: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  MessageCircle: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>,
  Settings: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
};

const PAGES = [
  { id: 'general', label: 'Profil & Bio', icon: <Icon.User /> },
  { id: 'experience', label: 'Experience', icon: <Icon.Briefcase /> },
  { id: 'projects', label: 'Projects', icon: <Icon.Rocket /> },
  { id: 'contact', label: 'Contact', icon: <Icon.MessageCircle /> },
  { id: 'social', label: 'Social Links', icon: <Icon.Link /> },
] as const;

type PageId = (typeof PAGES)[number]['id'];

const SOCIAL_ICONS = ['github', 'linkedin', 'instagram', 'twitter', 'email'];

/* ============================
   FORM FIELD HELPERS
   ============================ */
function Field({ label, hint, children, span }: { label: string; hint?: string; children: React.ReactNode; span?: boolean }) {
  return (
    <div className={`admin-form-group${span ? ' span-2' : ''}`}>
      <label className="admin-label">
        {label}
        {hint && <span className="admin-label-hint">{hint}</span>}
      </label>
      {children}
    </div>
  );
}

/* ============================
   MAIN COMPONENT
   ============================ */
export default function AdminPage() {
  const router = useRouter();
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [uploading, setUploading] = useState(false);
  const [activePage, setActivePage] = useState<PageId>('general');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetch('/api/portfolio')
      .then((r) => r.json())
      .then((d: PortfolioData) => {
        setData(d);
        setLoading(false);
        // Auto-expand first item for UX
        if (d.experience[0]) setExpandedItems(new Set([d.experience[0].id, d.projects[0]?.id || ''].filter(Boolean)));
      })
      .catch(() => router.replace('/admin/login'));
  }, [router]);

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    setSaveStatus('idle');
    try {
      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      setSaveStatus(res.ok ? 'success' : 'error');
      if (res.ok) setTimeout(() => setSaveStatus('idle'), 3000);
    } catch {
      setSaveStatus('error');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.replace('/admin/login');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const result = await res.json();
      if (result.success) {
        callback(result.url);
      } else {
        alert('Gagal mengunggah gambar: ' + result.error);
      }
    } catch {
      alert('Terjadi kesalahan saat mengunggah gambar.');
    } finally {
      setUploading(false);
      // Reset input value to allow uploading the same file again if needed
      e.target.value = '';
    }
  };

  const update = (field: keyof PortfolioData, value: unknown) =>
    setData((prev) => prev ? { ...prev, [field]: value } : prev);

  const toggleExpand = (id: string) =>
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });

  /* ------ Contact helpers ------ */
  const updateContact = (field: keyof PortfolioData['contact'], value: string) =>
    setData((prev) => prev ? { ...prev, contact: { ...prev.contact, [field]: value } } : prev);

  /* ------ Experience helpers ------ */
  const updateExp = (id: string, field: keyof Experience, value: unknown) =>
    setData((prev) => prev ? { ...prev, experience: prev.experience.map((e) => e.id === id ? { ...e, [field]: value } : e) } : prev);

  const addExp = () => {
    const id = `exp-${Date.now()}`;
    const newExp: Experience = { id, period: '2024 — Present', role: 'Posisi Baru', company: 'Nama Perusahaan', companyUrl: '', bullets: ['Deskripsi pekerjaan kamu di sini.'], tech: [] };
    setData((prev) => prev ? { ...prev, experience: [newExp, ...prev.experience] } : prev);
    setExpandedItems((prev) => new Set([...prev, id]));
  };

  const removeExp = (id: string) =>
    setData((prev) => prev ? { ...prev, experience: prev.experience.filter((e) => e.id !== id) } : prev);

  /* ------ Project helpers ------ */
  const updateProject = (id: string, field: keyof Project, value: unknown) =>
    setData((prev) => prev ? { ...prev, projects: prev.projects.map((p) => p.id === id ? { ...p, [field]: value } : p) } : prev);

  const addProject = () => {
    const id = `proj-${Date.now()}`;
    const newProj: Project = { id, featured: false, title: 'Project Baru', description: 'Deskripsi project kamu.', tech: [], url: '', github: '', image: '' };
    setData((prev) => prev ? { ...prev, projects: [newProj, ...prev.projects] } : prev);
    setExpandedItems((prev) => new Set([...prev, id]));
  };

  const removeProject = (id: string) =>
    setData((prev) => prev ? { ...prev, projects: prev.projects.filter((p) => p.id !== id) } : prev);

  /* ------ Social helpers ------ */
  const updateSocial = (idx: number, field: keyof Social, value: string) =>
    setData((prev) => {
      if (!prev) return prev;
      const social = [...prev.social];
      social[idx] = { ...social[idx], [field]: value };
      return { ...prev, social };
    });

  const addSocial = () =>
    setData((prev) => prev ? { ...prev, social: [...prev.social, { name: 'Platform', url: 'https://', icon: 'github' }] } : prev);

  const removeSocial = (idx: number) =>
    setData((prev) => prev ? { ...prev, social: prev.social.filter((_, i) => i !== idx) } : prev);

  /* ---- LOADING ---- */
  if (loading) return (
    <div className="admin-loading">
      <div className="admin-spinner" />
      <span>Memuat data portfolio...</span>
    </div>
  );

  if (!data) return null;

  const activePage_ = PAGES.find((p) => p.id === activePage)!;

  return (
    <div className="admin-root">
      <div className="admin-layout">

        {/* ===== SIDEBAR ===== */}
        <aside className="admin-sidebar">
          {/* Brand */}
          <div className="admin-sidebar-brand">
            <div className="admin-sidebar-brand-logo">
              <div className="admin-sidebar-brand-icon">⚡</div>
              <div>
                <div className="admin-sidebar-brand-name">{data.brand || 'Goff Dev'}</div>
              </div>
            </div>
            <div className="admin-sidebar-brand-sub">Admin Panel</div>
          </div>

          {/* Nav */}
          <nav className="admin-sidebar-nav">
            <div className="admin-nav-section">Kelola Konten</div>
            {PAGES.map((page) => (
              <button
                key={page.id}
                id={`nav-${page.id}`}
                className={`admin-nav-item${activePage === page.id ? ' active' : ''}`}
                onClick={() => setActivePage(page.id)}
              >
                <span className="admin-nav-item-icon">{page.icon}</span>
                {page.label}
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div className="admin-sidebar-footer">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="admin-nav-item"
              id="sidebar-view-site"
            >
              <span className="admin-nav-item-icon"><Icon.Eye /></span>
              Lihat Portfolio
            </a>
            <button className="admin-nav-item" id="sidebar-logout" onClick={handleLogout}>
              <span className="admin-nav-item-icon"><Icon.LogOut /></span>
              Keluar
            </button>
          </div>
        </aside>

        {/* ===== MAIN ===== */}
        <div className="admin-main">

          {/* Topbar */}
          <header className="admin-topbar">
            <div className="admin-topbar-title">
              {activePage_.label}
            </div>
            <div className="admin-topbar-actions">
              {saveStatus === 'success' && (
                <div className="admin-toast admin-toast-success">
                  <Icon.Check /> Tersimpan!
                </div>
              )}
              {saveStatus === 'error' && (
                <div className="admin-toast admin-toast-error">
                  <Icon.AlertCircle /> Gagal menyimpan
                </div>
              )}
              <button
                id="admin-save-btn"
                className="btn btn-primary btn-md"
                onClick={handleSave}
                disabled={saving}
              >
                <Icon.Save />
                {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
              </button>
            </div>
          </header>

          {/* Content */}
          <div className="admin-content">

            {/* ============ PAGE: PROFIL & BIO ============ */}
            {activePage === 'general' && (
              <>
                <div className="admin-page-header">
                  <h1>Profil &amp; Bio</h1>
                  <p>Informasi dasar yang tampil di halaman utama portfolio kamu.</p>
                </div>

                {/* Identitas */}
                <div className="admin-card">
                  <div className="admin-card-header">
                    <div className="admin-card-header-left">
                      <div className="admin-card-header-icon">👤</div>
                      <div>
                        <div className="admin-card-title">Identitas</div>
                        <div className="admin-card-subtitle">Nama, posisi, dan informasi kontak</div>
                      </div>
                    </div>
                  </div>
                  <div className="admin-card-body">
                    <div className="admin-form-grid admin-form-grid-2">
                      <Field label="Foto Profil (Tampil di bagian About)" span>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <input className="admin-input" value={data.avatar} onChange={(e) => update('avatar', e.target.value)} placeholder="URL / Path gambar avatar..." style={{ flex: 1 }} />
                          <label className="btn btn-ghost" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', border: '1px solid var(--admin-border)', padding: '0 16px', borderRadius: '6px' }}>
                            {uploading ? '⏳ Mengunggah...' : '📁 Unggah File'}
                            <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleImageUpload(e, (url) => update('avatar', url))} disabled={uploading} />
                          </label>
                        </div>
                      </Field>
                      <Field label="Nama Lengkap">
                        <input className="admin-input" value={data.name} onChange={(e) => update('name', e.target.value)} placeholder="Firdaus" />
                      </Field>
                      <Field label="Brand / Username">
                        <input className="admin-input" value={data.brand} onChange={(e) => update('brand', e.target.value)} placeholder="Goff Dev" />
                      </Field>
                      <Field label="Judul / Posisi">
                        <input className="admin-input" value={data.title} onChange={(e) => update('title', e.target.value)} placeholder="Full Stack Developer" />
                      </Field>
                      <Field label="Email">
                        <input className="admin-input" type="email" value={data.email} onChange={(e) => update('email', e.target.value)} placeholder="kamu@email.com" />
                      </Field>
                      <Field label="Lokasi">
                        <input className="admin-input" value={data.location} onChange={(e) => update('location', e.target.value)} placeholder="Indonesia" />
                      </Field>
                      <Field label="Status Kerja">
                        <label className="admin-toggle-wrapper" htmlFor="toggle-available">
                          <span className="admin-toggle">
                            <input
                              id="toggle-available"
                              type="checkbox"
                              checked={data.available}
                              onChange={(e) => update('available', e.target.checked)}
                            />
                            <span className="admin-toggle-track" />
                            <span className="admin-toggle-thumb" />
                          </span>
                          <div>
                            <div className="admin-toggle-label">
                              {data.available ? '✅ Available for work' : '⏸️ Not available'}
                            </div>
                            <div className="admin-toggle-desc">Tampil sebagai badge di portfolio</div>
                          </div>
                        </label>
                      </Field>
                    </div>
                  </div>
                </div>

                {/* Tagline & About */}
                <div className="admin-card">
                  <div className="admin-card-header">
                    <div className="admin-card-header-left">
                      <div className="admin-card-header-icon">✍️</div>
                      <div>
                        <div className="admin-card-title">Tagline &amp; Bio</div>
                        <div className="admin-card-subtitle">Teks yang tampil di halaman utama</div>
                      </div>
                    </div>
                  </div>
                  <div className="admin-card-body">
                    <div className="admin-form-grid">
                      <Field label="Tagline" hint="— kalimat singkat di bawah nama">
                        <input className="admin-input" value={data.tagline} onChange={(e) => update('tagline', e.target.value)} placeholder="I craft fast, beautiful websites..." />
                      </Field>
                      <Field label="About" hint="— pisahkan paragraf dengan baris kosong">
                        <textarea className="admin-textarea" rows={6} value={data.about} onChange={(e) => update('about', e.target.value)} />
                      </Field>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="admin-card">
                  <div className="admin-card-header">
                    <div className="admin-card-header-left">
                      <div className="admin-card-header-icon">🛠️</div>
                      <div>
                        <div className="admin-card-title">Skills / Tech Stack</div>
                        <div className="admin-card-subtitle">Badge yang tampil di bagian About</div>
                      </div>
                    </div>
                  </div>
                  <div className="admin-card-body">
                    <Field label="Daftar Skill" hint="— pisahkan dengan koma">
                      <input
                        className="admin-input"
                        value={data.skills.join(', ')}
                        onChange={(e) => update('skills', e.target.value.split(',').map((s) => s.trim()).filter(Boolean))}
                        placeholder="Next.js, React, TypeScript, PHP, Laravel..."
                      />
                    </Field>
                    {data.skills.length > 0 && (
                      <div className="admin-badge-preview">
                        {data.skills.map((s) => (
                          <span key={s} className="admin-badge">{s}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* ============ PAGE: EXPERIENCE ============ */}
            {activePage === 'experience' && (
              <>
                <div className="admin-page-header">
                  <h1>Experience</h1>
                  <p>Riwayat pekerjaan dan pengalaman yang ingin kamu tampilkan.</p>
                </div>

                <button className="btn-add" id="add-experience-btn" onClick={addExp}>
                  <Icon.Plus /> Tambah Experience Baru
                </button>

                <div style={{ marginTop: '16px' }}>
                  {data.experience.length === 0 && (
                    <div className="admin-empty">
                      <div className="admin-empty-icon">💼</div>
                      <div className="admin-empty-text">Belum ada experience. Klik tombol di atas untuk menambah.</div>
                    </div>
                  )}
                  {data.experience.map((exp, idx) => {
                    const isOpen = expandedItems.has(exp.id);
                    return (
                      <div key={exp.id} className="admin-item-card">
                        <div className="admin-item-card-header" onClick={() => toggleExpand(exp.id)}>
                          <div className="admin-item-card-header-info">
                            <div className="admin-item-card-index">{idx + 1}</div>
                            <div>
                              <div className="admin-item-card-title">{exp.role || 'Posisi Baru'}</div>
                              <div className="admin-item-card-meta">{exp.company} · {exp.period}</div>
                            </div>
                          </div>
                          <div className="admin-item-card-actions">
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={(e) => { e.stopPropagation(); removeExp(exp.id); }}
                              title="Hapus"
                            >
                              <Icon.Trash />
                            </button>
                            <button className="btn btn-ghost" style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                              <Icon.ChevronDown />
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="admin-item-card-body" style={{ paddingTop: '16px' }}>
                            <div className="admin-form-grid admin-form-grid-2">
                              <Field label="Periode">
                                <input className="admin-input" value={exp.period} onChange={(e) => updateExp(exp.id, 'period', e.target.value)} placeholder="2023 — Present" />
                              </Field>
                              <Field label="Posisi / Role">
                                <input className="admin-input" value={exp.role} onChange={(e) => updateExp(exp.id, 'role', e.target.value)} placeholder="Full Stack Developer" />
                              </Field>
                              <Field label="Nama Perusahaan">
                                <input className="admin-input" value={exp.company} onChange={(e) => updateExp(exp.id, 'company', e.target.value)} placeholder="Nama Perusahaan" />
                              </Field>
                              <Field label="URL Perusahaan" hint="opsional">
                                <input className="admin-input" value={exp.companyUrl} onChange={(e) => updateExp(exp.id, 'companyUrl', e.target.value)} placeholder="https://perusahaan.com" />
                              </Field>
                              <Field label="Deskripsi (Pisahkan baris baru per poin)" span>
                                <textarea className="admin-textarea" value={exp.bullets?.join('\n') || ''} onChange={(e) => updateExp(exp.id, 'bullets', e.target.value.split('\n'))} rows={4} />
                              </Field>
                              <Field label="Tech Stack" hint="— pisahkan dengan koma" span>
                                <input
                                  className="admin-input"
                                  value={exp.tech.join(', ')}
                                  onChange={(e) => updateExp(exp.id, 'tech', e.target.value.split(',').map((s) => s.trim()).filter(Boolean))}
                                  placeholder="Next.js, TypeScript, MySQL..."
                                />
                                {exp.tech.length > 0 && (
                                  <div className="admin-badge-preview">
                                    {exp.tech.map((t) => <span key={t} className="admin-badge">{t}</span>)}
                                  </div>
                                )}
                              </Field>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {/* ============ PAGE: PROJECTS ============ */}
            {activePage === 'projects' && (
              <>
                <div className="admin-page-header">
                  <h1>Projects</h1>
                  <p>Daftar project yang ingin kamu tampilkan di portfolio.</p>
                </div>

                <button className="btn-add" id="add-project-btn" onClick={addProject}>
                  <Icon.Plus /> Tambah Project Baru
                </button>

                <div style={{ marginTop: '16px' }}>
                  {data.projects.length === 0 && (
                    <div className="admin-empty">
                      <div className="admin-empty-icon">🚀</div>
                      <div className="admin-empty-text">Belum ada project. Klik tombol di atas untuk menambah.</div>
                    </div>
                  )}
                  {data.projects.map((proj, idx) => {
                    const isOpen = expandedItems.has(proj.id);
                    return (
                      <div key={proj.id} className="admin-item-card">
                        <div className="admin-item-card-header" onClick={() => toggleExpand(proj.id)}>
                          <div className="admin-item-card-header-info">
                            <div className="admin-item-card-index">{idx + 1}</div>
                            <div>
                              <div className="admin-item-card-title">{proj.title || 'Project Baru'}</div>
                              <div className="admin-item-card-meta">
                                {proj.featured && <span style={{ marginRight: 6, color: '#FCD34D' }}>★ Featured</span>}
                                {proj.tech.slice(0, 3).join(' · ') || 'Belum ada tech stack'}
                                {proj.url && <span style={{ marginLeft: 6, color: '#5EEAD4' }}>↗ Live</span>}
                              </div>
                            </div>
                          </div>
                          <div className="admin-item-card-actions">
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={(e) => { e.stopPropagation(); removeProject(proj.id); }}
                              title="Hapus"
                            >
                              <Icon.Trash />
                            </button>
                            <button className="btn btn-ghost" style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                              <Icon.ChevronDown />
                            </button>
                          </div>
                        </div>

                        {isOpen && (
                          <div className="admin-item-card-body" style={{ paddingTop: '16px' }}>
                            <div className="admin-form-grid admin-form-grid-2">
                              <Field label="Featured Project? (Tampil Besar)">
                                <label className="admin-toggle-wrapper" htmlFor={`feat-${proj.id}`}>
                                  <span className="admin-toggle">
                                    <input
                                      id={`feat-${proj.id}`}
                                      type="checkbox"
                                      checked={proj.featured}
                                      onChange={(e) => updateProject(proj.id, 'featured', e.target.checked)}
                                    />
                                    <span className="admin-toggle-track" />
                                    <span className="admin-toggle-thumb" />
                                  </span>
                                  <div>
                                    <div className="admin-toggle-label">{proj.featured ? '⭐️ Yes, Featured' : 'No'}</div>
                                  </div>
                                </label>
                              </Field>
                              <Field label="Nama Project">
                                <input className="admin-input" value={proj.title} onChange={(e) => updateProject(proj.id, 'title', e.target.value)} placeholder="Nama Project" />
                              </Field>
                              <Field label="Deskripsi" span>
                                <textarea className="admin-textarea" value={proj.description} onChange={(e) => updateProject(proj.id, 'description', e.target.value)} rows={3} />
                              </Field>
                              <Field label="URL Live">
                                <input className="admin-input" value={proj.url} onChange={(e) => updateProject(proj.id, 'url', e.target.value)} placeholder="https://project.vercel.app" />
                              </Field>
                              <Field label="URL GitHub">
                                <input className="admin-input" value={proj.github} onChange={(e) => updateProject(proj.id, 'github', e.target.value)} placeholder="https://github.com/user/repo" />
                              </Field>
                              <Field label="URL Thumbnail" hint="Pilih file gambar dari komputer atau paste URL gambar langsung" span>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                  <input className="admin-input" value={proj.image} onChange={(e) => updateProject(proj.id, 'image', e.target.value)} placeholder="/uploads/nama-gambar.jpg" style={{ flex: 1 }} />
                                  <label className="btn btn-ghost" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', border: '1px solid var(--admin-border)', padding: '0 16px', borderRadius: '6px' }}>
                                    {uploading ? '⏳ Mengunggah...' : '📁 Unggah File'}
                                    <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleImageUpload(e, (url) => updateProject(proj.id, 'image', url))} disabled={uploading} />
                                  </label>
                                </div>
                              </Field>
                              <Field label="Tech Stack" hint="— pisahkan dengan koma" span>
                                <input
                                  className="admin-input"
                                  value={proj.tech.join(', ')}
                                  onChange={(e) => updateProject(proj.id, 'tech', e.target.value.split(',').map((s) => s.trim()).filter(Boolean))}
                                  placeholder="Next.js, TypeScript, Vercel..."
                                />
                                {proj.tech.length > 0 && (
                                  <div className="admin-badge-preview">
                                    {proj.tech.map((t) => <span key={t} className="admin-badge">{t}</span>)}
                                  </div>
                                )}
                              </Field>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {/* ============ PAGE: CONTACT ============ */}
            {activePage === 'contact' && (
              <>
                <div className="admin-page-header">
                  <h1>Contact</h1>
                  <p>Informasi ajakan menghubungi di bagian bawah portfolio.</p>
                </div>
                <div className="admin-card">
                  <div className="admin-card-body">
                    <div className="admin-form-grid admin-form-grid-2">
                      <Field label="Overline">
                        <input className="admin-input" value={data.contact?.overline || "What's Next?"} onChange={(e) => updateContact('overline', e.target.value)} placeholder="What's Next?" />
                      </Field>
                      <Field label="Heading / Judul Utama">
                        <input className="admin-input" value={data.contact?.heading || 'Get In Touch'} onChange={(e) => updateContact('heading', e.target.value)} placeholder="Get In Touch" />
                      </Field>
                      <Field label="Button Teks" span>
                        <input className="admin-input" value={data.contact?.cta || 'Say Hello'} onChange={(e) => updateContact('cta', e.target.value)} placeholder="Say Hello" />
                      </Field>
                      <Field label="Deskripsi Panggilan (Description)" span>
                        <textarea className="admin-textarea" value={data.contact?.description || ''} onChange={(e) => updateContact('description', e.target.value)} rows={4} />
                      </Field>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ============ PAGE: SOCIAL LINKS ============ */}
            {activePage === 'social' && (
              <>
                <div className="admin-page-header">
                  <h1>Social Links</h1>
                  <p>Link media sosial yang tampil di pojok kiri bawah sidebar portfolio.</p>
                </div>

                <div className="admin-card" style={{ marginBottom: '16px' }}>
                  <div className="admin-card-header">
                    <div className="admin-card-header-left">
                      <div className="admin-card-header-icon">💡</div>
                      <div>
                        <div className="admin-card-title">Icon yang tersedia</div>
                        <div className="admin-card-subtitle">Gunakan key berikut pada kolom Icon</div>
                      </div>
                    </div>
                  </div>
                  <div className="admin-card-body">
                    <div className="admin-icon-grid">
                      {SOCIAL_ICONS.map((ic) => (
                        <span key={ic} className="admin-icon-option">{ic}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <button className="btn-add" id="add-social-btn" onClick={addSocial}>
                  <Icon.Plus /> Tambah Social Link
                </button>

                <div style={{ marginTop: '16px' }}>
                  {data.social.length === 0 && (
                    <div className="admin-empty">
                      <div className="admin-empty-icon">🔗</div>
                      <div className="admin-empty-text">Belum ada social link.</div>
                    </div>
                  )}
                  {data.social.map((s, idx) => (
                    <div key={idx} className="admin-item-card">
                      <div className="admin-card-body" style={{ padding: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                          <div className="admin-form-grid admin-form-grid-3" style={{ flex: 1 }}>
                            <Field label="Nama Platform">
                              <input className="admin-input" value={s.name} onChange={(e) => updateSocial(idx, 'name', e.target.value)} placeholder="GitHub" />
                            </Field>
                            <Field label="Icon Key">
                              <select className="admin-select" value={s.icon} onChange={(e) => updateSocial(idx, 'icon', e.target.value)}>
                                {SOCIAL_ICONS.map((ic) => (
                                  <option key={ic} value={ic}>{ic}</option>
                                ))}
                              </select>
                            </Field>
                            <Field label="URL">
                              <input className="admin-input" value={s.url} onChange={(e) => updateSocial(idx, 'url', e.target.value)} placeholder="https://github.com/user" />
                            </Field>
                          </div>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => removeSocial(idx)}
                            style={{ marginTop: '24px', flexShrink: 0 }}
                            title="Hapus"
                          >
                            <Icon.Trash />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
