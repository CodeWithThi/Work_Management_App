/**
 * MOCK PROJECT SERVICE
 * ❌ Không gọi backend
 * ✅ Promise-based
 * ✅ Field name giống Prisma
 */

const projects = [
  {
    P_ID: "P_001",
    P_Name: "Website LMS",
    Description: "Xây dựng hệ thống LMS",
    Status: "active",
    Start_Date: "2024-01-01",
    End_Date: "2024-06-30",
    Created_At: "2024-01-01",
  },
  {
    P_ID: "P_002",
    P_Name: "Internal Tool",
    Description: "Tool quản lý nội bộ",
    Status: "planning",
    Start_Date: "2024-03-01",
    End_Date: null,
    Created_At: "2024-02-20",
  },
];

export const mockProjectService = {
  getProjects() {
    return Promise.resolve({
      ok: true,
      data: projects,
    });
  },

  getProjectById(P_ID) {
    const project = projects.find((p) => p.P_ID === P_ID);
    return Promise.resolve({
      ok: !!project,
      data: project || null,
    });
  },

  createProject(payload) {
    const newProject = {
      P_ID: "P_" + Date.now(),
      Created_At: new Date().toISOString(),
      Status: "active",
      ...payload,
    };

    projects.push(newProject);

    return Promise.resolve({
      ok: true,
      data: newProject,
    });
  },
};
