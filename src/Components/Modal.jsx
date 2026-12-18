import "./Style/Modal.css";

function Modal({ message, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <p>{message}</p>

        <div className="modal-actions">
          <button className="modal-confirm" onClick={onConfirm}>
            تأیید✅
          </button>
          <button className="modal-cancel" onClick={onCancel}>
            انصراف❌
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
