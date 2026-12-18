import "./Style/Notification.css";

function Notification({ message, onClose }) {
  return (
    <div className="toast">
      <span>{message}</span>
      <button className="toast-close" onClick={onClose} title="بستن">
        ✕
      </button>
      <div className="toast-bar" onAnimationEnd={onClose} />
    </div>
  );
}

export default Notification;
