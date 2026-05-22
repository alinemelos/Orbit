import styles from "./navSpaces.module.css";
import { Plus } from "lucide-react";

const SPACES = [
  { id: 1, name: "Product Team", color: "#6f5ce6" },
  { id: 2, name: "Design Team", color: "#a29bfe" },
  { id: 3, name: "Engineering", color: "#00b894" },
  { id: 4, name: "Marketing", color: "#fdcb6e" },
  { id: 5, name: "Personal", color: "#6f5ce6" },
];

export default function NavSpaces({ isCollapsed }) {
  return (
    <section>
      {!isCollapsed && (
        <div className={styles.spacesSection}>
          <div className={styles.spacesHeader}>
            <span className={styles.spacesTitle}>SPACES</span>
            <button className={styles.addSpaceBtn} title="Add space">
              <Plus size={16} />
            </button>
          </div>

          <div className={styles.spacesList}>
            {SPACES.map((space) => (
              <button
                key={space.id}
                className={styles.spaceItem}
                title={space.name}
              >
                <div
                  className={styles.spaceDot}
                  style={{ backgroundColor: space.color }}
                >
                  <span>{space.name[0]}</span>
                </div>
                <span className={styles.spaceName}>{space.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
