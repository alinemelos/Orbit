import { ChevronLeft } from "lucide-react";

import logo from "../../../../../public/logo.png";
import styles from "./sideHeader.module.css";

export default function SideHeader({ isCollapsed, onCollapse }) {
  const collapsed = isCollapsed;
  return (
    <section>
      <div className={styles.header}>
        <div className={styles.logo}>
          <img className={styles.logoIcon} src={logo} alt="Orbit Logo" />
          {!collapsed && <span className={styles.logoText}>Orbit</span>}
        </div>
        <button
          className={styles.collapseBtn}
          onClick={onCollapse}
          title={collapsed ? "Expand" : "Collapse"}
        >
          <ChevronLeft size={18} />
        </button>
      </div>
    </section>
  );
}
