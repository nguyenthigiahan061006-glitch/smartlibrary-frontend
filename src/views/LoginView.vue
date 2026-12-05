<template>
  <section class="autumn-auth-section">
    <div class="autumn-auth-card">
      <div class="autumn-auth-side">
        <div>
          <i class="fas fa-book-reader fa-2x text-autumn-cream"></i>
          <h3>
            Smart <span class="fst-italic text-autumn-cream">Library</span>
          </h3>
          <p class="fw-bold text-autumn-cream mb-2">
            Thư Viện Văn Học Thông Minh
          </p>
          <p class="small">
            Chào mừng bạn đến với không gian tri thức trực tuyến. Đăng nhập để
            mượn sách, theo dõi hạn trả và tích điểm nâng hạng thành viên.
          </p>
        </div>
        <div class="autumn-auth-quote">
          “Một cuốn sách hay là người bạn đồng hành dịu dàng nhất trên hành
          trình khám phá tri thức.”
        </div>
      </div>

      <div class="autumn-auth-form-panel">
        <h3 class="fw-bold" style="color: #732f16">Đăng nhập</h3>
        <p class="text-muted small mb-4">
          Nhập thông tin tài khoản độc giả của bạn
        </p>

        <div v-if="errorMsg" class="alert alert-danger">{{ errorMsg }}</div>

        <Form @submit="handleLogin" :validation-schema="schema">
          <div class="mb-3">
            <label class="form-label fw-bold">Email</label>
            <Field
              name="email"
              type="email"
              class="form-control"
              placeholder="Nhập email..."
            />
            <ErrorMessage name="email" class="error-feedback" />
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold">Mật khẩu</label>
            <Field
              name="password"
              type="password"
              class="form-control"
              placeholder="Nhập mật khẩu..."
            />
            <ErrorMessage name="password" class="error-feedback" />
          </div>

          <button class="btn btn-autumn w-100 py-2" :disabled="loading">
            {{ loading ? "Đang đăng nhập..." : "Đăng nhập" }}
          </button>
        </Form>

        <p class="text-center mt-3 mb-0 small">
          Chưa có tài khoản?
          <router-link to="/register" style="color: #732f16" class="fw-bold"
            >Đăng ký ngay</router-link
          >
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import { Form, Field, ErrorMessage } from "vee-validate";
import * as yup from "yup";
import { useAuthStore } from "@/stores/auth.store";
import { useRouter } from "vue-router";

const auth = useAuthStore();
const router = useRouter();
const errorMsg = ref("");
const loading = ref(false);

const schema = yup.object({
  email: yup
    .string()
    .required("Vui lòng nhập email")
    .email("Email không hợp lệ"),
  password: yup.string().required("Vui lòng nhập mật khẩu"),
});

const handleLogin = async (values) => {
  try {
    loading.value = true;
    errorMsg.value = "";
    await auth.login(values);
    router.push(auth.isStaff ? { name: "admin.dashboard" } : { name: "home" });
  } catch (err) {
    errorMsg.value =
      err.response?.data?.message || "Email hoặc mật khẩu không chính xác!";
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
@import "@/assets/form.css";
</style>
