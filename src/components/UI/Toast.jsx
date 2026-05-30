/**
 * Toast notification component.
 * Renders a list of toast messages with auto-dismiss and exit animations.
 */
export default function Toast({ toasts }) {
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
