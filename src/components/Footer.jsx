import React, { useState, useEffect } from 'react';
import './Footer.css';

export default function Footer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 46,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset to 3 hours for demonstration loop
          return { hours: 3, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num) => String(num).padStart(2, '0');

  return (
    <footer className="footer-section">
      {/* Dynamic CTA Countdown Banner */}
      <div className="container footer-cta-banner">
        <div className="cta-banner-content">
          <h2>Начните свой путь в бэкенд на Go прямо сейчас</h2>
          <p>Зарезервируйте скидку 20% на Mentor-Guided буткемп до закрытия набора групп.</p>
          
          <div className="countdown-timer">
            <span className="timer-title">СКИДКА СГОРИТ ЧЕРЕЗ:</span>
            <div className="timer-boxes">
              <div className="timer-box">
                <span className="num">{formatNumber(timeLeft.hours)}</span>
                <span className="lbl">часов</span>
              </div>
              <span className="timer-divider">:</span>
              <div className="timer-box">
                <span className="num">{formatNumber(timeLeft.minutes)}</span>
                <span className="lbl">минут</span>
              </div>
              <span className="timer-divider">:</span>
              <div className="timer-box">
                <span className="num">{formatNumber(timeLeft.seconds)}</span>
                <span className="lbl">секунд</span>
              </div>
            </div>
          </div>

          <div className="banner-actions">
            <a href="#pricing" className="btn-primary banner-btn-enroll">
              Получить скидку 20%
            </a>
          </div>
        </div>
      </div>

      {/* Footer Navigation Links */}
      <div className="container footer-links-grid">
        <div className="footer-brand-col">
          <a href="#" className="navbar-logo footer-logo">
            <svg className="logo-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#00add8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="#00add8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="#00add8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="logo-text">Go<span className="logo-bold">Mastery</span></span>
          </a>
          <p className="brand-pitch">
            Платформа интенсивного обучения программированию на Go для будущих бэкенд-архитекторов и тимлидов распределенных систем.
          </p>
          <div className="contact-details">
            <p>
              <svg className="custom-emoji-inline" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{width: '14px', height: '14px', marginRight: '8px', display: 'inline-block', verticalAlign: 'middle'}}>
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              support@gomastery.ru
            </p>
            <p>
              <svg className="custom-emoji-inline" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{width: '14px', height: '14px', marginRight: '8px', display: 'inline-block', verticalAlign: 'middle'}}>
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              +7 (495) 987-65-43
            </p>
          </div>
        </div>

        <div className="footer-col">
          <h4>Навигация</h4>
          <ul>
            <li><a href="#why-go">Почему Go?</a></li>
            <li><a href="#playground">Песочница кода</a></li>
            <li><a href="#curriculum">Программа буткемпа</a></li>
            <li><a href="#testimonials">Отзывы студентов</a></li>
            <li><a href="#pricing">Стоимость тарифов</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Юридическая информация</h4>
          <ul>
            <li><a href="#">Публичная оферта</a></li>
            <li><a href="#">Пользовательское соглашение</a></li>
            <li><a href="#">Политика конфиденциальности</a></li>
            <li><a href="#">Лицензия на образовательную деятельность №Л035-01298-77/00194852</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Подписка на рассылку</h4>
          <p className="newsletter-pitch">Получайте подборки редких материалов по GMP планировщику и архитектуре Go каждую неделю.</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="dev@company.com" required aria-label="Email address" />
            <button type="submit" className="btn-newsletter">➜</button>
          </form>
        </div>
      </div>

      {/* Copyright area */}
      <div className="container footer-copyright-bar">
        <p>© 2026 GoMastery. Все права защищены. Разработано в соответствии с образовательными стандартами.</p>
      </div>
    </footer>
  );
}
