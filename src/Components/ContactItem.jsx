import { useState } from "react";

function ContactItem({
  contact,
  onDelete,
  onEdit,
  isSelecting,
  isSelected,
  onSelect,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <li className={isSelecting ? "contact-item selecting" : "contact-item"}>
      {isSelecting && (
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(contact.id)}
        />
      )}
      <span className="contact-name">{contact.name}</span>
      <span>{contact.email}</span>
      <span>{contact.phone}</span>
      <span>{contact.job}</span>

      {!isSelecting && (
        <div className="contact-menu">
          <button
            className="contact-more"
            onClick={() => setMenuOpen(!menuOpen)}
            title="گزینه‌ها"
          >
            ⋯
          </button>

          {menuOpen && (
            <div className="contact-dropdown">
              <button className="contact-edit" onClick={() => onEdit(contact)}>
                ویرایش
              </button>
              <button
                className="contact-delete"
                onClick={() => {
                  setMenuOpen(false);
                  onDelete(contact);
                }}
              >
                حذف
              </button>
            </div>
          )}
        </div>
      )}
    </li>
  );
}

export default ContactItem;
