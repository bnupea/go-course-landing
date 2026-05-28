import React from 'react';
import ConcurrencyVisualizer from './ConcurrencyVisualizer';
import './Hero.css';

export default function Hero() {
  return (
    <header className="hero">
      <div className="glow-blob blob-hero-left"></div>
      <div className="glow-blob blob-hero-right"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="accent-badge">
            <span></span> ИНЖЕНЕРНЫЙ КУРС ПО GO
          </div>
          
          <h1 className="hero-title">
            Проектирование систем и бэкенда на <span className="gradient-text">Go (Golang)</span>
          </h1>
          
          <p className="hero-subtitle">
            Глубокий технический курс по устройству рантайма Go. Разбор GMP-планировщика, утечек памяти, написание высокопроизводительных gRPC-микросервисов и развертывание в Kubernetes.
          </p>
          
          <div className="hero-perks">
            <div className="perk-item">
              <svg className="perk-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>Внутреннее устройство: GMP планировщик, GC и аллокации в куче</span>
            </div>
            <div className="perk-item">
              <svg className="perk-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>Сетевой стек: разработка gRPC, Protobuf и чистый net/http</span>
            </div>
            <div className="perk-item">
              <svg className="perk-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>Код-ревью: 1-on-1 разбор пул-реквестов ведущими инженерами</span>
            </div>
          </div>
          
          <div className="hero-actions">
            <a href="#pricing" className="btn-primary pulse-glow">
              Выбрать формат участия
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#playground" className="btn-secondary">
              Запустить песочницу
            </a>
          </div>
          
          <div className="hero-metrics">
            <div className="metric">
              <span className="metric-num">15К+</span>
              <span className="metric-lbl">выпускников</span>
            </div>
            <div className="metric">
              <span className="metric-num">94%</span>
              <span className="metric-lbl">трудоустройство</span>
            </div>
            <div className="metric">
              <span className="metric-num">4.92</span>
              <span className="metric-lbl">рейтинг курса</span>
            </div>
          </div>
        </div>
        
        <div className="hero-visual">
          <ConcurrencyVisualizer />
        </div>
      </div>
    </header>
  );
}
