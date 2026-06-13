import React from 'react';
import './Button.css';

export default function Button({ children, onClick, variant = 'primary', size = 'md', ...rest }) {
  return (
    <button className={`btn btn-${variant} btn-${size}`} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}