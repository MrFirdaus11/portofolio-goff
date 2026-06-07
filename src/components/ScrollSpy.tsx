'use client';

import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
];

export default function ScrollSpy() {
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        {
          rootMargin: '-40% 0px -60% 0px',
          threshold: 0,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="sidebar-nav" aria-label="Page sections">
      {NAV_ITEMS.map(({ id, label }) => (
        <button
          key={id}
          id={`nav-${id}`}
          onClick={() => scrollTo(id)}
          className={`nav-item ${activeId === id ? 'active' : ''}`}
          aria-current={activeId === id ? 'location' : undefined}
        >
          <span className="nav-line" aria-hidden="true" />
          <span className="nav-label">{label}</span>
        </button>
      ))}
    </nav>
  );
}
