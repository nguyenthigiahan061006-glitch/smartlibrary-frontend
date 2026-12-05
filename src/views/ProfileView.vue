<template>
  <div class="container mt-4">
    <div class="row">
      <!-- Cột trái: Thông tin cá nhân -->
      <div class="col-md-6 mb-4">
        <div class="card shadow-sm p-4">
          <h4 class="mb-3 text-primary">Hồ sơ cá nhân</h4>
          <div class="text-center mb-3">
            <img
              :src="form.avatar"
              class="rounded-circle border"
              width="100"
              height="100"
            />
            <div class="mt-2">
              <span class="badge bg-info text-dark me-2"
                >Vai trò: {{ auth.user.role.toUpperCase() }}</span
              >
              <span class="badge bg-warning text-dark"
                >Hạng: {{ auth.user.rank }} ({{ auth.user.points }} điểm)</span
              >
            </div>
          </div>

          <form @submit.prevent="updateInfo">
            <div class="mb-3">
              <label class="form-label">Họ tên</label>
              <input
                v-model="form.name"
                type="text"
                class="form-control"
                required
              />
            </div>
            <div class="mb-3">
              <label class="form-label">Link Ảnh đại diện (URL)</label>
              <input v-model="form.avatar" type="text" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Số điện thoại</label>
              <input v-model="form.phone" type="text" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Địa chỉ</label>
              <input v-model="form.address" type="text" class="form-control" />
            </div>
            <button class="btn btn-primary">Lưu thay đổi</button>
          </form>
        </div>
      </div>

      <!-- Cột phải: Đổi mật khẩu -->
      <div class="col-md-6 mb-4">
        <div class="card shadow-sm p-4">
          <h4 class="mb-3 text-danger">Đổi mật khẩu</h4>
          <form @submit.prevent="handleChangePassword">
            <div class="mb-3">
              <label class="form-label">Mật khẩu hiện tại</label>
              <input
                v-model="pwd.oldPassword"
                type="password"
                class="form-control"
                required
              />
            </div>
            <div class="mb-3">
              <label class="form-label">Mật khẩu mới (tối thiểu 6 ký tự)</label>
              <input
                v-model="pwd.newPassword"
                type="password"
                class="form-control"
                minlength="6"
                required
              />
            </div>
            <button class="btn btn-danger">Cập nhật mật khẩu</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { useAuthStore } from "@/stores/auth.store";
import AuthService from "@/services/auth.service";

const auth = useAuthStore();

const form = reactive({
  name: auth.user.name,
  avatar: auth.user.avatar,
  phone: auth.user.phone,
  address: auth.user.address,
});

const pwd = reactive({
  oldPassword: "",
  newPassword: "",
});

const updateInfo = async () => {
  try {
    const res = await AuthService.updateProfile(form);
    auth.updateUserLocal(res.user);
    alert(res.message);
  } catch (err) {
    alert(err.response?.data?.message || "Lỗi cập nhật");
  }
};

const handleChangePassword = async () => {
  try {
    const res = await AuthService.changePassword(pwd);
    alert(res.message);
    pwd.oldPassword = "";
    pwd.newPassword = "";
  } catch (err) {
    alert(err.response?.data?.message || "Lỗi đổi mật khẩu");
  }
};
</script>
