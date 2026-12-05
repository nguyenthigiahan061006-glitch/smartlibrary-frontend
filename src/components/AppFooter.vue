<template>
  <footer class="bg-autumn text-white pt-5 pb-4 mt-5">
    <div class="container">
      <div class="row">
        <div class="col-md-4 mb-4">
          <h4 class="fw-bold">
            Smart <span class="fst-italic text-autumn-cream">Library</span> —
            Thư Viện Văn Học Thông Minh
          </h4>
          <p class="small text-light mt-3">
            Nơi mỗi trang sách sưởi ấm tâm hồn bạn. Kho tàng văn học tuyển chọn,
            bảo quản cẩn thận và hỗ trợ mượn trả trực tuyến tiện lợi.
          </p>
        </div>

        <div class="col-md-4 mb-4">
          <h5 class="text-autumn-cream">Thông tin liên hệ</h5>
          <ul class="list-unstyled small mt-3">
            <li class="mb-2">
              <i class="fas fa-map-marker-alt me-2"></i>Khu II, Đ. 3 Tháng 2,
              Xuân Khánh, Ninh Kiều, Cần Thơ
            </li>
            <li class="mb-2">
              <i class="fas fa-clock me-2"></i>Thứ 2 – Thứ 6: 08:00 – 20:30 | T7
              – CN: 09:00 – 21:00
            </li>
            <li>
              <i class="fas fa-envelope me-2"></i>hanb2410665@student.ctu.edu.vn
            </li>
          </ul>
        </div>

        <div class="col-md-4 mb-4">
          <h5 class="text-autumn-cream">Đăng ký nhận thông báo sách mới</h5>
          <form @submit.prevent="handleSubscribe" class="mt-3">
            <div class="input-group">
              <input
                v-model="subEmail"
                type="email"
                class="form-control"
                placeholder="Nhập email của bạn..."
                required
              />
              <button class="btn btn-warning fw-bold" type="submit">
                Đăng ký
              </button>
            </div>
          </form>
        </div>
      </div>
      <hr class="border-light opacity-25" />
      <p class="text-center small mb-0 text-autumn-cream">
        © 2026 Smart Library - Thư Viện Văn Học Thông Minh. All rights reserved.
      </p>
    </div>
  </footer>
</template>

<script setup>
import { ref } from "vue";

const subEmail = ref("");
const handleSubscribe = () => {
  alert(
    `Cảm ơn ${subEmail.value} đã đăng ký nhận thông báo sách mới từ Smart Library - Thư Viện Văn Học Thông Minh!`,
  );
  subEmail.value = "";
};
</script>
