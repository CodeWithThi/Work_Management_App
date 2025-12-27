import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="auth-wrapper">
      <div className="auth-brand">
        <div className="auth-logo">TT</div>
        <h1>TaskFlow</h1>
        <p>Hệ thống quản lý dự án & công việc nội bộ</p>
      </div>

      <button className="landing-btn" onClick={() => navigate("/login")}>
        Đăng nhập
      </button>

      <footer className="auth-footer">© 2024 TaskFlow</footer>
    </div>
  );
}
