<template>
  <div class="container mt-5 text-center">
    <h2 class="text-success fw-bold mb-3">📚 Đăng ký mượn sách thành công!</h2>
    <p class="text-muted">
      Phiếu mượn <strong v-if="slipId">#{{ slipId }}</strong> đã được ghi nhận.
      Bạn có thể theo dõi hạn trả trong mục <strong>Sách đang mượn</strong>.
    </p>
    <div class="mb-4">
      <router-link
        v-if="slipId"
        :to="`/slips/${slipId}`"
        class="btn btn-outline-dark btn-sm me-2"
      >
        Xem chi tiết phiếu #{{ slipId }}
      </router-link>
      <router-link to="/my-borrows" class="btn btn-autumn btn-sm"
        >Quản lý sách đang mượn</router-link
      >
    </div>

    <hr class="my-4" />
    <h4>Bạn cảm thấy thế nào về trải nghiệm tại Thư viện?</h4>

    <div
      class="card p-4 border-0 shadow-sm text-start mx-auto mt-4"
      style="max-width: 560px"
    >
      <form @submit.prevent="submitReview">
        <div class="mb-3">
          <label class="form-label fw-bold">Tên độc giả *</label>
          <input
            v-model="review.userName"
            type="text"
            class="form-control"
            required
          />
        </div>
        <div class="mb-3">
          <label class="form-label fw-bold">Mức độ hài lòng *</label>
          <select v-model.number="review.rating" class="form-select">
            <option :value="5">⭐⭐⭐⭐⭐ (5 Sao - Tuyệt vời)</option>
            <option :value="4">⭐⭐⭐⭐ (4 Sao - Rất tốt)</option>
            <option :value="3">⭐⭐⭐ (3 Sao - Bình thường)</option>
            <option :value="2">⭐⭐ (2 Sao - Tạm được)</option>
            <option :value="1">⭐ (1 Sao - Tệ)</option>
          </select>
        </div>
        <div class="mb-3">
          <label class="form-label fw-bold"
            >Chia sẻ cảm nhận về sách & dịch vụ thư viện *</label
          >
          <textarea
            v-model="review.comment"
            rows="3"
            class="form-control"
            placeholder="Sách có mới không, thủ tục mượn có nhanh không?..."
            required
          ></textarea>
        </div>
        <button type="submit" class="btn btn-autumn w-100">GỬI ĐÁNH GIÁ</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth.store";

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();
const slipId = route.query.slipId;

const review = reactive({
  userName: auth.user?.name || "",
  rating: 5,
  comment: "",
});

const submitReview = () => {
  const saved = JSON.parse(localStorage.getItem("book_reviews") || "[]");
  saved.unshift({
    id: Date.now(),
    userName: review.userName,
    rating: review.rating,
    comment: review.comment,
    date: new Date().toLocaleDateString("vi-VN"),
    bookTitle: slipId ? `Phiếu mượn #${slipId}` : "Độc giả SmartLibrary",
  });
  localStorage.setItem("book_reviews", JSON.stringify(saved));
  alert("Cảm ơn bạn đã để lại đánh giá!");
  router.push({ name: "about" });
};
</script>
