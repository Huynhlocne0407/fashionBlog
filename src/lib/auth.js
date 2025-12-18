import api from "./index";
const USER_API = "/user";

// Đăng nhập
export async function loginUser(email, password) {
  const res = await api.get(USER_API, { params: { email } });
    const user = res.data[0];

    if (!user || user.password !== password) {
        throw new Error("Email hoặc mật khẩu không chính xác.");
    }
  saveUser(user) 
  return user
}

// Đăng ký
export const registerUser = async ({ email, password, name }) => {
    const res = await api.get(USER_API, { params: { email } });

    if (res.data.length > 0) {
        throw new Error("Email đã tồn tại.");
    }

    const created = await api.post(USER_API, { email, password, name });
    saveUser(created.data)

    return created.data;
};

// Lưu user vào localStorage
export function saveUser(user) {
  localStorage.setItem('user', JSON.stringify(user))
  window.dispatchEvent(new Event('storage')) // Cập nhật các component đang lắng nghe
}

// Lấy user từ localStorage
export function getCurrentUser() {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

// Đăng xuất
export function logoutUser() {
  localStorage.removeItem('user')
  window.dispatchEvent(new Event('storage')) // Cập nhật các component đang lắng nghe
}

// Cập nhật thông tin người dùng
export const updateUser = (id, data) => api.patch(`${USER_API}/${id}`, data).then((res) => {
    const updatedUser = res.data;
    saveUser(updatedUser);
    return updatedUser;
});


