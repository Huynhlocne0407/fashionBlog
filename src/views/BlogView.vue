<template>
  <div class="container mt-4">
    <div class="row g-4">
      <div class="col-lg-8">
        <div v-if="showAll">
          <h2 class="mb-3">Tất cả bài viết</h2>
          <div class="row row-cols-1 row-cols-md-2 g-4">
            <div class="col" v-for="p in posts" :key="p.id">
              <div class="card h-100 border-0">
                <img v-if="p.image" :src="p.image" class="card-img-top" :alt="p.alt || p.title" style="height:200px;object-fit:cover;" />
                <div class="card-body px-0">
                  <h5 class="card-title">{{ p.title }}</h5>
                  <p class="card-text small text-muted">{{ p.description }}</p>
                  <button class="btn btn-sm btn-primary" @click="openPost(p.id)">Xem chi tiết</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-else>
          <h2>{{ blog?.title }}</h2>
          <p><strong>Tác giả:</strong> {{ blog?.author || blog?.authorEmail || 'Ẩn danh' }}</p>
          <img v-if="blog?.image" :src="blog.image" class="img-fluid rounded mb-3" :alt="blog?.alt" />
          <p>{{ blog?.description || blog?.content }}</p>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="recent-widget">
          <h4 class="fw-bold mb-3">Bài viết gần đây</h4>
          <div v-for="rp in recentPosts" :key="rp.id" class="d-flex gap-3 align-items-start mb-3 recent-item">
            <img v-if="rp.image" :src="rp.image" class="rounded" style="width:110px;height:80px;object-fit:cover;" :alt="rp.alt || rp.title" />
            <div class="flex-grow-1">
              <a href="#" class="text-decoration-none text-dark fw-semibold" @click.prevent="openPost(rp.id)">{{ rp.title }}</a>
              <div class="text-muted small">{{ formatDate(rp.createdAt) }} — {{ formatViews(rp.views) }} Lượt xem</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { ref, onMounted, computed } from 'vue'
import { fetchPosts, fetchPostById } from '@/lib/posts.js'

const route = useRoute()
const router = useRouter()
const blog = ref({ title: 'Không tìm thấy bài viết' })
const posts = ref([])
const showAll = ref(false)

onMounted(async () => {
  const id = route.params.id
  showAll.value = !id
  try {
    // luôn cố lấy danh sách để có dữ liệu cho sidebar
    if (!posts.value.length) {
      posts.value = await fetchPosts()
    }
  } catch (_) {
    posts.value = JSON.parse(localStorage.getItem('posts') || '[]')
  }

  if (!id) return
  try {
    const data = await fetchPostById(id)
    blog.value = data || { title: 'Không tìm thấy bài viết' }
  } catch (e) {
    const ls = JSON.parse(localStorage.getItem('posts') || '[]')
    blog.value = ls.find(p => String(p.id) === String(id)) || { title: 'Không tìm thấy bài viết' }
  }
})

function openPost(id) {
  router.push({ name: 'blog', params: { id: String(id) } })
}


const recentPosts = computed(() => {
  const arr = Array.isArray(posts.value) ? posts.value : []
  // Loại trừ bài đang xem nếu có
  const currentId = route.params.id
  const filtered = currentId ? arr.filter(p => String(p.id) !== String(currentId)) : arr
  return filtered.slice(0, 6)
})

function formatDate(input) {
  const d = input ? new Date(input) : new Date()
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  return `${day} tháng ${month}`
}

function formatViews(n) {
  const num = typeof n === 'number' ? n : Math.floor(Math.random() * 900) + 100
  return num.toLocaleString('vi-VN')
}
</script>
