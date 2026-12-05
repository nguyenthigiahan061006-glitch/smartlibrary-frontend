<template>
  <div class="container mt-5">
    <h3 class="fw-bold mb-4" style="color: #732f16">
      <i class="fas fa-book-reader me-2"></i>Lịch sử & Sách đang mượn
    </h3>

    <div
      v-if="slips.length === 0"
      class="alert alert-secondary text-center py-4"
    >
      Bạn chưa có phiếu mượn sách nào.
      <router-link to="/">Khám phá kho sách ngay!</router-link>
    </div>

    <div
      v-for="slip in slips"
      :key="slip.id"
      class="card mb-4 border-0 shadow-sm"
    >
      <div
        class="card-header bg-white d-flex justify-content-between align-items-center py-3"
      >
        <div>
          <strong class="fs-5" style="color: #732f16"
            >Phiếu mượn #{{ slip.id }}</strong
          >
          <span
            class="ms-3 badge"
            :class="slip.status === 'Đang mượn' ? 'bg-primary' : 'bg-success'"
          >
            {{ slip.status }}
          </span>
        </div>
        <div class="small text-muted">
          Ngày mượn: <strong>{{ slip.borrowDate }}</strong> | Hạn trả:
          <strong class="text-danger">{{ slip.dueDate }}</strong> (Đã gia hạn:
          {{ slip.renewCount }}/2)
        </div>
      </div>

      <div class="card-body">
        <ul class="list-group list-group-flush mb-3">
          <li
            v-for="book in slip.items"
            :key="book.id"
            class="list-group-item d-flex justify-content-between px-0"
          >
            <span
              ><i class="fas fa-book text-muted me-2"></i
              ><strong>{{ book.title }}</strong> — {{ book.author }}</span
            >
            <span class="text-muted small">ISBN: {{ book.isbn }}</span>
          </li>
        </ul>

        <div class="d-flex justify-content-between align-items-center">
          <router-link
            :to="`/slips/${slip.id}`"
            class="btn btn-outline-dark btn-sm"
          >
            Xem chi tiết phiếu
          </router-link>

          <div v-if="slip.status === 'Đang mượn'">
            <button
              @click="renewSlip(slip)"
              :disabled="slip.renewCount >= 2"
              class="btn btn-warning btn-sm fw-bold me-2"
            >
              <i class="fas fa-clock me-1"></i> Gia hạn (+7 ngày)
            </button>
            <button
              @click="returnSlip(slip)"
              class="btn btn-success btn-sm fw-bold"
            >
              <i class="fas fa-undo-alt me-1"></i> Trả sách
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const slips = ref([]);

onMounted(() => {
  slips.value = JSON.parse(localStorage.getItem("borrow_slips") || "[]");
});

const saveSlips = () => {
  localStorage.setItem("borrow_slips", JSON.stringify(slips.value));
};

const renewSlip = (slip) => {
  if (slip.renewCount >= 2) return;
  slip.renewCount += 1;
  const parts = slip.dueDate.split("/");
  const currentDue = new Date(parts[2], parts[1] - 1, parts[0]);
  currentDue.setDate(currentDue.getDate() + 7);
  slip.dueDate = currentDue.toLocaleDateString("vi-VN");
  saveSlips();
  alert(
    `Gia hạn thành công! Hạn trả mới của phiếu #${slip.id} là ${slip.dueDate}.`,
  );
};

const returnSlip = (slip) => {
  if (confirm(`Xác nhận hoàn trả toàn bộ sách thuộc phiếu #${slip.id}?`)) {
    slip.status = "Đã trả đúng hạn";
    saveSlips();
    alert(
      `Trả sách thành công! Bạn được cộng +${slip.items.length * 10} điểm uy tín.`,
    );
  }
};
</script>
