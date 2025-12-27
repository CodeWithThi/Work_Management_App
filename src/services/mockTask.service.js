/**
 * MOCK TASK + TASK_REPORT SERVICE
 * ❌ Không gọi backend
 * ✅ Match Prisma field name
 * ✅ Promise-based
 */

const tasks = [
  {
    T_ID: "T_001",
    Title: "Thiết kế UI Dashboard",
    Description: "Làm layout dashboard",
    Status: "open",
    Priority: "high",
    P_ID: "P_001",
    Assignee_ID: "A_101",
    Created_At: "2024-03-01",
    Due_Date: "2024-03-15",
  },
  {
    T_ID: "T_002",
    Title: "Setup Backend",
    Description: "Init Express + Prisma",
    Status: "in_progress",
    Priority: "medium",
    P_ID: "P_001",
    Assignee_ID: "A_102",
    Created_At: "2024-03-02",
    Due_Date: "2024-03-20",
  },
];

const taskReports = [
  {
    TR_ID: "TR_001",
    T_ID: "T_001",
    Content: "Đã hoàn thành layout chính",
    Created_By: "A_101",
    Created_At: "2024-03-05",
  },
];

export const mockTaskService = {
  getTasks() {
    return Promise.resolve({
      ok: true,
      data: tasks,
    });
  },

  getTasksByProject(P_ID) {
    return Promise.resolve({
      ok: true,
      data: tasks.filter((t) => t.P_ID === P_ID),
    });
  },

  getTaskById(T_ID) {
    const task = tasks.find((t) => t.T_ID === T_ID);
    return Promise.resolve({
      ok: !!task,
      data: task || null,
    });
  },

  createTask(payload) {
    const newTask = {
      T_ID: "T_" + Date.now(),
      Status: "open",
      Created_At: new Date().toISOString(),
      ...payload,
    };

    tasks.push(newTask);

    return Promise.resolve({
      ok: true,
      data: newTask,
    });
  },

  /**
   * TASK REPORT
   */
  getReportsByTask(T_ID) {
    return Promise.resolve({
      ok: true,
      data: taskReports.filter((r) => r.T_ID === T_ID),
    });
  },

  createReport(T_ID, content, createdBy) {
    const report = {
      TR_ID: "TR_" + Date.now(),
      T_ID,
      Content: content,
      Created_By: createdBy,
      Created_At: new Date().toISOString(),
    };

    taskReports.push(report);

    return Promise.resolve({
      ok: true,
      data: report,
    });
  },
};
