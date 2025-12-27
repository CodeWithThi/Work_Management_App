import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import "./Auth.css";

export default function ForgotPassword() {
  return (
    <div className="auth-wrapper">
      <div className="auth-brand">
        <div className="auth-logo">TT</div>
        <h1>Trung Tâm Dạy Học</h1>
      </div>

      <div className="auth-card">
        <h2>Quên mật khẩu</h2>
        <p className="auth-sub">
          Nhập email đã đăng ký để nhận hướng dẫn đặt lại mật khẩu
        </p>

        <div className="auth-field">
          <Mail size={18} />
          <input placeholder="email@trungtam.edu.vn" />
        </div>

        <button>Gửi yêu cầu</button>

        <Link to="/login" className="auth-link">
          ← Quay lại đăng nhập
        </Link>
      </div>
    </div>
  );
}
