import { useEffect, useState } from "react";
import { mockTaskService } from "../../services/mockTask.service";

export default function TaskDetail({ taskId }) {
  const [task, setTask] = useState(null);
  const [reports, setReports] = useState([]);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const t = await mockTaskService.getTaskById(taskId);
    const r = await mockTaskService.getReportsByTask(taskId);
    setTask(t.data);
    setReports(r.data || []);
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [taskId]);

  const addReport = async () => {
    if (!content.trim()) return;
    await mockTaskService.createReport(taskId, content, "A_CURRENT");
    setContent("");
    load();
  };

  if (loading) return <p>Đang tải...</p>;
  if (!task) return <p>Không tìm thấy công việc</p>;

  return (
    <div>
      <h2>{task.Title}</h2>
      <p>{task.Description}</p>

      <h3>Báo cáo công việc</h3>
      <ul>
        {reports.map((r) => (
          <li key={r.TR_ID}>
            {r.Content} – {r.Created_At}
          </li>
        ))}
      </ul>

      <textarea
        placeholder="Nhập báo cáo..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <br />
      <button onClick={addReport}>Gửi báo cáo</button>
    </div>
  );
}
