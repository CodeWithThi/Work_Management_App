import { useEffect, useState } from "react";
import { mockTaskService } from "../../services/mockTask.service";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await mockTaskService.getTasks();

      if (!res.ok) {
        setError("Không thể tải danh sách công việc");
        return;
      }

      setTasks(res.data || []);
    } catch (e) {
      console.log(e);
      setError("Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div>
      <h2>Danh sách công việc</h2>

      {loading && <p>Đang tải công việc...</p>}

      {!loading && error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && tasks.length === 0 && (
        <p>Chưa có công việc nào.</p>
      )}

      {!loading && !error && tasks.length > 0 && (
        <table
          width="100%"
          cellPadding="10"
          style={{ borderCollapse: "collapse" }}
        >
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th align="left">Tiêu đề</th>
              <th align="left">Dự án</th>
              <th align="left">Trạng thái</th>
              <th align="left">Ưu tiên</th>
              <th align="left">Deadline</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t) => (
              <tr key={t.T_ID} style={{ borderBottom: "1px solid #e5e7eb" }}>
                <td>{t.Title}</td>
                <td>{t.P_ID}</td>
                <td>{t.Status}</td>
                <td>{t.Priority}</td>
                <td>{t.Due_Date || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
