<template> 
<nav class="navbar navbar-expand-sm navbar-light bg-white border-bottom py-3 shadow-sm  " >
    <div class="container">
      <a class="navbar-brand" href="#">
        
      <!--  <p>POW POW </p>  -->
      <RouterLink to="/" ><img src="/image/logo2.png" alt="Logo" style="width: 100px" /> </RouterLink> 
      </a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#collapsibleNavbar"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="collapsibleNavbar">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <a class="nav-link text-dark fw-bold" href="#">BÀI VIẾT</a>
          </li>
          <li class="nav-item">
            <a class="nav-link text-dark fw-bold" href="#">THỜI TRANG</a>
          </li>
          <li class="nav-item">
            <a class="nav-link text-dark fw-bold" href="#">VIDEO</a>
          </li>
          <li class="nav-item">
            <a class="nav-link text-dark fw-bold" href="#">TIN MỚI</a>
          </li>
          <li class="nav-item dropdown text-dark fw-bold">
            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
              <i class="fa-solid fa-user"></i> TÀI KHOẢN
            </a>
            <ul class="dropdown-menu">
              <li v-if="!user">
                <RouterLink class="dropdown-item" to="/login">ĐĂNG NHẬP</RouterLink>
              </li>
              <li v-else>
                <button class="dropdown-item" @click="handleLogout">ĐĂNG XUẤT</button>
                <RouterLink class="dropdown-item" to="/thongtin">THÔNG TIN TÀI KHOẢN</RouterLink>
              </li>
            </ul>
          </li>
        </ul>

        <!-- Search and Post Button -->
        <div class="d-flex align-items-center gap-2">
          <form class="position-relative" role="search">
            <input
              class="form-control rounded-pill ps-4 pe-5 shadow-sm"
              type="search"
              placeholder="Tìm kiếm..."
              aria-label="Search"
              v-model="searchQuery"
              style="background-color: #f8f9fa"
            />
            <i class="fa fa-search position-absolute" style="right: 20px; color: gray"></i>
          </form>
          <button
              v-if="isLoggedIn"
              class="btn btn-dark rounded-pill px-4 shadow-sm"
              data-bs-toggle="modal"
              data-bs-target="#postModal"
              @click="prepareForm()"
            >
              + Đăng Bài
          </button>
          <button
              v-else
              class="btn btn-dark rounded-pill px-4 shadow-sm"
              @click="router.push('/login')"
            >
              + Đăng Bài
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import router from '@/router'
import { ref, computed, watch } from 'vue'
import { getCurrentUser, logoutUser } from '@/lib/auth.js'
import { RouterLink } from 'vue-router'

// Tìm kiếm (local cho ô input)
const searchQuery = ref('')
watch(searchQuery, (q) => {
  window.dispatchEvent(new CustomEvent('global-search', { detail: q }))
})

// Trạng thái user cho menu
const user = ref(getCurrentUser())
const isLoggedIn = computed(() => !!user.value)

function handleLogout() {
  logoutUser()
  user.value = null
  router.push('/login')
}

// Chuẩn bị form đăng bài ở HomeView trước khi mở modal
function prepareForm() {
  window.dispatchEvent(new CustomEvent('prepare-post-form'))
}

</script>