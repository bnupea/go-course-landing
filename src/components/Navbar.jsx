import React, { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="navbar-logo">
          <svg className="logo-svg" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#00add8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="#00add8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="#00add8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="logo-text">Go<span className="logo-bold">Mastery</span></span>
        </a>

        <div className={`navbar-links ${isMobileMenuOpen ? 'navbar-links-active' : ''}`}>
          <a href="#why-go" onClick={() => setIsMobileMenuOpen(false)}>Почему Go?</a>
          <a href="#playground" onClick={() => setIsMobileMenuOpen(false)}>Песочница</a>
          <a href="#curriculum" onClick={() => setIsMobileMenuOpen(false)}>Программа</a>
          <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)}>Отзывы</a>
          <a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
          <a href="#pricing" className="btn-nav-mobile" onClick={() => setIsMobileMenuOpen(false)}>Начать обучение</a>
        </div>

        <div className="navbar-actions">
          <a href="#pricing" className="btn-nav">Начать обучение</a>
          <button className="mobile-menu-toggle" onClick={toggleMobileMenu} aria-label="Toggle menu">
            <span className={`bar ${isMobileMenuOpen ? 'bar-top' : ''}`}></span>
            <span className={`bar ${isMobileMenuOpen ? 'bar-mid' : ''}`}></span>
            <span className={`bar ${isMobileMenuOpen ? 'bar-bot' : ''}`}></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
