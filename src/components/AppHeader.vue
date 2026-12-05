<template>
  <nav
    class="navbar navbar-expand-lg navbar-dark bg-autumn shadow-sm sticky-top"
  >
    <div class="container">
      <router-link class="navbar-brand fw-bold fs-4" to="/">
        <i class="fas fa-book-reader me-2 text-autumn-cream"></i>Smart
        <span class="fst-italic text-autumn-cream">Library</span>
      </router-link>

      <div class="collapse navbar-collapse show">
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <router-link class="nav-link" to="/">Kho sách</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/my-borrows">
              <i class="fas fa-history me-1"></i>Sách đang mượn
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/about">Giới thiệu</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/contact">Liên hệ</router-link>
          </li>
          <li class="nav-item" v-if="auth.isStaff">
            <router-link class="nav-link text-warning fw-bold" to="/admin">
              <i class="fas fa-cogs me-1"></i>Quản trị Thư viện
            </router-link>
          </li>
        </ul>

        <ul class="navbar-nav ms-auto align-items-center">
          <!-- Chuông thông báo Realtime (hiện khi đã đăng nhập) -->
          <li class="nav-item" v-if="auth.isLoggedIn">
            <NotificationBell />
          </li>

          <!-- Biểu tượng Túi sách mượn -->
          <li class="nav-item me-3">
            <router-link
              class="nav-link position-relative text-white"
              to="/borrow-slip"
              title="Túi sách mượn"
            >
              <i class="fas fa-book-medical fa-lg"></i>
              <span class="ms-1 small">Túi mượn</span>
              <span
                v-if="borrowCount > 0"
                class="badge rounded-pill bg-warning text-dark ms-1"
              >
                {{ borrowCount }}
              </span>
            </router-link>
          </li>

          <!-- Chưa đăng nhập -->
          <template v-if="!auth.isLoggedIn">
            <li class="nav-item">
              <router-link class="nav-link" to="/login">Đăng nhập</router-link>
            </li>
            <li class="nav-item">
              <router-link
                class="btn btn-light btn-sm ms-2 fw-bold"
                style="color: #732f16"
                to="/register"
              >
                Đăng ký thẻ
              </router-link>
            </li>
          </template>

          <!-- Đã đăng nhập -->
          <template v-else>
            <li class="nav-item me-3 text-white">
              <span class="badge bg-warning text-dark me-2">
                <i class="fas fa-crown"></i> {{ auth.user.rank }} ({{
                  auth.user.points
                }}đ)
              </span>
              <router-link
                to="/profile"
                class="text-white text-decoration-none"
              >
                <img
                  :src="auth.user.avatar"
                  alt="avatar"
                  class="rounded-circle me-1 border"
                  width="30"
                  height="30"
                />
                <strong>{{ auth.user.name }}</strong>
              </router-link>
            </li>
            <li class="nav-item">
              <button
                @click="handleLogout"
                class="btn btn-outline-light btn-sm"
              >
                <i class="fas fa-sign-out-alt me-1"></i>Thoát
              </button>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useAuthStore } from "@/stores/auth.store";
import { useRouter } from "vue-router";
import NotificationBell from "@/components/NotificationBell.vue";

const auth = useAuthStore();
const router = useRouter();
const borrowCount = ref(0);

const updateBorrowCount = () => {
  const bag = JSON.parse(localStorage.getItem("borrow_bag") || "[]");
  borrowCount.value = bag.length;
};

onMounted(() => {
  updateBorrowCount();
  window.addEventListener("borrow-updated", updateBorrowCount);
});

onUnmounted(() => {
  window.removeEventListener("borrow-updated", updateBorrowCount);
});

const handleLogout = () => {
  auth.logout();
  router.push({ name: "login" });
};
</script>
