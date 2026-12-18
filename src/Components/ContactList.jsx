import ContactItem from "./ContactItem";
import "./Style/ContactList.css";

function ContactList({
  contacts,
  onDelete,
  isSelecting,
  selectedIds,
  onSelect,
  onEdit,
}) {
  if (contacts.length === 0) {
    return <p className="contact-empty">مخاطب مورد نظر وجود ندارد!🫣</p>;
  }

  return (
    <ul className="contact-list">
      {contacts.map((contact) => (
        <ContactItem
          key={contact.id}
          contact={contact}
          onDelete={onDelete}
          onEdit={onEdit}
          isSelecting={isSelecting}
          isSelected={selectedIds.includes(contact.id)}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}

export default ContactList;
