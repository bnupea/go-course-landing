import React, { useState } from 'react';
import './Curriculum.css';

export default function Curriculum() {
  const [expandedModule, setExpandedModule] = useState(0);

  const modules = [
    {
      level: 'Модуль 1',
      title: 'Синтаксис и основы Go',
      duration: 'Недели 1-2',
      shortDesc: 'Быстрый старт: типы данных, указатели, слайсы, структуры и идиоматическая обработка ошибок.',
      topics: [
        'Система типов Go, неявные интерфейсы (duck typing)',
        'Работа с памятью: указатели, стек vs куча (escape analysis)',
        'Внутреннее устройство слайсов (slices), массивов и хэш-таблиц (maps)',
        'Идиоматическая обработка ошибок: defer, panic, recover, новые паттерны errors.Is/As'
      ],
      project: 'CLI-утилита для резервного копирования файлов с шифрованием AES-256 и сжатием gzip.',
      techStack: ['Go CLI', 'AES-256', 'Gzip', 'OS package']
    },
    {
      level: 'Модуль 2',
      title: 'Concurrency: Многопоточность на максимум',
      duration: 'Недели 3-4',
      shortDesc: 'Освойте суперсилу Go. Глубокое погружение в каналы, горутины, планировщик GMP и синхронизацию.',
      topics: [
        'Планировщик GMP (Goroutines, Machines, Processors) изнутри',
        'Небуферизированные и буферизированные каналы, select',
        'Синтаксис пакета sync: Mutex, RWMutex, WaitGroup, Once, Map',
        'Паттерны параллельного программирования: Worker Pool, Fan-In/Fan-Out, Pipeline',
        'Управление жизненным циклом горутин через Context (timeouts, cancellation)'
      ],
      project: 'Многопоточный парсер системных логов, обрабатывающий 1 млн строк в секунду с выводом аномалий.',
      techStack: ['Goroutines', 'Channels', 'sync.Mutex', 'context', 'GMP Scheduler']
    },
    {
      level: 'Модуль 3',
      title: 'Сетевое программирование и gRPC',
      duration: 'Недели 5-7',
      shortDesc: 'Разработка быстрых REST API серверов и высокопроизводительного межсервисного взаимодействия.',
      topics: [
        'Встроенный пакет net/http, написание легковесных роутеров',
        'Анатомия Middleware: сквозное логирование, авторизация, rate limiting',
        'Основы протокола gRPC и сериализации Protobuf',
        'Генерация клиентского и серверного кода на Go',
        'Авторизация: JWT-токены, сессии и CORS-политики'
      ],
      project: 'Микросервис аутентификации пользователей на gRPC с авто-валидацией входящих схем.',
      techStack: ['gRPC', 'Protobuf', 'net/http', 'JWT', 'REST API']
    },
    {
      level: 'Модуль 4',
      title: 'Базы данных и кэширование',
      duration: 'Недели 8-10',
      shortDesc: 'Связываем бэкенд с хранилищами данных: транзакции PostgreSQL, pgx драйвер и кэширование с Redis.',
      topics: [
        'Работа с PostgreSQL через pgxpool, отказ от тяжелых ORM в пользу чистого SQL',
        'Управление транзакциями, уровни изолированности БД в Go',
        'Кэширование данных: стратегии кэширования, интеграция Redis',
        'Миграции схем баз данных (golang-migrate)',
        'Логирование с высокой пропускной способностью (uber-go/zap)'
      ],
      project: 'REST API высоконагруженного каталога товаров с кэшированием Redis и пулом соединений к Postgres.',
      techStack: ['PostgreSQL', 'pgxpool', 'Redis Cache', 'Zap Logger', 'Migrations']
    },
    {
      level: 'Модуль 5',
      title: 'DevOps, Мониторинг и Выпускной проект',
      duration: 'Недели 11-13',
      shortDesc: 'Подготовка приложения к продакшену. Docker, Kubernetes, метрики Prometheus и финальный хайлоад.',
      topics: [
        'Контейнеризация: многосенсорная сборка Docker (Multi-stage builds) для минимизации веса',
        'Инструментация метриками Prometheus, визуализация в Grafana',
        'Настройка CI/CD пайплайнов (GitHub Actions, линтеры golangci-lint)',
        'Основы деплоя и горизонтального масштабирования в Kubernetes'
      ],
      project: 'Выпускной Highload-проект: Распределенный Chat Server реального времени на WebSockets и Redis Pub/Sub, способный держать 100 000 активных коннектов.',
      techStack: ['Docker Multi-stage', 'Prometheus', 'WebSockets', 'Redis Pub/Sub', 'Kubernetes', 'CI/CD']
    }
  ];

  return (
    <section id="curriculum" className="section curriculum-section">
      <div className="glow-blob blob-curriculum"></div>
      
      <div className="container">
        <div className="accent-badge">
          <span></span> ТЕМАТИЧЕСКИЙ ПЛАН
        </div>
        <h2 className="section-title">Инженерная программа подготовки</h2>
        <p className="section-subtitle">
          Тематический план разработан для планомерного погружения в архитектуру распределенных систем. Разбор системных концепций и рефакторинг реального кода.
        </p>

        <div className="curriculum-container">
          <div className="curriculum-timeline">
            {modules.map((mod, idx) => {
              const isOpen = expandedModule === idx;
              return (
                <div 
                  key={idx} 
                  className={`timeline-item ${isOpen ? 'timeline-item-active' : ''}`}
                >
                  {/* Timeline bullet line indicator */}
                  <div className="timeline-indicator">
                    <div className="bullet-node">
                      <span>{idx + 1}</span>
                    </div>
                    {idx < modules.length - 1 && <div className="timeline-connector"></div>}
                  </div>

                  {/* Accordion header and content wrapper */}
                  <div className="module-accordion">
                    <button 
                      className="accordion-header"
                      onClick={() => setExpandedModule(isOpen ? -1 : idx)}
                    >
                      <div className="header-meta">
                        <span className="module-level">{mod.level}</span>
                        <span className="module-duration">{mod.duration}</span>
                      </div>
                      <h3 className="module-title">{mod.title}</h3>
                      <p className="module-short-desc">{mod.shortDesc}</p>
                      <span className="accordion-toggle-arrow">{isOpen ? '▲' : '▼'}</span>
                    </button>

                    {isOpen && (
                      <div className="accordion-content">
                        <div className="content-inner">
                          <div className="topics-block">
                            <h4>Что вы изучите:</h4>
                            <ul>
                              {mod.topics.map((topic, tIdx) => (
                                <li key={tIdx}>{topic}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="project-block">
                            <div className="project-badge">ВЫ ПОСТРОИТЕ:</div>
                            <p className="project-desc">{mod.project}</p>
                          </div>

                          <div className="tech-tags">
                            {mod.techStack.map((tech, tcIdx) => (
                              <span key={tcIdx} className="tech-tag">{tech}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
