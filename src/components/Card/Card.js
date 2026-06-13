import React from 'react';
import './Card.css';

export default function Card({ title, subtitle, children, footer }) {
  return (
    <div className="custom-card">
      {title && <h3 className="card-title">{title}</h3>}
      {subtitle && <h4 className="card-subtitle">{subtitle}</h4>}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}