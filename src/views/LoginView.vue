<template>
  <div class="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
    <div class="row w-100 shadow-lg rounded-4 overflow-hidden" style="max-width: 1000px; background:#DDDDDD">
      <!-- Bên trái: Form -->
      <div class="col-md-6 p-5 d-flex flex-column justify-content-center">
        <h4 class="fw-bold mb-4 text-center">{{ isLogin ? 'Đăng nhập' : 'Đăng ký' }}</h4>

        <div v-if="!isLogin" class="mb-3">
          <input
            v-model="fullName"
            type="text"
            class="form-control rounded-pill px-4 py-2"
            placeholder="Họ và tên"
          />
        </div>

        <div class="mb-3">
          <input
            v-model="email"
            type="email"
            class="form-control rounded-pill px-4 py-2"
            placeholder="Email"
          />
        </div>

        <div class="mb-3">
          <input
            v-model="password"
            type="password"
            class="form-control rounded-pill px-4 py-2"
            placeholder="Mật khẩu"
          />
        </div>

        <!-- Xác nhận mật khẩu -->
        <div v-if="!isLogin" class="mb-3">
          <input
            v-model="confirmPassword"
            type="password"
            class="form-control rounded-pill px-4 py-2"
            placeholder="Xác nhận mật khẩu"
          />
        </div> 
 
       <button class="btn btn-dark rounded-pill w-100 py-2 mb-3" @click="handleAction">
          {{ isLogin ? 'Đăng nhập' : 'Đăng ký' }}
        </button> 
      <!--  <button @click="dangNhap">Đăng nhập</button> --> 
        <p class="text-center text-muted small">
          {{ isLogin ? 'Chưa có tài khoản?' : 'Đã có tài khoản?' }}
          <a href="#" class="fw-bold text-decoration-none text-dark" @click.prevent="toggleForm">
            {{ isLogin ? 'Đăng ký' : 'Đăng nhập' }}
          </a>
        </p>
      </div>

      <!-- Bên phải: Hình ảnh -->
      <div class="col-md-6 p-0 d-none d-md-block position-relative">
        <img
          src="https://laforce.vn/wp-content/uploads/2023/06/phong-cach-thoi-trang-nam-dep.jpg"
          alt="Ảnh thời trang"
          class="img-fluid h-100 w-100 object-fit-cover"
        />
        <div class="position-absolute top-0 start-0 w-100 h-100" style="background-color: rgba(0,0,0,0.1);"></div>
        <div class="position-absolute text-white text-center px-4" style="bottom: 40px; width: 100%;">
          <h5 class="fw-bold mb-2">Thời trang là thứ bạn mua,<br />Phong cách là điều bạn chọn</h5>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const API_URL = 'http://localhost:3000/user'
import { ref } from 'vue'
import { loginUser, registerUser, saveUser } from '@/lib/auth.js'
import { useRouter } from 'vue-router'  


const isLogin = ref(true)
const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const router = useRouter()

// hàm xử lý đăng nhập
async function handleAction() {
  if (isLogin.value) {
    // Đăng nhập
    try {
      const user = await loginUser(email.value, password.value)
      saveUser(user)
      router.push('/')
    } catch (error) {
      alert(error.message)
    }
  } else {
    // Đăng ký
    if (password.value !== confirmPassword.value) {
      alert('Mật khẩu xác nhận không khớp!')
      return
    }
    try {
      await registerUser({ email: email.value, password: password.value, name: fullName.value })
      alert('Đăng ký thành công! Vui lòng đăng nhập.')
      isLogin.value = true
    } catch (error) {
      alert(error.message)
    }
  }
}

function toggleForm() {
  isLogin.value = !isLogin.value
}
</script>

<style scoped>
.object-fit-cover {
  object-fit: cover;
}

</style>
