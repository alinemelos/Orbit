import styles from "./userProfile.module.css";

import { ChevronDown } from "lucide-react";

export default function UserProfile({ isCollapsed }) {
  const collapsed = isCollapsed !== undefined ? isCollapsed : false;

  return (
    <section>
      {!collapsed && (
        <div className={styles.userProfile}>
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=36&h=36&fit=crop"
            alt="Alex Morgan"
            className={styles.userAvatar}
          />
          <div className={styles.userInfo}>
            <span className={styles.userName}>Alex Morgan</span>
            <span className={styles.userRole}>Product Designer</span>
          </div>
          <button className={styles.userMenu} title="User menu">
            <ChevronDown size={16} />
          </button>
        </div>
      )}

      {collapsed && (
        <div className={styles.collapsedAvatar}>
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=36&h=36&fit=crop"
            alt="Alex Morgan"
          />
        </div>
      )}
    </section>
  );
}
