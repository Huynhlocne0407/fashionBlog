<template>
 <div class="bg-light">
  <!-- Navbar -->
  


  <!-- Main Post Cards -->
  <!-- Carousel -->
  <div class=" mt-4">
    <div id="carouselExample" class="carousel slide shadow-sm rounded" data-bs-ride="carousel">
      <div class="carousel-inner">
        <div class="carousel-item active">
          <img src="/image/anhslide1.jpg" class="d-block w-100 rounded" alt="Slide 1" />
        </div>
        <div class="carousel-item">
          <img src="/image/anhslide2.jpg" class="d-block w-100 rounded" alt="Slide 2" />
        </div>
        <div class="carousel-item">
          <img src="/image/anhslide3.jpg" class="d-block w-100 rounded" alt="Slide 3" />
        </div>
      </div>
      <button
        class="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span class="carousel-control-prev-icon"></span>
      </button>
      <button
        class="carousel-control-next"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span class="carousel-control-next-icon"></span>
      </button>
    </div>
    </div>
    <hr>
      <h3 class="container m-5  "> CÁC XU HƯỚNG THỜI TRANG</h3>
  <div class="container mt-5">
    <div class="row row-cols-1 row-cols-md-2 row-cols-md-3 g-4">
      <div class="col" v-for="post in filteredPosts" :key="post.id">
        
        <div class="card h-100 border-0">
          <img :src="post.image" class="card-img-top rounded-0 post-image" :alt="post.alt" />
          <div class="card-body px-0 m-2">
            <!-- Thể loại -->
            <span class="text-uppercase text-muted small fw-semibold">
              {{ post.category || 'XU HƯỚNG THỜI TRANG' }}
            </span>
            <!-- Tiêu đề -->
            <h5 class="card-title mt-2 fw-bold limit-2-lines-title">{{ post.title }}</h5>
            <!-- Mô tả -->
            <p class="card-text small text-muted limit-2-lines">{{ post.description }}</p>
            <!-- Tag + Like -->
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-secondary">#Thời Trang</span>

                <div class="d-flex gap-2 align-items-center">
                  <i class="bi bi-heart text-danger"></i>
                  <span>{{ Array.isArray(post.comments) ? post.comments.length : 0 }} lượt thích</span>
                </div>
            </div>
            <!-- Nút hành động -->
            <div class="d-flex justify-content-end gap-2">
              <button class="btn btn-sm btn-primary" @click="goToPost(post.id)">Đọc thêm</button>
              <button
                v-if="isLoggedIn && post.authorEmail === user?.email"
                class="btn btn-sm btn-outline-primary"
                @click="editPostById(post.id)"
              >Sửa</button>
              <button
                v-if="isLoggedIn && post.authorEmail === user?.email"
                class="btn btn-sm btn-outline-danger"
                @click="deletePostById(post.id)"  
              >Xóa</button>
            </div>
            <!-- Nút hiện/ẩn form bình luận -->
            <button
                  v-if="isLoggedIn"
                  class="btn btn-sm btn-outline-secondary mb-2"
                  @click="toggleCommentFormById(post.id)"
                >
                  {{ showCommentForm[getIndexById(post.id)] ? 'Ẩn bình luận' : 'Bình luận' }}
            </button>
            <button
                  v-else
                  class="btn btn-sm btn-outline-secondary mb-2"
                  @click="router.push('/login')"
                >
                  Bình luận
            </button>
                  <div v-if="isLoggedIn && showCommentForm[getIndexById(post.id)]" class="mb-3">
                  <!-- ... -->
            </div>

      <!-- Form bình luận -->
      <div v-if="showCommentForm[getIndexById(post.id)]" class="mb-3">
        <input
          v-model="commentInputs[getIndexById(post.id)].name"
          type="text"
          class="form-control form-control-sm mb-2"
          placeholder="Tên của bạn"
        />
        <textarea
          v-model="commentInputs[getIndexById(post.id)].text"
          class="form-control form-control-sm mb-2"
          rows="2"
          placeholder="Nhập nội dung bình luận..."
        ></textarea>
        <button class="btn btn-sm btn-primary float-end" @click="addCommentById(post.id)">Gửi</button>
      </div>

      <!-- Hiển thị bình luận -->
      <div v-if="post.comments && post.comments.length" class="mt-3">
        <h6 class="fw-bold">Bình luận:</h6>
        <div
          v-for="(cmt, cIndex) in post.comments"
          :key="cIndex"
          class="p-2 mb-2 border rounded bg-light"
        >
          <strong>{{ cmt.name }}</strong>: {{ cmt.text }}
          <div class="text-muted small">{{ cmt.time }}</div>
        </div>
      </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
  <!-- Modal: Post Form -->
  <div
    class="modal fade"
    id="postModal"
    tabindex="-1"
    aria-labelledby="postModalLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="postModalLabel">{{ editingIndex !== null ? 'Chỉnh sửa Bài Viết' : 'Đăng Bài Mới' }}</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <div class="mb-3">
            <label class="form-label ">Tiêu đề</label>
            <input v-model="newPost.title" type="text" class="form-control limit-2-lines-title " placeholder="Nhập tiêu đề bài viết" />
          </div>
          <div class="mb-3">
            <label class="form-label">Nội dung</label>
            <textarea v-model="newPost.description" class="form-control limit-2-lines" rows="4" placeholder="Nhập nội dung bài viết"></textarea>
          </div>
          <div class="mb-3">
            <label class="form-label">Hình ảnh minh họa (URL)</label>
            <input v-model="newPost.image" type="text" class="form-control " placeholder="/image/abc.jpg" />
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
          <button type="button" class="btn btn-success" @click="saveAndClose">Lưu</button>
        </div>
      </div>
    </div>
  </div>
