import React from 'react';
import './Testimonials.css';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Артем Воронов',
      role: 'Senior Backend Developer',
      company: 'Avito',
      avatar: 'АВ',
      text: 'Пришел на курс с багажом в Python Django. Надоело упираться в ограничения GIL и медленные сетевые вызовы. В буткемпе больше всего зацепил детальный разбор GMP-планировщика и поиск утечек памяти с pprof. Прохождение тем по многопоточности и отладке race conditions с помощью "go test -race" спасло меня на техническом собеседовании. Code review жесткий, переписывал пул-реквесты по 3-4 раза, но именно это учит писать идиоматичный Go код.',
      rating: 5
    },
    {
      name: 'Евгения Коваль',
      role: 'Software Engineer',
      company: 'Tinkoff',
      avatar: 'ЕК',
      text: 'Раньше писала бэкенды на Java Spring. После раздутых XML-конфигов и рефлексии в Spring Boot, веб-стек на Go показался предельно прямолинейным и прозрачным. В буткемпе мы построили распределенные микросервисы на gRPC и Protobuf, упаковали сборку в Docker и вывели метрики в Prometheus. Программа дает понимание того, как устроено сетевое API на уровне сокетов, а не абстрактных аннотаций.',
      rating: 5
    },
    {
      name: 'Дмитрий Савченко',
      role: 'Team Lead',
      company: 'Cloudflare',
      avatar: 'ДС',
      text: 'Отправлял трех младших разработчиков на обучение в GoMastery, чтобы форсировать миграцию сетевых прокси с Node.js на Go. Курс полностью решил задачу онбординга. Ребята освоили пулы соединений, профилирование кучи через pprof и борьбу с утечками памяти. Их выпускной проект (чат-сервер на вебсокетах) без проблем выдерживает высокие сетевые нагрузки. Нагрузка на процессоры снизилась на 70%, а ОЗУ — в 8 раз.',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="glow-blob blob-testimonials"></div>
      
      <div className="container">
        <div className="accent-badge">
          <span></span> ОТЗЫВЫ ВЫПУСКНИКОВ
        </div>
        <h2 className="section-title">Что говорят инженеры</h2>
        <p className="section-subtitle">
          Наши выпускники работают в ведущих технологических компаниях СНГ и мира. Их честный опыт обучения:
        </p>

        <div className="testimonials-grid grid-cols-3">
          {reviews.map((rev, idx) => (
            <div className="card-premium testimonial-card" key={idx}>
              <div className="testimonial-header">
                <div className="avatar-box">{rev.avatar}</div>
                <div className="user-meta">
                  <h4>{rev.name}</h4>
                  <p>{rev.role} <span className="company-badge">@{rev.company}</span></p>
                </div>
              </div>
              
              <div className="rating-stars">
                {Array.from({ length: rev.rating }).map((_, rIdx) => (
                  <span key={rIdx} className="star-icon">★</span>
                ))}
              </div>

              <p className="testimonial-text">«{rev.text}»</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
