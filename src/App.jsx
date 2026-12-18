import { useState, useEffect } from "react";
import Header from "./Components/Header";
import ContactList from "./Components/ContactList";
import TrashList from "./Components/TrashList";
import Modal from "./Components/Modal";
import { initialContacts } from "./Data/initialContacts";
import ContactForm from "./Components/ContactForm";
import Notification from "./Components/Notification";

const loadData = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [searchItem, setSearchItem] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [contacts, setContacts] = useState(() =>
    loadData("contacts", initialContacts),
  );
  const [deletedContacts, setDeletedContacts] = useState(() =>
    loadData("deletedContacts", []),
  );
  const [isSelecting, setIsSelecting] = useState(false);
  const [showTrash, setShowTrash] = useState(false);
  const [confirmBox, setConfirmBox] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [notice, setNotice] = useState(null);
  const [theme, setTheme] = useState(() => loadData("theme", "light"));

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem("deletedContacts", JSON.stringify(deletedContacts));
  }, [deletedContacts]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", JSON.stringify(theme));
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const query = searchItem.trim().toLowerCase();
  const matches = (contact) =>
    contact.name.toLowerCase().includes(query) ||
    contact.email.toLowerCase().includes(query);

  const handleAddClick = () => {
    setShowForm(true);
    setIsSelecting(false);
    setSelectedIds([]);
    setEditingContact(null);
  };

  const askAdd = (values) => {
    setConfirmBox({
      message: `«${values.name}» به مخاطبین اضافه شود؟🎉`,
      success: "مخاطب اضافه شد.",
      action: () => {
        setContacts([...contacts, { ...values, id: Date.now() }]);
        setShowForm(false);
      },
    });
  };
  const handleEdit = (contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  const askEdit = (values) => {
    setConfirmBox({
      message: `تغییرات «${values.name}» ذخیره شود؟🧐`,
      success: "تغییرات ذخیره شد.",
      action: () => {
        setContacts(contacts.map((c) => (c.id === values.id ? values : c)));
        setShowForm(false);
      },
    });
  };

  const toggleSelecting = () => {
    setIsSelecting(!isSelecting);
    setSelectedIds([]);
  };

  const toggleTrash = () => {
    setShowTrash(!showTrash);
    setIsSelecting(false);
    setSelectedIds([]);
  };

  const toggleSelect = (id) => {
    setSelectedIds(
      selectedIds.includes(id)
        ? selectedIds.filter((item) => item !== id)
        : [...selectedIds, id],
    );
  };

  const moveToTrash = (ids) => {
    const removed = contacts.filter((c) => ids.includes(c.id));
    setContacts(contacts.filter((c) => !ids.includes(c.id)));
    setDeletedContacts([...removed, ...deletedContacts]);
    setSelectedIds([]);
    setIsSelecting(false);
  };

  const askDelete = (contact) => {
    setConfirmBox({
      message: `«${contact.name}» به سطل زباله برود؟😬`,
      success: "مخاطب به سطل زباله رفت.",
      action: () => moveToTrash([contact.id]),
    });
  };

  const askBulkDelete = () => {
    setConfirmBox({
      message: `${selectedIds.length} مخاطب به سطل زباله برود؟😯`,
      success: `${selectedIds.length} مخاطب به سطل زباله رفت.`,
      action: () => moveToTrash(selectedIds),
    });
  };

  const askRestore = (contact) => {
    setConfirmBox({
      message: `«${contact.name}» بازگردانی شود؟🥲`,
      success: "مخاطب بازگردانی شد.",
      action: () => {
        setDeletedContacts(deletedContacts.filter((c) => c.id !== contact.id));
        setContacts([...contacts, contact]);
      },
    });
  };

  const askRemove = (contact) => {
    setConfirmBox({
      message: `«${contact.name}» برای همیشه حذف شود؟😱`,
      success: "مخاطب برای همیشه حذف شد.",
      action: () =>
        setDeletedContacts(deletedContacts.filter((c) => c.id !== contact.id)),
    });
  };

  const handleConfirm = () => {
    confirmBox.action();
    setNotice({ id: Date.now(), message: confirmBox.success });
    setConfirmBox(null);
  };

  return (
    <div className="app-container">
      {showForm ? (
        <ContactForm
          initialValues={editingContact || undefined}
          submitText={editingContact ? "اعمال تغییرات" : "افزودن"}
          onSubmit={editingContact ? askEdit : askAdd}
          onCancel={() => setShowForm(false)}
        />
      ) : (
        <>
          <Header
            searchItem={searchItem}
            onSearchChange={setSearchItem}
            onAddClick={handleAddClick}
            selectedCount={selectedIds.length}
            onDeleteClick={askBulkDelete}
            isSelecting={isSelecting}
            onToggleSelect={toggleSelecting}
            showTrash={showTrash}
            trashCount={deletedContacts.length}
            onToggleTrash={toggleTrash}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          {showTrash ? (
            <TrashList
              contacts={deletedContacts.filter(matches)}
              onRestore={askRestore}
              onRemove={askRemove}
            />
          ) : (
            <ContactList
              contacts={contacts.filter(matches)}
              onDelete={askDelete}
              isSelecting={isSelecting}
              selectedIds={selectedIds}
              onSelect={toggleSelect}
              onEdit={handleEdit}
            />
          )}
        </>
      )}

      {confirmBox && (
        <Modal
          message={confirmBox.message}
          onConfirm={handleConfirm}
          onCancel={() => setConfirmBox(null)}
        />
      )}
      {notice && (
        <Notification
          key={notice.id}
          message={notice.message}
          onClose={() => setNotice(null)}
        />
      )}
    </div>
  );
}

export default App;
