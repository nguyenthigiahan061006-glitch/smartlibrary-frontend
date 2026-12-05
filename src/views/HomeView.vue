<template>
  <div class="container mt-4">
    <!-- Banner Thư viện -->
    <div
      class="p-5 mb-4 rounded-3 text-white shadow"
      style="background: linear-gradient(120deg, #732f16, #2c4a39)"
    >
      <div class="container-fluid py-2">
        <span class="badge bg-warning text-dark mb-2"
          >SMART LIBRARY — THƯ VIỆN VĂN HỌC THÔNG MINH</span
        >
        <h1 class="display-6 fw-bold">
          Nơi mỗi trang sách sưởi ấm tâm hồn bạn
        </h1>
        <p class="col-md-8 fs-5 text-autumn-cream">
          Tra cứu, lưu danh sách yêu thích, nhận gợi ý từ trợ lý AI và đăng ký
          mượn trực tuyến.
        </p>
      </div>
    </div>

    <!-- KHU VỰC AI GEMINI GỢI Ý SÁCH CÁ NHÂN HÓA -->
    <div
      class="card border-0 shadow-sm mb-5"
      style="background: #fdf6ec; border-left: 5px solid #732f16 !important"
    >
      <div class="card-body p-4">
        <div
          class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3"
        >
          <div>
            <h5 class="fw-bold mb-1" style="color: #732f16">
              <i class="fas fa-magic me-2 text-warning"></i>AI Gợi Ý Sách Dành
              Riêng Cho Bạn
            </h5>
            <small class="text-muted">
              Phân tích tự động từ Lịch sử mượn ({{ borrowHistoryCount }} cuốn)
              & Wishlist ({{ wishlist.length }} cuốn)
            </small>
          </div>
          <button
            @click="fetchAiRecommendations"
            :disabled="aiLoading"
            class="btn btn-autumn btn-sm px-3"
          >
            <i class="fas fa-sparkles me-1"></i>
            {{
              aiLoading
                ? "AI đang phân tích sở thích..."
                : "Phân tích & Gợi ý ngay"
            }}
          </button>
        </div>

        <div v-if="aiRecommendedBooks.length > 0" class="row g-3 mt-2">
          <div
            v-for="rec in aiRecommendedBooks"
            :key="rec.id"
            class="col-md-3 col-sm-6"
          >
            <div class="card h-100 border-warning shadow-sm">
              <div class="card-body d-flex flex-column">
                <span class="badge bg-warning text-dark align-self-start mb-2"
                  >Đề xuất bởi Gemini AI</span
                >
                <h6 class="fw-bold mb-1">{{ rec.title }}</h6>
                <small class="text-muted mb-2">{{ rec.author }}</small>
                <p class="small fst-italic text-success flex-grow-1">
                  “{{ rec.aiReason }}”
                </p>
                <button
                  v-if="rec.availableCopies > 0"
                  @click="addToBorrowBag(rec)"
                  class="btn btn-autumn btn-sm w-100 mt-2"
                >
                  Mượn ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bộ lọc & Tìm kiếm -->
    <div class="row mb-4 g-3 align-items-center">
      <div class="col-md-4">
        <input
          v-model="searchQuery"
          type="text"
          class="form-control"
          placeholder="Tìm tên sách, tác giả, ISBN..."
        />
      </div>
      <div class="col-md-3">
        <select v-model="selectedCategory" class="form-select">
          <option :value="0">Tất cả thể loại</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </select>
      </div>
      <div class="col-md-3">
        <select v-model="statusFilter" class="form-select">
          <option value="all">Tất cả sách ({{ booksData.length }})</option>
          <option value="available">Còn trên kệ</option>
          <option value="out">Tạm hết (Đặt trước)</option>
          <option value="wishlist">
            ❤️ Danh sách yêu thích ({{ wishlist.length }})
          </option>
        </select>
      </div>
      <div class="col-md-2 text-end text-muted small">
        Hiển thị <strong>{{ filteredBooks.length }}</strong> sách
      </div>
    </div>

    <!-- Danh sách sách -->
    <div class="row g-4">
      <div
        v-for="book in filteredBooks"
        :key="book.id"
        class="col-md-3 col-sm-6"
      >
        <div class="card h-100 shadow-sm border-0 position-relative">
          <!-- Nút tim Wishlist -->
          <button
            @click="toggleWishlist(book.id)"
            class="btn btn-light btn-sm rounded-circle position-absolute top-0 end-0 m-2 shadow-sm"
            :title="
              isWishlisted(book.id) ? 'Bỏ yêu thích' : 'Thêm vào Wishlist'
            "
          >
            <i
              class="fas fa-heart"
              :class="isWishlisted(book.id) ? 'text-danger' : 'text-muted'"
            ></i>
          </button>

          <img
            :src="book.coverUrl"
            class="card-img-top"
            style="height: 220px; object-fit: cover"
            :alt="book.title"
          />
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-light text-dark border">{{
                getCategoryName(book.categoryId)
              }}</span>
              <small class="text-muted">ISBN: {{ book.isbn }}</small>
            </div>
            <h6 class="card-title fw-bold mb-1">{{ book.title }}</h6>
            <p class="text-muted small mb-2">Tác giả: {{ book.author }}</p>
            <p class="small text-secondary flex-grow-1">
              {{ book.description.slice(0, 75) }}...
            </p>

            <div
              class="d-flex justify-content-between align-items-center mt-2 pt-2 border-top"
            >
              <span
                class="small fw-bold"
                :class="
                  book.availableCopies > 0 ? 'text-success' : 'text-danger'
                "
              >
                {{
                  book.availableCopies > 0
                    ? `Còn ${book.availableCopies}/${book.totalCopies} bản`
                    : "Đang mượn hết"
                }}
              </span>
            </div>

            <button
              v-if="book.availableCopies > 0"
              @click="addToBorrowBag(book)"
              class="btn btn-autumn btn-sm w-100 mt-3"
            >
              <i class="fas fa-book-medical me-1"></i> Thêm vào phiếu mượn
            </button>
            <button
              v-else
              @click="reserveBook(book)"
              class="btn btn-outline-warning text-dark fw-bold btn-sm w-100 mt-3"
            >
              <i class="fas fa-bell me-1"></i> Đặt trước sách
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { booksData, categories } from "@/data/mockBooks";
import AiService from "@/services/ai.service";
import { useAuthStore } from "@/stores/auth.store";
import socket from "@/services/socket.service";

