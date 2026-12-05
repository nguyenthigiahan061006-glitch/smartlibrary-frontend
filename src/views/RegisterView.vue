<template>
  <section class="autumn-auth-section">
    <div class="autumn-auth-card" style="max-width: 940px">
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
            Trở thành thành viên của Smart Library để đăng ký mượn sách trực
            tuyến, theo dõi hạn trả và tích điểm nâng hạng độc giả.
          </p>
        </div>
        <div class="autumn-auth-quote">
          “Đọc sách là cách để sống thêm hàng ngàn cuộc đời khác nhau.”
        </div>
      </div>

      <div class="autumn-auth-form-panel">
        <h3 class="fw-bold" style="color: #732f16">Đăng ký thẻ độc giả</h3>
        <p class="text-muted small mb-4">
          Tạo tài khoản mới chỉ trong vài bước
        </p>

        <div v-if="errorMsg" class="alert alert-danger">{{ errorMsg }}</div>

        <Form @submit="handleRegister" :validation-schema="schema">
          <div class="row">
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Họ và tên (*)</label>
              <Field
                name="name"
                type="text"
                class="form-control"
                placeholder="Nhập họ tên..."
              />
              <ErrorMessage name="name" class="error-feedback" />
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Email (*)</label>
              <Field
                name="email"
                type="email"
                class="form-control"
                placeholder="email@example.com"
              />
              <ErrorMessage name="email" class="error-feedback" />
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Số điện thoại</label>
              <Field
                name="phone"
                type="text"
                class="form-control"
                placeholder="09xx xxx xxx"
              />
              <ErrorMessage name="phone" class="error-feedback" />
            </div>
            <div class="col-md-6 mb-3">
              <label class="form-label fw-bold">Mật khẩu (*)</label>
              <Field
                name="password"
                type="password"
                class="form-control"
                placeholder="Nhập mật khẩu..."
              />
              <ErrorMessage name="password" class="error-feedback" />
            </div>
          </div>

          <button class="btn btn-autumn w-100 py-2 mt-2" :disabled="loading">
            {{ loading ? "Đang tạo tài khoản..." : "Tạo tài khoản" }}
          </button>
        </Form>

        <p class="text-center mt-3 mb-0 small">
          Đã có tài khoản?
          <router-link to="/login" style="color: #732f16" class="fw-bold"
            >Đăng nhập ngay</router-link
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
  name: yup.string().required("Họ tên là bắt buộc").min(2, "Tối thiểu 2 ký tự"),
  email: yup.string().required("Email là bắt buộc").email("Email không hợp lệ"),
  phone: yup
    .string()
    .matches(/((09|03|07|08|05)+([0-9]{8})\b)/, "Số điện thoại không hợp lệ"),
  password: yup
    .string()
    .required("Mật khẩu là bắt buộc")
    .min(6, "Mật khẩu ít nhất 6 ký tự"),
});

const handleRegister = async (values) => {
  try {
    loading.value = true;
    errorMsg.value = "";
    await auth.register(values);
    alert("Đăng ký thành công!");
    router.push({ name: "home" });
  } catch (err) {
    errorMsg.value = err.response?.data?.message || "Đăng ký thất bại";
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
@import "@/assets/form.css";
</style>
