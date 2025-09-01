import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './MasterDashboard.css';

const MasterDashboard = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  
  const [activeTab, setActiveTab] = useState('overview');

  // Мок данные для демонстрации
  const masterData = {
    name: 'Иван Петров',
    rating: 4.9,
    completedOrders: 247,
    earnings: 156780,
    avatar: 'ИП'
  };

  const recentOrders = [
    {
      id: '#12345',
      client: 'Анна С.',
      device: 'Стиральная машина Samsung',
      status: 'completed',
      amount: 3500,
      date: '2024-01-15'
    },
    {
      id: '#12346',
      client: 'Михаил К.',
      device: 'Холодильник LG',
      status: 'in-progress',
      amount: 4200,
      date: '2024-01-16'
    },
    {
      id: '#12347',
      client: 'Елена В.',
      device: 'Посудомойка Bosch',
      status: 'pending',
      amount: 2800,
      date: '2024-01-16'
    }
  ];

  const stats = [
    {
      title: 'Заказы за месяц',
      value: '23',
      change: '+12%',
      icon: '📋',
      color: 'var(--primary-color)'
    },
    {
      title: 'Доход за месяц',
      value: '89,500₽',
      change: '+8%',
      icon: '₽',
      color: 'var(--success-color)'
    },
    {
      title: 'Средний рейтинг',
      value: '4.9',
      change: '+0.1',
      icon: '★',
      color: 'var(--warning-color)'
    },
    {
      title: 'Время отклика',
      value: '12 мин',
      change: '-3 мин',
      icon: '⚡',
      color: 'var(--accent-color)'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'var(--success-color)';
      case 'in-progress': return 'var(--primary-color)';
      case 'pending': return 'var(--warning-color)';
      default: return 'var(--text-secondary)';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return 'Завершен';
      case 'in-progress': return 'В работе';
      case 'pending': return 'Ожидает';
      default: return status;
    }
  };

  return (
    <div className="dashboard-page" ref={ref}>
      {/* Header */}
      <section className="dashboard-header section">
        <div className="container">
          <motion.div
            className="header-content"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <div className="master-info">
              <div className="master-avatar">{masterData.avatar}</div>
              <div className="master-details">
                <h1>Добро пожаловать, {masterData.name}!</h1>
                <div className="master-stats">
                  <span className="rating">
                    ⭐ {masterData.rating}
                  </span>
                  <span className="orders">
                    {masterData.completedOrders} заказов
                  </span>
                </div>
              </div>
            </div>
            <div className="quick-actions">
              <button className="btn btn-primary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Поддержка
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="dashboard-nav">
        <div className="container">
          <div className="nav-tabs">
            {[
              { id: 'overview', label: 'Обзор', icon: '◉' },
              { id: 'orders', label: 'Заказы', icon: '📋' },
              { id: 'earnings', label: 'Доходы', icon: '₽' },
              { id: 'profile', label: 'Профиль', icon: '◐' }
            ].map((tab) => (
              <button
                key={tab.id}
                className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="dashboard-content section">
        <div className="container">
          {activeTab === 'overview' && (
            <motion.div
              className="overview-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Stats Grid */}
              <div className="stats-grid">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.title}
                    className="stat-card glass"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="stat-icon" style={{ color: stat.color }}>{stat.icon}</div>
                    <div className="stat-info">
                      <h3>{stat.title}</h3>
                      <div className="stat-value">{stat.value}</div>
                      <div className="stat-change positive">{stat.change}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Recent Orders */}
              <motion.div
                className="recent-orders glass"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <h2>Последние заказы</h2>
                <div className="orders-list">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="order-item">
                      <div className="order-info">
                        <div className="order-header">
                          <span className="order-id">{order.id}</span>
                          <span 
                            className="order-status"
                            style={{ color: getStatusColor(order.status) }}
                          >
                            {getStatusText(order.status)}
                          </span>
                        </div>
                        <div className="order-details">
                          <span className="client-name">{order.client}</span>
                          <span className="device">{order.device}</span>
                        </div>
                      </div>
                      <div className="order-amount">
                        {order.amount.toLocaleString()}₽
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn btn-secondary btn-full">
                  Посмотреть все заказы
                </button>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'orders' && (
            <motion.div
              className="orders-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="content-placeholder glass">
                <h2>Управление заказами</h2>
                <p>Здесь будет интерфейс для управления заказами</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'earnings' && (
            <motion.div
              className="earnings-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="content-placeholder glass">
                <h2>Статистика доходов</h2>
                <p>Здесь будет детальная статистика доходов</p>
              </div>
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div
              className="profile-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="content-placeholder glass">
                <h2>Настройки профиля</h2>
                <p>Здесь будут настройки профиля мастера</p>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default MasterDashboard;