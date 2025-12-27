import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import apiClient from "../../services/apiClient";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await apiClient.post("/auth/login", {
      username: email,
      password,
    });

    setLoading(false);

    if (res.ok === false) {
      setError(res.message || "Đăng nhập thất bại");
      return;
    }

    localStorage.setItem("accessToken", res.data.data.tokens.accessToken);

    navigate("/dashboard");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-brand">
        <div className="auth-logo">TT</div>
        <h1>Trung Tâm Dạy Học</h1>
        <p>Hệ thống quản lý dự án & công việc</p>
      </div>

      <form className="auth-card" onSubmit={submit}>
        <h2>Đăng nhập</h2>
        <p className="auth-sub">
          Nhập thông tin tài khoản để truy cập hệ thống
        </p>

        {error && <div className="auth-error">{error}</div>}

        <div className="auth-field">
          <Mail size={18} />
          <input
            type="text"
            placeholder="Email hoặc username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="auth-field">
          <Lock size={18} />
          <input
            type="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button disabled={loading}>
          {loading ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>

        <Link to="/forgot-password" className="auth-link">
          Quên mật khẩu?
        </Link>
      </form>

      <footer className="auth-footer">
        © 2024 Trung Tâm Dạy Học. Bản quyền thuộc về trung tâm.
      </footer>
    </div>
  );
}
