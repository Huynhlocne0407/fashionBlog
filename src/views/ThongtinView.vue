<template>
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-md-8 col-lg-6">
        <div class="bg-white p-5 shadow rounded-4">
          <h2 class="text-center fw-bold text-uppercase mb-4">Thông tin cá nhân</h2>

          <!-- Avatar -->
          <div class="text-center mb-4">
            <img
              :src="profile.avatar || 'https://via.placeholder.com/120'"
              alt="avatar"
              class="rounded-circle mb-2"
              width="120"
              height="120"
            />
            <input type="file" class="form-control w-75 mx-auto mt-2" @change="uploadAvatar" />
          </div>

          <!-- Form -->
          <form @submit.prevent="saveProfile">
            <div class="mb-3">
              <label class="form-label fw-semibold">Họ và tên</label>
              <input
                type="text"
                class="form-control border-0 border-bottom rounded-0"
                placeholder="Nguyễn Thị A"
                v-model="profile.name"
              />
            </div>

            <div class="mb-3">
              <label class="form-label fw-semibold">Email</label>
              <input
                type="email"
                class="form-control border-0 border-bottom rounded-0"
                placeholder="email@example.com"
                v-model="profile.email"
              />
            </div>

            <button type="submit" class="btn btn-dark w-100 rounded-pill py-2 mt-3">
              Lưu Thay Đổi
            </button>

          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getCurrentUser, updateUser, saveUser } from '@/lib/auth.js'

const profile = ref({
  name: '',
  email: '',
  avatar: ''
})
const currentUserId = ref(null)

onMounted(() => {
  const user = getCurrentUser()
  if (user) {
    currentUserId.value = user.id || user._id || null
    profile.value.name = user.name || ''
    profile.value.email = user.email || ''
    // Nếu user có avatar thì gán thêm
    profile.value.avatar = user.avatar || ''
  }
})

const saveProfile = async () => {
  try {
    if (currentUserId.value != null) {
      await updateUser(currentUserId.value, { ...profile.value })
      alert('Đã lưu thông tin thành công!')
    } else {
      // Fallback: lưu tạm vào localStorage khi thiếu id
      saveUser({ ...getCurrentUser(), ...profile.value })
      alert('Đã lưu thông tin cục bộ!')
    }
  } catch (e) {
    // Fallback khi API lỗi
    saveUser({ ...getCurrentUser(), ...profile.value })
    alert('Không thể lưu lên server. Đã lưu tạm vào máy của bạn!')
  }
}

const uploadAvatar = (event) => {
  const file = event.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    profile.value.avatar = reader.result // base64 DataURL → hiển thị và lưu bền
  }
  reader.readAsDataURL(file)
}
</script>

<style scoped>
/* Phong cách tối giản mang hơi hướng tạp chí */
input,
textarea {
  background-color: transparent;
  border-color: #ccc;
  font-family: 'Helvetica Neue', sans-serif;
}

label {
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #333;
}

textarea::placeholder,
input::placeholder {
  color: #aaa;
  font-style: italic;
}
</style>
