<template>
  <div class="container mt-5">
    <h3 class="fw-bold mb-4" style="color: #732f16">
      <i class="fas fa-file-signature me-2"></i>Lập Phiếu Mượn Sách
    </h3>

    <div v-if="bag.length === 0" class="alert alert-warning text-center py-4">
      Túi sách mượn của bạn đang trống.
      <router-link to="/">Quay lại kho sách để chọn sách!</router-link>
    </div>

    <form v-else @submit.prevent="submitBorrowSlip" class="row g-4">
      <div class="col-lg-7">
        <div class="card p-4 border-0 shadow-sm">
          <h5 class="fw-bold mb-3">Thông tin Độc giả & Thời hạn mượn</h5>
          <div class="mb-3">
            <label class="form-label">Họ và tên độc giả *</label>
            <input
              v-model="form.readerName"
              type="text"
              class="form-control"
              required
            />
          </div>
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label">Số điện thoại *</label>
              <input
                v-model="form.phone"
                type="text"
                class="form-control"
                required
              />
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label">Email nhận thông báo hạn trả *</label>
              <input
                v-model="form.email"
                type="email"
                class="form-control"
                required
              />
            </div>
          </div>

          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold text-primary"
                >Thời hạn mượn *</label
              >
              <select v-model.number="form.borrowDays" class="form-select">
                <option :value="7">7 ngày</option>
                <option :value="14">14 ngày (Tiêu chuẩn)</option>
                <option :value="30">30 ngày (Thành viên Bạc/Vàng)</option>
              </select>
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold text-danger"
                >Ngày hẹn trả dự kiến</label
              >
              <input
                :value="dueDatePreview"
                type="text"
                class="form-control bg-light fw-bold"
                readonly
              />
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label">Hình thức nhận sách</label>
            <select v-model="form.pickupMethod" class="form-select">
              <option value="Nhận trực tiếp tại quầy Thư viện">
                Nhận trực tiếp tại quầy Thư viện
              </option>
              <option value="Giao sách tận nơi (Khu vực Ninh Kiều)">
                Giao sách tận nơi (Khu vực Ninh Kiều)
              </option>
            </select>
          </div>

          <div class="mb-3" v-if="form.pickupMethod.includes('Giao')">
            <label class="form-label">Địa chỉ nhận sách *</label>
            <input
              v-model="form.address"
              type="text"
              class="form-control"
              placeholder="Nhập địa chỉ..."
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Ghi chú cho Thủ thư</label>
            <input
              v-model="form.note"
              type="text"
              class="form-control"
              placeholder="Ví dụ: Ghé nhận lúc 14h chiều..."
            />
          </div>
        </div>
      </div>

      <div class="col-lg-5">
        <div class="checkout-pink-box shadow-sm">
          <h5 class="fw-bold border-bottom pb-2 mb-3">
            Danh sách sách đăng ký mượn ({{ bag.length }}/5)
          </h5>
          <ul class="list-unstyled">
            <li
              v-for="(item, idx) in bag"
              :key="item.id"
              class="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom"
            >
              <div>
                <strong>0{{ idx + 1 }}.</strong> {{ item.title }}
                <div class="small text-muted">
                  Tác giả: {{ item.author }} | ISBN: {{ item.isbn }}
                </div>
              </div>
              <button
                type="button"
                @click="removeItem(item.id)"
                class="btn btn-outline-danger btn-sm"
              >
                Gỡ
              </button>
            </li>
          </ul>

          <div class="alert alert-info small mt-3">
            <i class="fas fa-info-circle me-1"></i>
            <strong>Quy định thư viện:</strong> Trả sách đúng hạn được cộng
            <strong>+10 điểm/cuốn</strong>. Quá hạn tính phí bảo trì
            <strong>5.000đ/ngày/cuốn</strong>.
          </div>

          <button type="submit" class="btn btn-autumn w-100 py-2 mt-2">
            XÁC NHẬN MƯỢN SÁCH
          </button>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from "vue";
import { useAuthStore } from "@/stores/auth.store";
import { useRouter } from "vue-router";

const auth = useAuthStore();
const router = useRouter();

const bag = ref(JSON.parse(localStorage.getItem("borrow_bag") || "[]"));

const form = reactive({
  readerName: auth.user?.name || "",
  phone: auth.user?.phone || "",
  email: auth.user?.email || "",
  address: auth.user?.address || "Nhận tại Thư viện",
  borrowDays: 14,
  pickupMethod: "Nhận trực tiếp tại quầy Thư viện",
  note: "",
});

const dueDatePreview = computed(() => {
  const date = new Date();
  date.setDate(date.getDate() + form.borrowDays);
  return date.toLocaleDateString("vi-VN");
});

const removeItem = (id) => {
  bag.value = bag.value.filter((i) => i.id !== id);
  localStorage.setItem("borrow_bag", JSON.stringify(bag.value));
  window.dispatchEvent(new Event("borrow-updated"));
};

const submitBorrowSlip = () => {
  const slips = JSON.parse(localStorage.getItem("borrow_slips") || "[]");
  const borrowDate = new Date();
  const dueDate = new Date();
  dueDate.setDate(borrowDate.getDate() + form.borrowDays);

  const newSlip = {
    id: Math.floor(1000 + Math.random() * 9000),
    ...form,
    items: bag.value,
    borrowDate: borrowDate.toLocaleDateString("vi-VN"),
    dueDate: dueDate.toLocaleDateString("vi-VN"),
    renewCount: 0,
    status: "Đang mượn",
  };

  slips.unshift(newSlip);
  localStorage.setItem("borrow_slips", JSON.stringify(slips));
  localStorage.removeItem("borrow_bag");
  window.dispatchEvent(new Event("borrow-updated"));
  router.push({ name: "thankyou", query: { slipId: newSlip.id } });
};
</script>