<!-- Modal xem chi tiết bài viết -->
<div class="modal fade" id="readMoreModal" tabindex="-1" aria-labelledby="readMoreModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="readMoreModalLabel">{{ selectedPost?.title || 'Chi tiết bài viết' }}</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Đóng"></button>
      </div>
      <div class="modal-body">
        <img :src="selectedPost?.image" class="img-fluid rounded mb-3" :alt="selectedPost?.alt || 'Ảnh bài viết'" />
        <p><strong>Thể loại:</strong> {{ selectedPost?.category || 'Thời trang' }}</p>
        <p>{{ selectedPost?.description }}</p>
        <p class="mt-2 text-muted">
          Đây là phần mở rộng chi tiết bài viết. Bạn có thể bổ sung thêm thông tin ở đây nếu cần.
        </p>

        <!-- Hiển thị bình luận -->
        <div v-if="selectedPost?.comments?.length" class="mt-4">
          <h6 class="fw-bold">Bình luận:</h6>
          <div
            v-for="(cmt, cIndex) in selectedPost.comments"
            :key="cIndex"
            class="p-2 mb-2 border rounded bg-light"
          >
            <strong>{{ cmt.name }}</strong>: {{ cmt.text }}
            <div class="text-muted small">{{ cmt.time }}</div>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
      </div>
    </div>
  </div>
</div>



<!-- Modal: Đọc thêm bài viết -->
<div
  class="modal fade"
  id="readMoreModal"
  tabindex="-1"
  aria-labelledby="readMoreModalLabel"
  aria-hidden="true"
>
  <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="readMoreModalLabel">
          {{ selectedPost?.title || 'Chi tiết bài viết' }}
        </h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Đóng"></button>
      </div>
      <div class="modal-body">
        <img
          :src="selectedPost?.image"
          class="img-fluid mb-3 rounded"
          :alt="selectedPost?.alt || 'Ảnh bài viết'"
        />
        <p><strong>Thể loại:</strong> {{ selectedPost?.category || 'Thời trang' }}</p>
        <p>{{ selectedPost?.description }}</p>

        <!-- Nội dung chi tiết thêm -->
        <p class="mt-3 text-muted">
          Đây là nội dung mở rộng của bài viết. Bạn có thể thêm nhiều mô tả hơn ở đây nếu muốn.
        </p>

        <!-- Hiển thị bình luận -->
        <div v-if="selectedPost?.comments?.length" class="mt-4">
          <h6 class="fw-bold">Bình luận:</h6>
          <div
            v-for="(cmt, cIndex) in selectedPost.comments"
            :key="cIndex"
            class="p-2 mb-2 border rounded bg-light"
          >
            <strong>{{ cmt.name }}</strong>: {{ cmt.text }}
            <div class="text-muted small">{{ cmt.time }}</div>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
      </div>
    </div>
  </div>
</div>


</template>



<script setup>

// Import router và các hàm hỗ trợ
import router from '@/router'
import { ref, computed, onMounted, watch } from 'vue'
import { getCurrentUser, logoutUser } from '@/lib/auth.js'
import { RouterLink } from 'vue-router'
import { fetchPosts as apiFetchPosts, createPost as apiCreatePost, updatePost as apiUpdatePost, deletePost as apiDeletePost } from '@/lib/posts.js'

// Hàm xử lý đăng xuất
function handleLogout() {
  logoutUser() // Gọi hàm logout
  user.value = null // Xóa thông tin user hiện tại
  router.push('/login') // Chuyển hướng về trang login
}

// Biến reactive lưu thông tin user
const user = ref(getCurrentUser())
// computed xác định trạng thái đăng nhập
const isLoggedIn = computed(() => !!user.value)

