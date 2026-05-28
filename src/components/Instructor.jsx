import React from 'react';
import './Instructor.css';

export default function Instructor() {
  const instructors = [
    {
      name: 'Александр Чернов',
      title: 'Ex-Google Staff Engineer / Go Core Contributor',
      avatar: 'АЧ',
      bio: 'Более 10 лет разрабатывает высоконагруженные бэкенд-системы. В Google занимался распределенным хранением гео-данных в Google Maps. Контрибьютор в grpc-go и protobuf. Автор ряда утилит для сетевого профилирования под Go (суммарно 12k+ звезд на GitHub).',
      highlights: [
        'Участвовал в оптимизации сетевой подсистемы grpc-go',
        '10+ лет коммерческой разработки в Google и Yandex',
        'Специализируется на escape-анализе и планировщике GMP'
      ]
    },
    {
      name: 'Д-р София Чэнь',
      title: 'PhD in Distributed Systems / Ex-Uber Tech Lead',
      avatar: 'СЧ',
      bio: 'Защитила диссертацию по теме отказоустойчивых консенсус-алгоритмов (Raft/Paxos). В Uber отвечала за ядро координации поездок (Uber Dispatch Engine) на Go, провела рефакторинг распределенного лога и оптимизировала задержки при обработке пространственных данных.',
      highlights: [
        'PhD в области распределенных алгоритмов',
        'Спроектировала ядро диспетчеризации Uber на Go',
        'Автор курса по теории распределенных систем'
      ]
    }
  ];

  return (
    <section className="section instructor-section">
      <div className="glow-blob blob-instructor"></div>
      
      <div className="container">
        <div className="accent-badge">
          <span></span> НАШИ НАСТАВНИКИ
        </div>
        <h2 className="section-title">Авторы и преподаватели курса</h2>
        <p className="section-subtitle">
          Код ревью и лекции ведут практикующие бэкенд-архитекторы с опытом работы в крупнейших технологических гигантах.
        </p>

        <div className="instructors-grid grid-cols-2">
          {instructors.map((ins, idx) => (
            <div className="card-premium instructor-card" key={idx}>
              <div className="instructor-header-layout">
                <div className="instructor-avatar-circle">{ins.avatar}</div>
                <div className="instructor-meta-layout">
                  <h3>{ins.name}</h3>
                  <p className="instructor-title-text">{ins.title}</p>
                </div>
              </div>

              <p className="instructor-bio-text">{ins.bio}</p>

              <div className="instructor-achievements">
                <h4>Основные достижения:</h4>
                <ul>
                  {ins.highlights.map((h, hIdx) => (
                    <li key={hIdx}>
                      <span className="bullet-check">✔</span> {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
