import api from './index'
const POST_API = '/post'

// Lấy tất cả bài viết
export async function fetchPosts() {
  const res = await api.get(POST_API)
  return res.data
}

// Lấy bài viết theo ID
export async function fetchPostById(id) {
  const res = await api.get(`${POST_API}/${id}`)
  return res.data
}

// Tạo bài viết mới
export async function createPost(postData) {
  const res = await api.post(POST_API, postData)
  return res.data
}

// Cập nhật bài viết
export async function updatePost(id, partialData) {
  const res = await api.patch(`${POST_API}/${id}`, partialData)
  return res.data
}

// Xóa bài viết
export async function deletePost(id) {
  const res = await api.delete(`${POST_API}/${id}`)
  return res.data
}
