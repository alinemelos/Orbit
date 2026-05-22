import UserProfile from "./sections/UserProfile";
import NavItems from "./sections/NavItems";
import NavSpaces from "./sections/NavSpaces";
import SideActivity from "./sections/SideActivity";
import SideHeader from "./sections/SideHeader";

import styles from "./sidebar.module.css";

export default function Sidebar({ onCollapseChange, isCollapsed }) {
  const handleCollapseChange = () => {
    onCollapseChange(!isCollapsed);
  };

  return (
    <aside
      className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ""}`}
    >
      <SideHeader isCollapsed={isCollapsed} onCollapse={handleCollapseChange} />

      <NavItems isCollapsed={isCollapsed} />

      <NavSpaces isCollapsed={isCollapsed} />

      <SideActivity isCollapsed={isCollapsed} />

      <UserProfile isCollapsed={isCollapsed} />
    </aside>
  );
}
