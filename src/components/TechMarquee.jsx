import React from 'react';
import './TechMarquee.css';

export default function TechMarquee() {
  const corporateLogos = [
    { name: 'Google', fill: '#4285F4', icon: 'G' },
    { name: 'Uber', fill: '#ffffff', icon: 'U' },
    { name: 'Docker', fill: '#2496ED', icon: 'D' },
    { name: 'Cloudflare', fill: '#F38020', icon: 'CF' },
    { name: 'Twitch', fill: '#9146FF', icon: 'T' },
    { name: 'Netflix', fill: '#E50914', icon: 'N' }
  ];

  return (
    <section className="tech-marquee-section">
      <div className="container">
        <p className="marquee-title">ТЕХНОЛОГИЧЕСКИЕ ЛИДЕРЫ ВЫБИРАЮТ GO ДЛЯ БЭКЕНДА</p>
      </div>
      
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {/* Double list for infinite loop */}
          {[...corporateLogos, ...corporateLogos, ...corporateLogos].map((logo, index) => (
            <div className="marquee-item" key={index}>
              <div className="logo-badge" style={{ borderColor: `${logo.fill}33` }}>
                <span className="logo-symbol" style={{ color: logo.fill }}>{logo.icon}</span>
                <span className="logo-name">{logo.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container trust-bar-grid">
        <div className="trust-factor">
          <div className="trust-icon-box">
            <svg className="custom-emoji-svg" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <div className="trust-content">
            <h4>GMP Scheduler</h4>
            <p>Глубокое понимание распределения потоков в ОС</p>
          </div>
        </div>
        <div className="trust-factor">
          <div className="trust-icon-box">
            <svg className="custom-emoji-svg" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div className="trust-content">
            <h4>Type Safety</h4>
            <p>Статическая типизация и структуры без оверхеда</p>
          </div>
        </div>
        <div className="trust-factor">
          <div className="trust-icon-box">
            <svg className="custom-emoji-svg" viewBox="0 0 24 24" fill="none" stroke="var(--accent-amber)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </div>
          <div className="trust-content">
            <h4>Zero Dependency</h4>
            <p>Сборка в единый бинарный файл без лишних рантаймов</p>
          </div>
        </div>
      </div>
    </section>
  );
}