const auth = useAuthStore();
const searchQuery = ref("");
const selectedCategory = ref(0);
const statusFilter = ref("all");
const wishlist = ref(JSON.parse(localStorage.getItem("book_wishlist") || "[]"));

const aiLoading = ref(false);
const aiRecommendedBooks = ref([]);

const getCategoryName = (id) =>
  categories.find((c) => c.id === id)?.name || "Khác";
const isWishlisted = (id) => wishlist.value.includes(id);

const toggleWishlist = (id) => {
  if (isWishlisted(id)) {
    wishlist.value = wishlist.value.filter((item) => item !== id);
  } else {
    wishlist.value.push(id);
  }
  localStorage.setItem("book_wishlist", JSON.stringify(wishlist.value));
};

const borrowHistoryBooks = computed(() => {
  const slips = JSON.parse(localStorage.getItem("borrow_slips") || "[]");
  return slips.flatMap((s) => s.items);
});

const borrowHistoryCount = computed(() => borrowHistoryBooks.value.length);

const fetchAiRecommendations = async () => {
  try {
    aiLoading.value = true;
    const wishBooks = booksData.filter((b) => wishlist.value.includes(b.id));
    const recs = await AiService.getRecommendations({
      borrowHistory: borrowHistoryBooks.value,
      wishlist: wishBooks,
      catalog: booksData.map(({ id, title, author, description }) => ({
        id,
        title,
        author,
        description,
      })),
    });

    aiRecommendedBooks.value = recs
      .map((r) => {
        const book = booksData.find((b) => b.id === Number(r.bookId));
        return book ? { ...book, aiReason: r.reason } : null;
      })
      .filter(Boolean);
  } catch (err) {
    alert(
      err.response?.data?.message ||
        "Không thể kết nối AI Gemini. Hãy kiểm tra GEMINI_API_KEY ở Backend!",
    );
  } finally {
    aiLoading.value = false;
  }
};

const filteredBooks = computed(() => {
  return booksData.filter((b) => {
    const matchCat =
      selectedCategory.value === 0 || b.categoryId === selectedCategory.value;
    const matchStatus =
      statusFilter.value === "all" ||
      (statusFilter.value === "available" && b.availableCopies > 0) ||
      (statusFilter.value === "out" && b.availableCopies === 0) ||
      (statusFilter.value === "wishlist" && isWishlisted(b.id));
    const q = searchQuery.value.toLowerCase();
    const matchText =
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.isbn.toLowerCase().includes(q);
    return matchCat && matchStatus && matchText;
  });
});

const addToBorrowBag = (book) => {
  const bag = JSON.parse(localStorage.getItem("borrow_bag") || "[]");
  if (bag.some((item) => item.id === book.id)) {
    return alert(`Cuốn "${book.title}" đã có trong túi mượn!`);
  }
  bag.push({
    id: book.id,
    isbn: book.isbn,
    title: book.title,
    author: book.author,
  });
  localStorage.setItem("borrow_bag", JSON.stringify(bag));
  window.dispatchEvent(new Event("borrow-updated"));
  alert(`Đã thêm "${book.title}" vào túi sách mượn!`);
};

const reserveBook = (book) => {
  if (!auth.isLoggedIn) return alert("Vui lòng đăng nhập để đặt trước sách!");
  localStorage.setItem(
    "last_reserved_book",
    JSON.stringify({ userId: auth.user._id, bookTitle: book.title }),
  );
  alert(
    `Đã đặt trước cuốn "${book.title}". Khi Thủ thư nhập thêm bản sao, chuông thông báo sẽ reo ngay lập tức!`,
  );
};
</script>
