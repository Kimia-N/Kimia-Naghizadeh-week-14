import "./Style/Header.css";
import {
  PlusIcon,
  ListIcon,
  BackIcon,
  TrashIcon,
  TrashBinIcon,
  MoonIcon,
  SunIcon,
} from "./Icons";

function Header({
  searchItem,
  onSearchChange,
  onAddClick,
  selectedCount,
  onDeleteClick,
  isSelecting,
  onToggleSelect,
  showTrash,
  trashCount,
  onToggleTrash,
  theme,
  onToggleTheme,
}) {
  return (
    <header className="container">
      <div className="top">
        <h1 className="title">{showTrash ? "سطل زباله" : "مدیریت مخاطبین"}</h1>

        <div className="action">
          {selectedCount > 0 && (
            <button
              onClick={onDeleteClick}
              className="delete-button"
              title="حذف مخاطبین"
            >
              <TrashIcon /> ({selectedCount})
            </button>
          )}

          {!showTrash && (
            <>
              <button
                onClick={onToggleSelect}
                className="select-button"
                title={isSelecting ? "خروج از حالت انتخاب" : "انتخاب گروهی"}
              >
                {isSelecting ? <BackIcon /> : <ListIcon />}
              </button>

              <button
                onClick={onAddClick}
                className="add-button"
                title="افزودن مخاطب"
              >
                <PlusIcon />
              </button>
            </>
          )}

          <button
            onClick={onToggleTheme}
            className="select-button"
            title={theme === "dark" ? "حالت روشن" : "حالت تاریک"}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            onClick={onToggleTrash}
            className="select-button"
            title={showTrash ? "بازگشت به لیست" : "سطل زباله"}
          >
            {showTrash ? (
              <BackIcon />
            ) : (
              <>
                <TrashBinIcon /> ({trashCount})
              </>
            )}
          </button>
        </div>
      </div>

      <input
        type="text"
        className="search-input"
        placeholder="جستجو بر اساس نام یا ایمیل..."
        value={searchItem}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </header>
  );
}

export default Header;
