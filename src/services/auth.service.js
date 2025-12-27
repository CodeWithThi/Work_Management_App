// src/services/auth.service.js
import apiClient from "./apiClient";

/**
 * =========================
 * LOGIN
 * POST /auth/login
 * =========================
 */
export async function login(username, password) {
  try {
    const res = await apiClient.post("/auth/login", {
      username,
      password,
    });

    // apiClient trả object an toàn khi lỗi
    if (res.ok === false) {
      return {
        ok: false,
        message: res.message || "Đăng nhập thất bại",
      };
    }

    const data = res.data?.data;
    const accessToken = data?.tokens?.accessToken;
    const user = data?.user;

    if (!accessToken || !user) {
      return {
        ok: false,
        message: "Phản hồi đăng nhập không hợp lệ",
      };
    }

    // lưu token
    localStorage.setItem("accessToken", accessToken);

    return {
      ok: true,
      user,
      roleName: user.Role?.R_Name || null,
    };
  } catch (err) {
    console.log(err);
    // tuyệt đối không throw
    return {
      ok: false,
      message: "Không thể kết nối server",
    };
  }
}

/**
 * =========================
 * GET CURRENT USER
 * GET /auth/me
 * =========================
 */
export async function getMe() {
  try {
    const res = await apiClient.get("/auth/me");

    if (res.ok === false) {
      return {
        ok: false,
        message: res.message || "Không xác thực được người dùng",
      };
    }

    const user = res.data?.data;

    if (!user) {
      return {
        ok: false,
        message: "Dữ liệu user không hợp lệ",
      };
    }

    return {
      ok: true,
      user,
      roleName: user.Role?.R_Name || null,
    };
  } catch (err) {
    console.log(err);
    return {
      ok: false,
      message: "Không thể lấy thông tin người dùng",
    };
  }
}

/**
 * =========================
 * CHANGE PASSWORD
 * POST /auth/change-password
 * =========================
 */
export async function changePassword(oldPassword, newPassword) {
  try {
    const res = await apiClient.post("/auth/change-password", {
      oldPassword,
      newPassword,
    });

    if (res.ok === false) {
      return {
        ok: false,
        message: res.message || "Đổi mật khẩu thất bại",
      };
    }

    return {
      ok: true,
      data: res.data?.data || null,
    };
  } catch (err) {
    console.log(err);
    return {
      ok: false,
      message: "Không thể đổi mật khẩu",
    };
  }
}
