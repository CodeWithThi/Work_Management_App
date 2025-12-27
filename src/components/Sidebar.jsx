import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  LayoutDashboard,
  CheckSquare,
  Folder,
  Users,
  Layers,
} from "lucide-react";

export default function Sidebar() {
  const { user } = useAuth();
  const role = user?.Role?.R_Name;

  return (
    <aside style={styles.sidebar}>
      <div style={styles.logo}>TaskFlow</div>

      <nav style={styles.nav}>
        {/* ADMIN MENU */}
        {role === "admin" && (
          <>
            <MenuItem
              to="/admin/accounts"
              icon={<Users size={18} />}
              label="Accounts"
            />
            <MenuItem
              to="/admin/departments"
              icon={<Layers size={18} />}
              label="Departments"
            />
          </>
        )}

        {/* BUSINESS APP MENU */}
        {role !== "admin" && (
          <>
            <MenuItem
              to="/dashboard"
              icon={<LayoutDashboard size={18} />}
              label="Dashboard"
            />
            <MenuItem
              to="/tasks"
              icon={<CheckSquare size={18} />}
              label="Tasks"
            />
            <MenuItem
              to="/projects"
              icon={<Folder size={18} />}
              label="Projects"
            />
          </>
        )}
      </nav>
    </aside>
  );
}

function MenuItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        ...styles.item,
        background: isActive ? "#1f2937" : "transparent",
      })}
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}

const styles = {
  sidebar: {
    width: 220,
    background: "#111827",
    color: "#e5e7eb",
    padding: 16,
    display: "flex",
    flexDirection: "column",
  },
  logo: {
    fontWeight: 700,
    marginBottom: 24,
    fontSize: 18,
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 12px",
    borderRadius: 8,
    textDecoration: "none",
    color: "#e5e7eb",
    transition: "background 0.15s ease",
  },
};
