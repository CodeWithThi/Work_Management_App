import { Moon, Sun } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import useTheme from "../hooks/useTheme";

export default function Header() {
  const { user } = useAuth();
  const { theme, toggle } = useTheme();

  return (
    <header style={styles.header}>
      <strong>Dashboard</strong>

      <div style={styles.right}>
        <button onClick={toggle} style={styles.iconBtn}>
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <span>{user?.UserName}</span>
      </div>
    </header>
  );
}

const styles = {
  header: {
    height: 56,
    background: "var(--card)",
    borderBottom: "1px solid var(--border)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  iconBtn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "var(--text)",
  },
};
