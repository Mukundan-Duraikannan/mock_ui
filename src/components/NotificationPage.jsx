import React from 'react';

export default function NotificationsPage({ NOTIFICATIONS }) {
  return (
    <div className="fade-in">
      <div className="page-header">
        <div className="page-header-row">
          <div>
            <h2>Notifications</h2>
            <p>{NOTIFICATIONS.filter(n => n.unread).length} unread alerts</p>
          </div>
          <button className="btn btn-secondary">Mark all read</button>
        </div>
      </div>
      <div className="card">
        {NOTIFICATIONS.map(n => (
          <div key={n.id} className={`notif-item ${n.unread ? 'notif-unread' : ''}`}>
            <div className="notif-icon" style={{ background: n.color }}>{n.icon}</div>
            <div className="notif-body">
              <div className="notif-title">{n.title}</div>
              <div className="notif-desc">{n.desc}</div>
              <div className="notif-time">🕒 {n.time}</div>
            </div>
            {n.unread && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0, marginTop: 4 }} />}
          </div>
        ))}
      </div>
    </div>
  );
}