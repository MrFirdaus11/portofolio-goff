'use client';

import { useEffect, useCallback } from 'react';

export default function ClientSideLogics() {
  const observeElements = useCallback(() => {
    const observerX = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observerX.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('section, .project, .project-inner').forEach(el => {
      el.classList.add('fade-up');
      observerX.observe(el);
    });
  }, []);

  useEffect(() => {
    const tabs = document.querySelectorAll('.tab-button');
    const panels = document.querySelectorAll('.tab-panel');

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.setAttribute('aria-selected', 'false'));
        tab.setAttribute('aria-selected', 'true');

        const tabList = document.querySelector('.tab-list') as HTMLElement;
        if (tabList) {
          tabList.style.setProperty('--active-tab', index.toString());
        }

        panels.forEach((panel, pIndex) => {
          if (pIndex === index) {
            panel.removeAttribute('hidden');
          } else {
            panel.setAttribute('hidden', 'true');
          }
        });
      });
    });

    const style = document.createElement('style');
    style.innerHTML = `
      .fade-up { opacity: 0; transform: translateY(20px); transition: opacity 0.5s ease-out, transform 0.5s ease-out; }
      .fade-up.visible { opacity: 1; transform: translateY(0); }
    `;
    document.head.appendChild(style);

    observeElements();
  }, [observeElements]);

  return null;
}
