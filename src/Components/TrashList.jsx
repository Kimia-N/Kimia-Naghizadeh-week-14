import "./Style/Trash.css";

function TrashList({ contacts, onRestore, onRemove }) {
  if (contacts.length === 0) {
    return <p className="trash-empty">سطل زباله خالی است.😎</p>;
  }

  return (
    <ul className="trash-list">
      {contacts.map((contact) => (
        <li key={contact.id} className="trash-item">
          <span>{contact.name}</span>
          <span>{contact.email}</span>
          <div className="trash-actions">
            <button
              className="trash-restore"
              onClick={() => onRestore(contact)}
            >
              بازگردانی🤭
            </button>
            <button className="trash-remove" onClick={() => onRemove(contact)}>
              حذف☠️
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TrashList;
