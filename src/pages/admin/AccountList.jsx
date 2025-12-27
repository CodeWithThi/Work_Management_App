import { useEffect, useState } from "react";
import apiClient from "../../services/apiClient";
import AccountForm from "./AccountForm";

export default function AccountList() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const fetchAccounts = async () => {
    setLoading(true);
    setError("");

    const res = await apiClient.get("/accounts");

    setLoading(false);

    if (res.ok === false) {
      if (res.status === 403) {
        setError("Bạn không có quyền xem danh sách tài khoản.");
      } else {
        setError(res.message || "Không thể tải danh sách tài khoản.");
      }
      return;
    }

    setAccounts(res.data?.data || []);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAccounts();
  }, []);

  const handleDelete = async (A_ID) => {
    if (!window.confirm("Xoá tài khoản này?")) return;

    const res = await apiClient.delete(`/accounts/${A_ID}`);

    if (res.ok === false) {
      alert(res.message || "Không thể xoá tài khoản");
      return;
    }

    fetchAccounts();
  };

  const handleToggleStatus = async (acc) => {
    const newStatus = acc.Status === "active" ? "locked" : "active";

    const res = await apiClient.put(`/accounts/${acc.A_ID}/status`, {
      status: newStatus,
    });

    if (res.ok === false) {
      alert(res.message || "Không thể cập nhật trạng thái");
      return;
    }

    fetchAccounts();
  };

  return (
    <div>
      <h2>Quản lý tài khoản</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Đóng" : "Tạo tài khoản"}
      </button>

      {showForm && <AccountForm onSuccess={fetchAccounts} />}

      {loading && <p>Đang tải...</p>}

      {!loading && !error && accounts.length === 0 && (
        <p>Không có tài khoản nào.</p>
      )}

      {!loading && accounts.length > 0 && (
        <table border="1" cellPadding="8" style={{ marginTop: 16 }}>
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((acc) => (
              <tr key={acc.A_ID}>
                <td>{acc.UserName}</td>
                <td>{acc.Email}</td>
                <td>{acc.Role?.R_Name}</td>
                <td>{acc.Status}</td>
                <td>
                  <button onClick={() => handleToggleStatus(acc)}>
                    {acc.Status === "active" ? "Khoá" : "Mở"}
                  </button>
                  <button
                    style={{ marginLeft: 8 }}
                    onClick={() => handleDelete(acc.A_ID)}
                  >
                    Xoá
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
