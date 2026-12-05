<template>
  <div class="dropdown me-3 position-relative">
    <button
      class="btn btn-link text-white position-relative p-0 text-decoration-none"
      @click="toggleDropdown"
      title="Thông báo thư viện"
    >
      <i class="fas fa-bell fa-lg"></i>
      <span
        v-if="unreadCount > 0"
        class="badge rounded-pill bg-danger position-absolute top-0 start-100 translate-middle"
      >
        {{ unreadCount }}
      </span>
    </button>

    <div
      v-if="isOpen"
      class="dropdown-menu dropdown-menu-end show shadow border-0 p-0 mt-2"
      style="
        width: 340px;
        max-height: 400px;
        overflow-y: auto;
        right: 0;
        left: auto;
      "
    >
      <div
        class="p-3 bg-autumn text-white d-flex justify-content-between align-items-center"
      >
        <strong class="small">Thông báo Thư viện</strong>
        <button
          @click="markAllRead"
          class="btn btn-link text-autumn-cream btn-sm p-0 small"
        >
          Đánh dấu đã đọc
        </button>
      </div>

      <div
        v-if="notifications.length === 0"
        class="p-4 text-center text-muted small"
      >
        Chưa có thông báo mới nào.
      </div>

      <div
        v-for="item in notifications"
        :key="item._id || item.id"
        class="p-3 border-bottom small"
        :class="!item.isRead ? 'bg-light' : ''"
      >
        <div class="d-flex justify-content-between">
          <strong class="text-dark">
            <i
              class="fas me-1"
              :class="
                item.type === 'available'
                  ? 'fa-book text-success'
                  : 'fa-clock text-warning'
              "
            ></i>
            {{ item.title }}
          </strong>
        </div>
        <p class="mb-1 text-secondary mt-1">{{ item.message }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useAuthStore } from "@/stores/auth.store";
import socket from "@/services/socket.service";
import createApiClient from "@/services/api.service";

const auth = useAuthStore();
const api = createApiClient("/api/realtime");
const isOpen = ref(false);
const notifications = ref([]);

const unreadCount = computed(
  () => notifications.value.filter((n) => !n.isRead).length,
);

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

// Tự động kiểm tra sách sắp hết hạn trong phiếu mượn local
const checkDueSoonBooks = () => {
  const slips = JSON.parse(localStorage.getItem("borrow_slips") || "[]");
  slips.forEach((slip) => {
    if (slip.status === "Đang mượn") {
      notifications.value.unshift({
        id: `due_${slip.id}`,
        type: "due_soon",
        title: `Nhắc nhở hạn trả Phiếu #${slip.id}`,
        message: `Phiếu mượn gồm ${slip.items.length} cuốn có hạn trả vào ngày ${slip.dueDate}. Vui lòng trả đúng hạn để nhận +10 điểm/cuốn!`,
        isRead: false,
      });
    }
  });
};

onMounted(async () => {
  if (!auth.isLoggedIn) return;

  try {
    const dbNotifs = await api.get("/notifications");
    notifications.value = dbNotifs.data;
  } catch (err) {
    console.log(err);
  }

  checkDueSoonBooks();

  socket.on("new_notification", (notif) => {
    notifications.value.unshift(notif);
  });
});

const markAllRead = async () => {
  notifications.value.forEach((n) => (n.isRead = true));
  try {
    await api.put("/notifications/read-all");
  } catch (err) {}
};
</script>
