import { ToastMessage } from '../../types';

interface ToastProps {
  toasts: ToastMessage[];
}

/**
 * Toast notification component.
 */
export default function Toast({ toasts }: ToastProps) {
  if (!toasts.length) return null;

  const icons = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
  };

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast ${toast.type} ${toast.exiting ? 'exiting' : ''}`}
        >
          <span className="toast-icon">{icons[toast.type] || icons.info}</span>
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
