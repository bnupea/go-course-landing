import React from 'react';
import './Comparison.css';

export default function Comparison() {
  const criteria = [
    {
      name: 'Обратная связь по коду',
      bootcamp: 'Детальный 1-on-1 Code Review каждого пул-реквеста от Senior Go разработчиков с рефакторингом.',
      videos: 'Код пишется «в стол». Автоматические тесты без разбора архитектуры и чистоты.',
      univ: 'Устаревшие критерии проверки. Отсутствие стандартов написания промышленного кода.'
    },
    {
      name: 'Глубина Concurrency (Многопоточности)',
      bootcamp: '3 недели практики: GMP планировщик, дебаг Race Conditions, Mutex, оптимизация каналов.',
      videos: 'Один урок на 30 минут с объяснением теории и простейшим примером.',
      univ: 'Сухая теория параллельных вычислений без привязки к современному веб-продакшену.'
    },
    {
      name: 'Современный стек технологий',
      bootcamp: 'gRPC, Protobuf, PostgreSQL (pgx), Redis, Docker Multi-stage, Kubernetes, Prometheus.',
      videos: 'Базовый HTTP сервер с SQLite, без контейнеризации и деплоя.',
      univ: 'Теория СУБД, старые алгоритмы, языки C++ или Java без современного DevOps.'
    },
    {
      name: 'Выпускной проект',
      bootcamp: 'Распределенный Chat Server на WebSockets + Redis Pub/Sub, держащий 100 000 RPS под нагрузочными тестами.',
      videos: 'Шаблонный REST API блог или Todo List, скопированный из видео-лекции.',
      univ: 'Курсовая работа в виде консольной программы или простого калькулятора.'
    },
    {
      name: 'Помощь в трудоустройстве',
      bootcamp: 'Составление резюме, подготовка к System Design интервью, технические моки с тимлидами Яндекса/Авито.',
      videos: 'Просто PDF-сертификат об окончании курса без карьерной поддержки.',
      univ: 'Ярмарка вакансий раз в год с государственными предприятиями.'
    }
  ];

  return (
    <section className="section comparison-section">
      <div className="glow-blob blob-comparison"></div>
      
      <div className="container">
        <div className="accent-badge">
          <span></span> МЕТОДОЛОГИЯ ОБУЧЕНИЯ
        </div>
        <h2 className="section-title">В чем разница в подходах?</h2>
        <p className="section-subtitle">
          Навыки проектирования распределенных систем формируются только через жесткое код-ревью и разбор архитектурных ошибок.
        </p>

        <div className="comparison-table-wrapper">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Критерий</th>
                <th className="highlight-column">Буткемп GoMastery</th>
                <th>Дешевые видео-курсы</th>
                <th>Вузы / Самообучение</th>
              </tr>
            </thead>
            <tbody>
              {criteria.map((item, idx) => (
                <tr key={idx}>
                  <td className="criterion-name">{item.name}</td>
                  <td className="bootcamp-val">
                    <span className="mobile-only-label">GoMastery: </span>
                    <span className="check-icon">✓</span> {item.bootcamp}
                  </td>
                  <td className="other-val">
                    <span className="mobile-only-label">Видео-курсы: </span>
                    <span className="cross-icon">✗</span> {item.videos}
                  </td>
                  <td className="other-val">
                    <span className="mobile-only-label">Вузы: </span>
                    <span className="cross-icon">✗</span> {item.univ}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
