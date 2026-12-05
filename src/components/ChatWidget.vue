<template>
  <div
    v-if="auth.isLoggedIn && !auth.isStaff"
    class="position-fixed bottom-0 end-0 m-4"
    style="z-index: 1050"
  >
    <!-- Nút mở bong bóng chat -->
    <button
      v-if="!isOpen"
      @click="openChat"
      class="btn btn-autumn rounded-pill shadow-lg px-4 py-3 d-flex align-items-center"
    >
      <i class="fas fa-comments fa-lg me-2 text-autumn-cream"></i>
      <span>Hỗ trợ Thủ thư</span>
    </button>

    <!-- Khung cửa sổ Chat -->
    <div
      v-else
      class="card shadow-lg border-0"
      style="width: 350px; border-radius: 14px; overflow: hidden"
    >
      <div
        class="card-header bg-autumn text-white d-flex justify-content-between align-items-center py-3"
      >
        <div>
          <i class="fas fa-headset me-2 text-autumn-cream"></i>
          <strong>Tư vấn Trực tuyến</strong>
        </div>
        <button @click="isOpen = false" class="btn btn-sm text-white p-0">
          <i class="fas fa-times fa-lg"></i>
        </button>
      </div>

      <div
        ref="msgBox"
        class="card-body bg-light"
        style="height: 300px; overflow-y: auto"
      >
        <div
          v-if="messages.length === 0"
          class="text-center text-muted small mt-5"
        >
          Xin chào <strong>{{ auth.user.name }}</strong
          >! Bạn cần Thủ thư hỗ trợ tìm sách hay gia hạn phiếu mượn?
        </div>

        <div
          v-for="(m, idx) in messages"
          :key="idx"
          class="mb-2 d-flex flex-column"
          :class="
            m.senderRole === 'user' ? 'align-items-end' : 'align-items-start'
          "
        >
          <small class="text-muted" style="font-size: 11px">{{
            m.senderName
          }}</small>
          <div
            class="px-3 py-2 rounded-3 small"
            :class="
              m.senderRole === 'user'
                ? 'bg-autumn text-white'
                : 'bg-white border text-dark'
            "
            style="max-width: 80%"
          >
            {{ m.content }}
          </div>
        </div>
      </div>

      <form
        @submit.prevent="sendMessage"
        class="card-footer bg-white p-2 d-flex gap-2"
      >
        <input
          v-model="newText"
          type="text"
          class="form-control form-control-sm"
          placeholder="Nhập tin nhắn..."
          required
        />
        <button type="submit" class="btn btn-autumn btn-sm px-3">
          <i class="fas fa-paper-plane"></i>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted } from "vue";
import { useAuthStore } from "@/stores/auth.store";
import socket from "@/services/socket.service";
import createApiClient from "@/services/api.service";

const auth = useAuthStore();
const api = createApiClient("/api/realtime");
const isOpen = ref(false);
const messages = ref([]);
const newText = ref("");
const msgBox = ref(null);

const scrollToBottom = async () => {
  await nextTick();
  if (msgBox.value) msgBox.value.scrollTop = msgBox.value.scrollHeight;
};

const openChat = async () => {
  isOpen.value = true;
  try {
    const res = await api.get(`/chat/messages/${auth.user._id}`);
    messages.value = res.data;
    scrollToBottom();
  } catch (err) {}
};

onMounted(() => {
  socket.on("receive_message", (msg) => {
    if (msg.roomId === auth.user?._id) {
      messages.value.push(msg);
      scrollToBottom();
    }
  });
});

const sendMessage = () => {
  if (!newText.value.trim()) return;
  socket.emit("send_message", {
    roomId: auth.user._id,
    roomUserName: auth.user.name,
    senderId: auth.user._id,
    senderName: auth.user.name,
    senderRole: "user",
    content: newText.value,
  });
  newText.value = "";
};
</script>
