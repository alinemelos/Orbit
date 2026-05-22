import { Search, Plus, Settings, Bell } from "lucide-react";

import styles from "./header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.searchWrapper}>
          <Search className={styles.searchIcon} size={18} />
          <input
            type="text"
            placeholder="Search anything..."
            className={styles.searchInput}
          />
          <div className={styles.searchHint}>⌘ K</div>
        </div>

        <div className={styles.rightSection}>
          <button className={styles.newButton}>
            <Plus size={18} />
            New
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path
                d="M1 1L6 6L11 1"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button className={styles.iconButton} title="Settings">
            <Settings size={20} />
          </button>

          <button className={styles.iconButton} title="Notifications">
            <Bell size={20} />
            <span className={styles.badge}>1</span>
          </button>

          <div className={styles.avatar}>
            <div className={styles.avatarGradient}></div>
          </div>
        </div>
      </div>
    </header>
  );
}
