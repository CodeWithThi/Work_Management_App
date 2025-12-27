import { useState } from "react";
import apiClient from "../../services/apiClient";

export default function AccountForm({ onSuccess }) {
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
    roleId: "",
    departmentId: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await apiClient.post("/accounts", form);

    setLoading(false);

    if (res.ok === false) {
      if (res.status === 403) {
        setError("Bạn không có quyền tạo tài khoản.");
      } else {
        setError(res.message || "Tạo tài khoản thất bại.");
      }
      return;
    }

    onSuccess && onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 16 }}>
      <h3>Tạo tài khoản</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        name="username"
        placeholder="Username"
        value={form.username}
        onChange={handleChange}
        required
      />
      <br />

      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        required
      />
      <br />

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <br />

      <input
        name="roleId"
        placeholder="Role ID (vd: R_001)"
        value={form.roleId}
        onChange={handleChange}
        required
      />
      <br />

      <input
        name="departmentId"
        placeholder="Department ID"
        value={form.departmentId}
        onChange={handleChange}
        required
      />
      <br />

      <button type="submit" disabled={loading}>
        {loading ? "Đang tạo..." : "Tạo tài khoản"}
      </button>
    </form>
  );
}
