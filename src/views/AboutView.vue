<template>
  <div class="container mt-5">
    <div class="row align-items-center mb-5">
      <div class="col-md-6">
        <span class="text-uppercase fw-bold" style="color: #732f16"
          >Về Smart Library - Thư Viện Văn Học Thông Minh</span
        >
        <h2 class="fw-bold mt-2 mb-3">
          Nơi mỗi trang sách sưởi ấm tâm hồn bạn
        </h2>
        <p class="text-muted">
          Smart Library - Thư Viện Văn Học Thông Minh được xây dựng bởi nhóm
          sinh viên với mong muốn kết nối độc giả và lan tỏa giá trị văn học đến
          với mọi người.
        </p>
      </div>
      <div class="col-md-6">
        <div class="mb-3">
          <div class="d-flex justify-content-between fw-bold">
            <span>Tuyển chọn tinh hoa văn học</span><span>95%</span>
          </div>
          <div class="progress" style="height: 10px">
            <div class="progress-bar bg-autumn" style="width: 95%"></div>
          </div>
        </div>
        <div class="mb-3">
          <div class="d-flex justify-content-between fw-bold">
            <span>Không gian đọc thông minh</span><span>85%</span>
          </div>
          <div class="progress" style="height: 10px">
            <div class="progress-bar bg-autumn" style="width: 85%"></div>
          </div>
        </div>
        <div class="mb-3">
          <div class="d-flex justify-content-between fw-bold">
            <span>Hỗ trợ mượn – trả nhanh chóng</span><span>90%</span>
          </div>
          <div class="progress" style="height: 10px">
            <div class="progress-bar bg-autumn" style="width: 90%"></div>
          </div>
        </div>
      </div>
    </div>

    <hr class="my-5" />

    <div class="text-center mb-4">
      <span class="text-uppercase fw-bold" style="color: #732f16"
        >Đánh giá từ độc giả</span
      >
      <h3 class="fw-bold">Các độc giả nói gì về Smart Library</h3>
    </div>

    <div class="row g-4">
      <div v-for="rev in reviews" :key="rev.id" class="col-md-6">
        <div class="card p-4 border-0 shadow-sm h-100">
          <div class="d-flex align-items-center mb-3">
            <img
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
              width="55"
              height="55"
              class="rounded-circle me-3"
            />
            <div>
              <h6 class="mb-0 fw-bold">{{ rev.userName }}</h6>
              <small class="text-muted"
                >Ngày: {{ rev.date }} —
                <i>Đã mượn: {{ rev.bookTitle }}</i></small
              >
            </div>
          </div>
          <div class="text-warning mb-2">
            <i v-for="n in rev.rating" :key="n" class="fas fa-star"></i>
          </div>
          <p class="fst-italic mb-0">"{{ rev.comment }}"</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { reviewsData } from "@/data/mockBooks";

const reviews = ref([...reviewsData]);

onMounted(() => {
  const saved = JSON.parse(localStorage.getItem("book_reviews") || "[]");
  if (saved.length > 0) {
    reviews.value = [...saved, ...reviewsData];
  }
});
</script>
