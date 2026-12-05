<template>
  <div class="d-flex flex-column min-vh-100">
    <AppHeader />
    <main class="flex-grow-1">
      <router-view />
    </main>
    <ChatWidget />
    <AppFooter />
  </div>
</template>

<script setup>
import { watchEffect } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
import ChatWidget from "@/components/ChatWidget.vue";
import { useAuthStore } from "@/stores/auth.store";
import socket from "@/services/socket.service";

const auth = useAuthStore();

watchEffect(() => {
  if (auth.isLoggedIn && auth.user?._id) {
    if (!socket.connected) socket.connect();
    socket.emit("join_user_room", auth.user._id);
    if (auth.isStaff) {
      socket.emit("join_admin_room");
    }
  } else if (socket.connected) {
    socket.disconnect();
  }
});
</script>
