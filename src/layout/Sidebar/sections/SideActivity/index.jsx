import styles from "./sideActivity.module.css";

import cosmic from "../../../../assets/icons/cosmic_orbits_animation.svg";
import { Ellipsis } from "lucide-react";

export default function SideActivity({ isCollapsed }) {
  return (
    <section className={styles.cosmicSection}>
      {!isCollapsed && (
        <div className={styles.cosmicContainer} style={{ backgroundImage: `url(${cosmic})` }}>
          <div className={styles.cosmicHeader}>
            <span className={styles.cosmicTitle}>COSMIC ACTIVITY</span>
            <button className={styles.cosmicMenu} title="More options">
              <Ellipsis />
            </button>
          </div>

          <div className={styles.stats}>
            <div className={styles.statsNumber}>28</div>
            <div className={styles.statsLabel}>Tasks completed</div>
            <div className={styles.statsChange}>↑ 40% vs last week</div>
          </div>
        </div>
      )}
    </section>
  );
}
