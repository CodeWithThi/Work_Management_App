import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function MainLayout() {
  return (
    <div style={styles.wrapper}>
      <Sidebar />

      <div style={styles.main}>
        <Header />

        {/* ⬇️ CÁI NÀY LÀ MẤU CHỐT */}
        <div style={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    height: "100vh",
  },
  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    background: "#f4f6f8",
  },
  content: {
    padding: 24,
    overflowY: "auto",
  },
};
