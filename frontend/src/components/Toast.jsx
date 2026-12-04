
import { useEffect } from 'react';
import './Toast.css';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: '✓',
    error: '✕',
    warning: '!',
    info: 'i'
  };

  return (
    <div className={`toast toast-${type}`}>
      <span className="toast-icon">{icons[type] || '✓'}</span>
      <span className="toast-message">{message}</span>
      <button onClick={onClose} aria-label="Cerrar notificación">
        x
      </button>
    </div>
  );
}
