<template>
  <div class="detail-container" v-if="order">
    <router-link
      to="/"
      class="text-decoration-none fw-bold"
      style="color: #732f16"
      >← Quay lại trang chủ</router-link
    >
    <h3 class="mt-3 mb-4">Chi tiết đơn hàng #{{ order.id }}</h3>

    <div class="row text-muted mb-3">
      <div class="col-md-6">
        <p class="mb-1">
          <strong class="text-dark">Khách hàng:</strong> {{ order.billingName }}
        </p>
        <p class="mb-1">
          <strong class="text-dark">Số điện thoại:</strong> {{ order.phone }}
        </p>
        <p class="mb-1">
          <strong class="text-dark">Địa chỉ:</strong> {{ order.address }}
        </p>
      </div>
      <div class="col-md-6">
        <p class="mb-1">
          <strong class="text-dark">Ngày đặt:</strong> {{ order.createdAt }}
        </p>
        <p class="mb-1">
          <strong class="text-dark">Phương thức:</strong>
          {{ order.paymentMethod }}
        </p>
        <p class="mb-1">
          <strong class="text-dark">Ghi chú:</strong>
          {{ order.note || "Không có" }}
        </p>
      </div>
    </div>

    <div class="checkout-pink-box">
      <h6 class="fw-bold border-bottom pb-2 mb-3">Sản phẩm đã chọn</h6>
      <ul class="list-unstyled">
        <li
          v-for="(item, idx) in order.items"
          :key="item.id"
          class="d-flex justify-content-between mb-2"
        >
          <span
            ><strong style="color: #732f16">0{{ idx + 1 }}.</strong>
            {{ item.title }} (x{{ item.qty }})</span
          >
          <strong
            >{{ (item.price * item.qty).toLocaleString("vi-VN") }} VNĐ</strong
          >
        </li>
      </ul>
      <hr />
      <div class="d-flex justify-content-between mb-2">
        <span>Tạm tính</span>
        <span class="fw-bold text-success"
          >{{ order.subtotal.toLocaleString("vi-VN") }} VNĐ</span
        >
      </div>
      <div
        v-if="order.discount > 0"
        class="d-flex justify-content-between mb-2 text-danger"
      >
        <span>Giảm giá ({{ order.coupon }})</span>
        <span>- {{ order.discount.toLocaleString("vi-VN") }} VNĐ</span>
      </div>
      <div class="d-flex justify-content-between fw-bold fs-5">
        <span>Tổng cộng</span>
        <span class="text-success"
          >{{ order.total.toLocaleString("vi-VN") }} VNĐ</span
        >
      </div>
      <template>
        <div class="detail-container" v-if="slip">
          <router-link
            to="/my-borrows"
            class="text-decoration-none fw-bold"
            style="color: #732f16"
            >← Quay lại danh sách mượn</router-link
          >
          <h3 class="mt-3 mb-4">Chi tiết Phiếu mượn #{{ slip.id }}</h3>

          <div class="row text-muted mb-3">
            <div class="col-md-6">
              <p class="mb-1">
                <strong class="text-dark">Độc giả:</strong>
                {{ slip.readerName }}
              </p>
              <p class="mb-1">
                <strong class="text-dark">Số điện thoại:</strong>
                {{ slip.phone }}
              </p>
              <p class="mb-1">
                <strong class="text-dark">Hình thức nhận:</strong>
                {{ slip.pickupMethod }}
              </p>
            </div>
            <div class="col-md-6">
              <p class="mb-1">
                <strong class="text-dark">Ngày mượn:</strong>
                {{ slip.borrowDate }}
              </p>
              <p class="mb-1">
                <strong class="text-dark">Hạn trả:</strong>
                <span class="text-danger fw-bold">{{ slip.dueDate }}</span>
              </p>
              <p class="mb-1">
                <strong class="text-dark">Trạng thái:</strong> {{ slip.status }}
              </p>
            </div>
          </div>

          <div class="checkout-pink-box">
            <h6 class="fw-bold border-bottom pb-2 mb-3">
              Danh mục sách mượn ({{ slip.items.length }} cuốn)
            </h6>
            <ul class="list-unstyled mb-0">
              <li
                v-for="(item, idx) in slip.items"
                :key="item.id"
                class="d-flex justify-content-between mb-2"
              >
                <span
                  ><strong style="color: #732f16">0{{ idx + 1 }}.</strong>
                  {{ item.title }} — <i>{{ item.author }}</i></span
                >
                <span class="text-muted small">ISBN: {{ item.isbn }}</span>
              </li>
            </ul>
          </div>
        </div>
      </template>

      <script setup>
        import { ref, onMounted } from "vue";
        import { useRoute } from "vue-router";

        const route = useRoute();
        const slip = ref(null);

        onMounted(() => {
          const slips = JSON.parse(
            localStorage.getItem("borrow_slips") || "[]",
          );
          slip.value = slips.find(
            (s) => String(s.id) === String(route.params.id),
          );
        });
      </script>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const order = ref(null);

onMounted(() => {
  const orders = JSON.parse(localStorage.getItem("book_orders") || "[]");
  order.value = orders.find((o) => String(o.id) === String(route.params.id));
});
</script>
