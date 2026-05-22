import { useState } from "react";
import { Outlet } from "react-router-dom";

import styles from "./layout.module.css";

import Header from "../Header";
import Sidebar from "../Sidebar";

export default function Layout() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className={styles.layoutContainer}>
      <Sidebar
        onCollapseChange={setIsSidebarCollapsed}
        isCollapsed={isSidebarCollapsed}
      />

      <div
        className={`${styles.contentWrapper} ${
          isSidebarCollapsed ? styles.collapsed : ""
        }`}
      >
        <header className={styles.header}>
          <Header />
        </header>

        <main className={styles.mainContent}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
