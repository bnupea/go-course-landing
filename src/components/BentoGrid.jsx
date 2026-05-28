import React from 'react';
import './BentoGrid.css';

export default function BentoGrid() {
  return (
    <section id="why-go" className="section bento-section">
      <div className="glow-blob blob-bento"></div>
      
      <div className="container">
        <div className="accent-badge">
          <span></span> АРХИТЕКТУРА И СКОРОСТЬ
        </div>
        <h2 className="section-title">Системные свойства языка Go</h2>
        <p className="section-subtitle">
          Технические особенности компилируемой модели, благодаря которым ведущие компании переводят свои бэкенды на Go.
        </p>

        <div className="bento-grid">
          {/* Card 1: Performance Bar Chart */}
          <div className="bento-card col-span-2 row-span-1">
            <h3 className="bento-card-title">Пропускная способность сети</h3>
            <p className="bento-card-text">Количество обрабатываемых запросов в секунду (RPS) на одном ядре CPU.</p>
            
            <div className="performance-chart">
              <div className="chart-bar-group">
                <span className="lang-name">Python (FastAPI / Gunicorn)</span>
                <div className="chart-bar-wrapper">
                  <div className="chart-bar python" style={{ width: '15%' }}></div>
                  <span className="chart-value">12,500 rps</span>
                </div>
              </div>
              <div className="chart-bar-group">
                <span className="lang-name">Node.js (Fastify / Cluster)</span>
                <div className="chart-bar-wrapper">
                  <div className="chart-bar nodejs" style={{ width: '35%' }}></div>
                  <span className="chart-value">38,000 rps</span>
                </div>
              </div>
              <div className="chart-bar-group active-lang">
                <span className="lang-name">Golang (net/http стандартный пул)</span>
                <div className="chart-bar-wrapper">
                  <div className="chart-bar golang" style={{ width: '100%' }}></div>
                  <span className="chart-value">148,000 rps</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Compile speed */}
          <div className="bento-card col-span-1 row-span-1">
            <h3 className="bento-card-title">Мгновенная компиляция</h3>
            <p className="bento-card-text">Компилятор Go оптимизирован для быстрой сборки без лишней кодогенерации.</p>
            
            <div className="terminal-shell">
              <div className="terminal-line">❯ go build -o server main.go</div>
              <div className="terminal-line success">✓ Build succeeded!</div>
              <div className="terminal-line muted">time: 0.076s | binary size: 14.2 MB</div>
            </div>
          </div>

          {/* Card 3: Single Binary */}
          <div className="bento-card col-span-1 row-span-1">
            <h3 className="bento-card-title">Статическая линковка</h3>
            <p className="bento-card-text">Сборка в один бинарный файл. Не требует JVM, Node.js или Python рантайма.</p>
            
            <div className="binary-comparison">
              <div className="binary-box flex-box">
                <span className="binary-icon">📦</span>
                <div>
                  <span className="binary-label">Alpine Docker Image (Go)</span>
                  <span className="binary-size highlight">22 MB</span>
                </div>
              </div>
              <div className="binary-box flex-box muted-box">
                <span className="binary-icon">📁</span>
                <div>
                  <span className="binary-label">Docker (Node + node_modules)</span>
                  <span className="binary-size">340 MB</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: High Salaries */}
          <div className="bento-card col-span-2 row-span-1">
            <h3 className="bento-card-title">Востребованность в бэкенде</h3>
            <p className="bento-card-text">Go прочно занял нишу высоконагруженных сервисов и системной инфраструктуры.</p>
            
            <div className="salary-box">
              <div className="salary-metric">
                <span className="salary-number">180K – 320K ₽</span>
                <span className="salary-desc">Средний оклад Middle Go-инженера (РФ)</span>
              </div>
              <div className="salary-bullet-list">
                <div className="bullet">⚡ Лидирующие позиции в микросервисах и Kubernetes-экосистемах</div>
                <div className="bullet">🔑 Плавный переход для инженеров с PHP, Python или JavaScript</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
