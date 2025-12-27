import "./dashboard.css";

export default function LeaderDashboard() {
  return (
    <div className="dashboard">
      {/* PAGE TITLE */}
      <div className="dashboard-header">
        <h1>Leader Dashboard</h1>
        <p>Quản lý công việc phòng ban của bạn</p>
      </div>

      {/* KPI CARDS */}
      <div className="kpi-grid">
        <KpiCard title="Tổng công việc" value={42} />
        <KpiCard title="Đang thực hiện" value={18} />
        <KpiCard title="Hoàn thành" value={20} />
        <KpiCard danger title="Trễ hạn" value={4} />
      </div>

      {/* MAIN CONTENT */}
      <div className="dashboard-grid">
        {/* TASK TABLE */}
        <div className="card">
          <h3>Công việc phòng ban</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Tên công việc</th>
                <th>Người thực hiện</th>
                <th>Deadline</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Chuẩn bị giáo án</td>
                <td>Nguyễn Văn A</td>
                <td>20/12/2024</td>
                <td>
                  <span className="badge doing">Đang làm</span>
                </td>
              </tr>
              <tr>
                <td>Báo cáo tuần</td>
                <td>Trần Thị B</td>
                <td>15/12/2024</td>
                <td>
                  <span className="badge late">Trễ hạn</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* PROJECT LIST */}
        <div className="card">
          <h3>Dự án phụ trách</h3>
          <ul className="project-list">
            <li>
              <strong>Website trung tâm</strong>
              <span>75%</span>
            </li>
            <li>
              <strong>Hệ thống LMS</strong>
              <span>40%</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, danger }) {
  return (
    <div className={`kpi-card ${danger ? "danger" : ""}`}>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}
