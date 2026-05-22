import { useState } from "react";
import styles from "./navItems.module.css";
import {
  CheckSquare2,
  Calendar,
  BarChart3,
  Settings,
  Mail,
  Table2,
} from "lucide-react";

const MENU_ITEMS = [
  { id: "workspace", icon: "grid", label: "Workspace", badge: null },
  { id: "inbox", icon: "mail", label: "Inbox", badge: "12" },
  { id: "tasks", icon: "check", label: "My tasks", badge: null },
  { id: "calendar", icon: "calendar", label: "Calendar", badge: null },
  { id: "reports", icon: "chart", label: "Reports", badge: null },
  { id: "settings", icon: "settings", label: "Settings", badge: null },
];

export default function NavItems({ isCollapsed }) {
  const [activeItem, setActiveItem] = useState("workspace");

  const collapsed = isCollapsed !== undefined ? isCollapsed : false;

  const getIcon = (iconName) => {
    const iconProps = { size: 20 };
    const icons = {
      grid: <Table2 {...iconProps} />,
      mail: <Mail {...iconProps} />,
      check: <CheckSquare2 {...iconProps} />,
      calendar: <Calendar {...iconProps} />,
      chart: <BarChart3 {...iconProps} />,
      settings: <Settings {...iconProps} />,
    };
    return icons[iconName];
  };

  return (
    <nav className={styles.menu}>
      {MENU_ITEMS.map((item) => (
        <button
          key={item.id}
          className={`${styles.menuItem} ${activeItem === item.id ? styles.active : ""}`}
          onClick={() => setActiveItem(item.id)}
          title={collapsed ? item.label : ""}
        >
          <span className={styles.menuIcon}>{getIcon(item.icon)}</span>
          {!collapsed && (
            <>
              <span className={styles.menuLabel}>{item.label}</span>
              {item.badge && <span className={styles.badge}>{item.badge}</span>}
            </>
          )}
        </button>
      ))}
    </nav>
  );
}