// Khi component mount
onMounted(async () => {
  // Lấy lại thông tin user
  user.value = getCurrentUser()

  // Lắng nghe sự kiện storage → nếu tab khác logout thì cập nhật lại user
  window.addEventListener('storage', () => {
    user.value = getCurrentUser()
  })

  // Thử tải danh sách bài viết từ API
  try {
    const serverPosts = await apiFetchPosts()
    posts.value = Array.isArray(serverPosts) ? serverPosts : [] // Chỉ gán nếu là mảng
    savePostsToStorage() // Lưu vào localStorage
  } catch (err) {
    // Nếu lỗi, lấy từ localStorage
    const storedPostsJson = localStorage.getItem('posts')
    if (storedPostsJson) {
      try {
        posts.value = JSON.parse(storedPostsJson)
      } catch (_) {
        // Nếu parse lỗi → tạo mới trong localStorage
        localStorage.setItem('posts', JSON.stringify(posts.value))
      }
    } else {
      // Nếu chưa có → lưu mảng hiện tại vào localStorage
      localStorage.setItem('posts', JSON.stringify(posts.value))
    }
  }
})


// Danh sách bài viết mẫu khi chưa có dữ liệu API
const posts = ref([
  {
    id: '1',
    title: 'Thời trang nam dẫn đầu xu hướng tại Việt Nam',
    image: '/image/img1.jpg',
    alt: 'Pilates 1',
    description: 'Kiên Phạm là một fashion blogger nổi bật, với phong cách độc đáo.',
  },
  {
    id: '2',
    title: 'Phong cách unisex của Kelbin Lei',
    image: '/image/im2.jpg',
    alt: 'Pilates 2',
    description: 'Kelbin Lei nổi bật với phong cách thời trang phá cách, không ngại thử nghiệm.',
  },
  {
    id: '3',
    title: 'Kris Nhi - Fashion Blogger đầy cuốn hút',
    image: '/image/img4.jpg',
    alt: 'Pilates 3',
    description: 'Kris Nhi ghi dấu với gu thẩm mỹ độc đáo và thần thái tự tin.',
  }
])

// Tìm kiếm và lọc bài viết để dùng cho v-for
const searchQuery = ref('')
const filteredPosts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return posts.value
  return posts.value.filter((p) => {
    const t = (p.title || '').toLowerCase()
    const d = (p.description || '').toLowerCase()
    return t.includes(q) || d.includes(q)
  })
})

// Lưu posts vào localStorage
function savePostsToStorage() {
  localStorage.setItem('posts', JSON.stringify(posts.value))
}

// Biến lưu bài viết mới hoặc đang chỉnh sửa
const newPost = ref({ title: '', description: '', image: '', comments: [], alt: '' })
// Index bài viết đang chỉnh sửa
const editingIndex = ref(null)



// Chuẩn bị form tạo mới bài viết
function prepareForm() {
  newPost.value = { title: '', description: '', image: '', comments: [], alt: '' }
  editingIndex.value = null
}

// Lưu bài viết (thêm hoặc sửa)
async function saveAndClose() {
  // Kiểm tra nhập tiêu đề & nội dung
  if (!newPost.value.title || !newPost.value.description) {
    alert('Vui lòng nhập tiêu đề và nội dung.')
    return
  }

  if (editingIndex.value !== null) {
    // Nếu đang chỉnh sửa bài viết
    const existing = posts.value[editingIndex.value]
    const payload = { ...existing, ...newPost.value }
    try {
      if (existing?.id != null) {
        // Cập nhật qua API
        const updated = await apiUpdatePost(existing.id, payload)
        posts.value[editingIndex.value] = updated
      } else {
        // Nếu không có id → chỉ cập nhật local
        posts.value[editingIndex.value] = payload
      }
    } catch (_) {
      // Nếu lỗi API → fallback local
      posts.value[editingIndex.value] = payload
    }
    editingIndex.value = null
  } else {
    // Nếu là tạo mới bài viết
    const payload = { ...newPost.value, authorEmail: user.value?.email, comments: newPost.value.comments || [] }
    try {
      const created = await apiCreatePost(payload)
      posts.value.push(created)
    } catch (_) {
      // Nếu lỗi API → tạo local với id tạm thời
      posts.value.push({ id: Date.now().toString(), ...payload })
    }
  }

  // Đóng modal
  const modal = bootstrap.Modal.getInstance(document.getElementById('postModal'))
  if (modal) modal.hide()
  savePostsToStorage()
}

// Điều hướng đến trang chi tiết bài viết
  function goToPost(idOrIndex){
  let id = null
  const idxById = getIndexById(idOrIndex)
  if (idxById !== -1) {
    id = posts.value[idxById]?.id
  } else if (typeof idOrIndex === 'number' && posts.value[idOrIndex]) {
    id = posts.value[idOrIndex].id
  } else if (typeof idOrIndex === 'string' || typeof idOrIndex === 'number') {
    id = idOrIndex
  }
    if (!id) {
      router.push({ name: 'blogs' })
      return
    }
    router.push({ name: 'blog', params: { id: String(id) } })
}

