import React, { useState } from 'react';
import './Pricing.css';

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // 'monthly' or 'yearly'

  const plans = [
    {
      name: 'Самостоятельный',
      desc: 'Для тех, кто привык учиться сам по структурированным материалам.',
      price: {
        monthly: '7 900 ₽',
        yearly: '6 300 ₽'
      },
      duration: '/ мес',
      badge: '',
      features: [
        'Доступ ко всем 5 видео-модулям (40+ часов)',
        'Шаблоны практических заданий и автотесты',
        'Интерактивная песочница и лекции в Full HD',
        'Закрытый Discord чат студентов',
        'Бессрочный доступ к обновлениям материалов',
        'Цифровой сертификат об окончании'
      ],
      cta: 'Начать обучение',
      highlighted: false
    },
    {
      name: 'Mentor-Guided буткемп',
      desc: 'Максимальный буст карьеры. Индивидуальная работа с архитектором.',
      price: {
        monthly: '19 900 ₽',
        yearly: '15 900 ₽'
      },
      duration: '/ мес',
      badge: 'РЕКОМЕНДОВАНО',
      features: [
        'Все фичи тарифа «Самостоятельный»',
        '⭐ Личный 1-on-1 Code Review каждого пул-реквеста',
        'Еженедельные живые Q&A сессии с преподавателями',
        'Индивидуальный разбор Выпускного Highload-проекта',
        'Персональный чат с ментором (ответ до 2-х часов)',
        'Модуль трудоустройства: моки, резюме, подготовка к System Design',
        'Гарантия собеседования в Яндекс, Тинькофф, Avito или Cloudflare'
      ],
      cta: 'Занять место с наставником',
      highlighted: true
    },
    {
      name: 'Корпоративный / Командам',
      desc: 'Индивидуальное обучение инженеров под нужды вашей компании.',
      price: {
        monthly: 'По запросу',
        yearly: 'По запросу'
      },
      duration: '',
      badge: '',
      features: [
        'Индивидуальная адаптация учебной программы',
        'Выделенный приватный Slack/Telegram канал с авторами',
        'Разбор реальных архитектурных задач вашего бэкенда',
        'Отчеты по успеваемости сотрудников для руководства',
        'Интеграция корпоративных код-стайлов в Code Review',
        'Оплата по безналичному расчету и закрывающие документы'
      ],
      cta: 'Обсудить обучение',
      highlighted: false
    }
  ];

  return (
    <section id="pricing" className="section pricing-section">
      <div className="glow-blob blob-pricing"></div>
      
      <div className="container">
        <div className="accent-badge">
          <span></span> СТОИМОСТЬ ОБУЧЕНИЯ
        </div>
        <h2 className="section-title">Выбирайте свой формат развития</h2>
        <p className="section-subtitle">
          Инвестируйте в навыки, которые окупятся с первой же зарплаты Go бэкенд-инженера. Без скрытых платежей, с опцией беспроцентной рассрочки.
        </p>

        {/* Interactive Billing Switcher */}
        <div className="billing-switcher-container">
          <span className={`billing-label-text ${billingPeriod === 'monthly' ? 'active' : ''}`}>Ежемесячно</span>
          <button 
            className="billing-toggle-btn" 
            onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
            aria-label="Toggle billing period"
          >
            <span className={`toggle-knob ${billingPeriod === 'yearly' ? 'yearly-active' : ''}`}></span>
          </button>
          <span className={`billing-label-text ${billingPeriod === 'yearly' ? 'active' : ''}`}>
            При оплате за год <span className="discount-badge">Экономия 20%</span>
          </span>
        </div>

        {/* Pricing Cards Grid */}
        <div className="pricing-grid grid-cols-3">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`card-premium pricing-card ${plan.highlighted ? 'highlighted-pricing-card pulse-glow' : ''}`}
            >
              {plan.badge && <span className="pricing-tag-badge">{plan.badge}</span>}
              
              <div className="pricing-card-header">
                <h3>{plan.name}</h3>
                <p className="plan-description">{plan.desc}</p>
                
                <div className="price-box">
                  <span className="price-num">
                    {billingPeriod === 'monthly' ? plan.price.monthly : plan.price.yearly}
                  </span>
                  {plan.duration && <span className="price-duration">{plan.duration}</span>}
                </div>
              </div>

              <div className="pricing-card-features">
                <ul>
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className={feat.startsWith('⭐') ? 'gold-feature' : ''}>
                      <svg className="feature-check" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pricing-card-footer">
                <a 
                  href="#pricing" 
                  className={`btn-pricing-action ${plan.highlighted ? 'btn-pricing-primary' : 'btn-pricing-secondary'}`}
                >
                  {plan.cta}
                </a>
                <p className="guarantee-note">Гарантия возврата денег в течение 14 дней</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
