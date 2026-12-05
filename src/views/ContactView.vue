<template>
  <div class="container mt-5">
    <div class="mb-4 rounded overflow-hidden shadow-sm">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.8415183216944!2d105.77061529999999!3d10.0299337!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0895a51d60719%3A0x9d76b0035f6d53d0!2zxJDhuqFpIGjhu41jIEPhuqduIFRoxqE!5e0!3m2!1svi!2s!4v1772341581344!5m2!1svi!2s"
        width="100%"
        height="320"
        style="border: 0"
        allowfullscreen=""
        loading="lazy"
      ></iframe>
    </div>

    <div class="row g-4">
      <div class="col-md-4">
        <h4 class="fw-bold" style="color: #732f16">Liên hệ với chúng tôi</h4>
        <ul class="list-unstyled mt-3 text-muted">
          <li class="mb-2">
            <strong>Địa chỉ:</strong> Khu II, Đ. 3 Tháng 2, Xuân Khánh, Ninh
            Kiều, Cần Thơ
          </li>
          <li class="mb-2"><strong>Trong tuần:</strong> 5:00 AM – 9:00 PM</li>
          <li class="mb-2"><strong>Cuối tuần:</strong> 6:00 AM – 9:00 PM</li>
          <li><strong>Email:</strong> khoab2303990@student.ctu.edu.vn</li>
        </ul>
      </div>

      <div class="col-md-8">
        <div v-if="sentSuccess" class="alert alert-success">
          Cảm ơn bạn! Lời nhắn đã được gửi thành công. Chúng tôi sẽ phản hồi sớm
          nhất.
        </div>
        <form @submit.prevent="sendMessage" class="card p-4 border-0 shadow-sm">
          <div class="row g-3">
            <div class="col-md-6">
              <input
                v-model="contact.name"
                type="text"
                class="form-control"
                placeholder="Tên (*)"
                required
              />
            </div>
            <div class="col-md-6">
              <input
                v-model="contact.email"
                type="email"
                class="form-control"
                placeholder="Email (*)"
                required
              />
            </div>
            <div class="col-12">
              <textarea
                v-model="contact.message"
                rows="4"
                class="form-control"
                placeholder="Nội dung lời nhắn (*)"
                required
              ></textarea>
            </div>
            <div class="col-12">
              <button type="submit" class="btn btn-autumn px-4">
                Gửi lời nhắn
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";

const sentSuccess = ref(false);
const contact = reactive({ name: "", email: "", message: "" });

const sendMessage = () => {
  sentSuccess.value = true;
  contact.name = "";
  contact.email = "";
  contact.message = "";
};
</script>