// Chỉnh sửa bài viết theo index
function editPost(index) {
  newPost.value = { ...posts.value[index] }
  editingIndex.value = index
  const modal = new bootstrap.Modal(document.getElementById('postModal'))
  modal.show()
}

// Lấy index bài viết theo id
function getIndexById(id) {
  return posts.value.findIndex(p => String(p.id) === String(id))
}

// Chỉnh sửa bài viết theo id
function editPostById(id) {
  const idx = getIndexById(id)
  if (idx === -1) return
  editPost(idx)
}

// Xóa bài viết theo index
async function deletePost(index) {
  if (!confirm('Bạn có chắc muốn xóa bài viết này?')) return
  const post = posts.value[index]
  try {
    if (post?.id != null) {
      await apiDeletePost(post.id)
    }
  } catch (_) {
    // Nếu lỗi API → vẫn xóa local
  }
  posts.value.splice(index, 1)
  savePostsToStorage()
}

// Xóa bài viết theo id
function deletePostById(id) {
  const idx = getIndexById(id)
  if (idx === -1) return
  deletePost(idx)
}

// Mảng trạng thái hiển thị form bình luận cho từng bài
const showCommentForm = ref([])
// Mảng lưu dữ liệu input bình luận cho từng bài
const commentInputs = ref([])

// Đồng bộ số phần tử mảng form và input khi số lượng bài viết thay đổi
watch(
  () => posts.value.length,
  (len) => {
    showCommentForm.value = Array.from({ length: len }, () => false)
    commentInputs.value = Array.from({ length: len }, () => ({ name: '', text: '' }))
  },
  { immediate: true }
)

// Toggle form bình luận theo index
function toggleCommentForm(index) {
  showCommentForm.value[index] = !showCommentForm.value[index]
}

// Toggle form bình luận theo id
function toggleCommentFormById(id) {
  const idx = getIndexById(id)
  if (idx === -1) return
  toggleCommentForm(idx)
}

// Thêm bình luận vào bài viết theo index
async function addComment(index) {
  const comment = commentInputs.value[index]
  // Kiểm tra nhập tên và nội dung
  if (!comment.name.trim() || !comment.text.trim()) {
    alert('Vui lòng nhập tên và nội dung bình luận.')
    return
  }

  // Nếu chưa có mảng comments → tạo mới
  if (!posts.value[index].comments) {
    posts.value[index].comments = []
  }

  // Thêm comment vào bài viết
  posts.value[index].comments.push({
    name: comment.name,
    text: comment.text,
    time: new Date().toLocaleString()
  })

  // Reset form và đóng form
  commentInputs.value[index] = { name: '', text: '' }
  showCommentForm.value[index] = false

  // Cập nhật lên server nếu có id
  try {
    const post = posts.value[index]
    if (post?.id != null) {
      const updated = await apiUpdatePost(post.id, { comments: post.comments })
      if (updated && Array.isArray(updated.comments)) {
        posts.value[index].comments = updated.comments
      }
    }
  } catch (_) {
    // Bỏ qua lỗi API
  }

  savePostsToStorage()
}

// Thêm bình luận theo id
function addCommentById(id) {
  const idx = getIndexById(id)
  if (idx === -1) return
  addComment(idx)
}

// B
// iến lưu bài viết được chọn để xem chi tiết
const selectedPost = ref(null)

</script>


<style scoped>
.custom-logo {
  margin-left: -30px; 
}

.card-title {
  font-size: 1rem;
}
.card-text {
  font-size: 0.875rem;
}
.nav-link:hover {
  text-decoration: underline;
}
.carousel-inner img {
  height: 550px;
  object-fit: cover;
}
.card:hover {
  transform: scale(1.02);
  transition: transform 0.2s ease-in-out;
}
.post-image {
  width: 100%;
  height: 220px;
  object-fit: cover;
}
.container.mt-5 {
  margin-bottom: 80px;
}
footer {
  font-size: 0.95rem;
}
/* Giới hạn số dòng cho tiêu đề và mô tả */
.limit-2-lines-title,
.limit-2-lines {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}

.limit-2-lines-title {
  /* Standard + WebKit clamp */
  line-clamp: 2;
  -webkit-line-clamp: 2;
  line-height: 1.25rem;
  max-height: calc(1.25rem * 2);
}

.limit-2-lines {
  /* Standard + WebKit clamp */
  line-clamp: 2;
  -webkit-line-clamp: 2;
  line-height: 1.125rem;
  max-height: calc(1.125rem * 2);
}
</style>
