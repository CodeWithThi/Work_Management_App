import { useAuth } from "../../contexts/AuthContext";

import AdminDashboard from "./AdminDashboard";
import DirectorDashboard from "./DirectorDashboard";
import PMODashboard from "./PMODashboard";
import ManagerDashboard from "./ManagerDashboard";
import StaffDashboard from "./StaffDashboard";

export default function Dashboard() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return null;

  const role = user.Role?.R_Name;

  switch (role) {
    case "admin":
      return <AdminDashboard />;

    case "sep":
      return <DirectorDashboard />;

    case "pmo":
      return <PMODashboard />;

    case "manager":
      return <ManagerDashboard />;

    case "user":
    default:
      return <StaffDashboard />;
  }
}
