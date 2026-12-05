<template>
  <div class="container mt-4">
    <!-- Header Quản trị -->
    <div
      class="d-flex justify-content-between align-items-center mb-4 p-4 rounded-3 text-white shadow-sm bg-autumn"
    >
      <div>
        <h3 class="fw-bold mb-1">
          <i class="fas fa-shield-alt me-2 text-autumn-cream"></i>Quản Trị Smart
          Library - Thư Viện Văn Học Thông Minh
        </h3>
        <p class="mb-0 small text-autumn-cream">
          Xin chào <strong>{{ auth.user?.name }}</strong> ({{
            auth.user?.role.toUpperCase()
          }}) — Quản lý toàn diện kho sách, mượn trả, người dùng & hỗ trợ độc
          giả
        </p>
      </div>
      <router-link to="/" class="btn btn-outline-light btn-sm">
        <i class="fas fa-eye me-1"></i> Xem trang Độc giả
      </router-link>
    </div>

    <!-- Thanh chuyển 6 Tab Quản trị -->
    <ul class="nav nav-pills mb-4 gap-2">
      <li class="nav-item">
        <button
          class="nav-link fw-bold"
          :class="
            activeTab === 'overview'
              ? 'bg-autumn text-white'
              : 'bg-white text-dark border'
          "
          @click="activeTab = 'overview'"
        >
          <i class="fas fa-chart-pie me-1"></i> Tổng quan
        </button>
      </li>
      <li class="nav-item">
        <button
          class="nav-link fw-bold"
          :class="
            activeTab === 'books'
              ? 'bg-autumn text-white'
              : 'bg-white text-dark border'
          "
          @click="activeTab = 'books'"
        >
          <i class="fas fa-book me-1"></i> Quản lý Kho sách ({{ books.length }})
        </button>
      </li>
      <li class="nav-item">
        <button
          class="nav-link fw-bold"
          :class="
            activeTab === 'borrows'
              ? 'bg-autumn text-white'
              : 'bg-white text-dark border'
          "
          @click="activeTab = 'borrows'"
        >
          <i class="fas fa-exchange-alt me-1"></i> Quản lý Mượn – Trả ({{
            slips.length
          }})
        </button>
      </li>
      <li class="nav-item">
        <button
          class="nav-link fw-bold"
          :class="
            activeTab === 'users'
              ? 'bg-autumn text-white'
              : 'bg-white text-dark border'
          "
          @click="openUsersTab"
        >
          <i class="fas fa-users-cog me-1"></i> Quản lý Người dùng ({{
            users.length
          }})
        </button>
      </li>
      <li class="nav-item">
        <button
          class="nav-link fw-bold"
          :class="
            activeTab === 'chat'
              ? 'bg-autumn text-white'
              : 'bg-white text-dark border'
          "
          @click="openAdminChat"
        >
          <i class="fas fa-comments me-1"></i> Chat Hỗ trợ Độc giả
        </button>
      </li>
      <li class="nav-item">
        <button
          class="nav-link fw-bold"
          :class="
            activeTab === 'config'
              ? 'bg-autumn text-white'
              : 'bg-white text-dark border'
          "
          @click="activeTab = 'config'"
        >
          <i class="fas fa-sliders-h me-1"></i> Cấu hình Hệ thống
        </button>
      </li>
    </ul>

    <!-- TAB 1: TỔNG QUAN (DASHBOARD) -->
    <div v-if="activeTab === 'overview'">
      <div class="row g-3 mb-4">
        <div class="col-md-3">
          <div
            class="card border-0 shadow-sm p-3 border-start border-4 border-primary"
          >
            <div class="text-muted small">Tổng đầu sách</div>
            <h3 class="fw-bold mb-0">
              {{ books.length }}
              <span class="fs-6 fw-normal text-muted">tựa sách</span>
            </h3>
          </div>
        </div>
        <div class="col-md-3">
          <div
            class="card border-0 shadow-sm p-3 border-start border-4 border-success"
          >
            <div class="text-muted small">Tổng bản sao trên kệ</div>
            <h3 class="fw-bold mb-0 text-success">
              {{ totalAvailableCopies }} / {{ totalAllCopies }}
            </h3>
          </div>
        </div>
        <div class="col-md-3">
          <div
            class="card border-0 shadow-sm p-3 border-start border-4 border-warning"
          >
            <div class="text-muted small">Phiếu đang mượn</div>
            <h3 class="fw-bold mb-0 text-warning">
              {{ activeSlipsCount }}
              <span class="fs-6 fw-normal text-muted">phiếu</span>
            </h3>
          </div>
        </div>
        <div class="col-md-3">
          <div
            class="card border-0 shadow-sm p-3 border-start border-4 border-danger"
          >
            <div class="text-muted small">Sách đã hết trên kệ</div>
            <h3 class="fw-bold mb-0 text-danger">
              {{ outOfStockBooks.length }}
              <span class="fs-6 fw-normal text-muted">đầu sách</span>
            </h3>
          </div>
        </div>
      </div>

      <!-- Cảnh báo sách hết trên kệ -->
      <div class="card border-0 shadow-sm p-4">
        <h5 class="fw-bold text-danger mb-3">
          <i class="fas fa-exclamation-triangle me-2"></i>Cảnh báo sách tạm hết
          trên kệ (Cần nhập thêm / Nhắc trả)
        </h5>
        <div v-if="outOfStockBooks.length === 0" class="text-success">
          Tất cả đầu sách đều còn bản sao trên kệ.
        </div>
        <ul v-else class="list-group list-group-flush">
          <li
            v-for="b in outOfStockBooks"
            :key="b.id"
            class="list-group-item d-flex justify-content-between align-items-center px-0"
          >
            <div>
              <strong>{{ b.title }}</strong> —
              <span class="text-muted">{{ b.author }}</span> (ISBN:
              {{ b.isbn }})
            </div>
            <div>
              <span class="badge bg-danger me-2"
                >0 / {{ b.totalCopies }} bản còn lại</span
              >
              <button
                @click="increaseCopy(b)"
                class="btn btn-outline-success btn-sm"
              >
                + Nhập thêm 1 bản
              </button>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- TAB 2: QUẢN LÝ KHO SÁCH -->
    <div v-if="activeTab === 'books'">
      <!-- Form thêm sách mới -->
      <div class="card border-0 shadow-sm p-4 mb-4">
        <h5 class="fw-bold mb-3" style="color: #732f16">
          + Thêm đầu sách mới vào Thư viện
        </h5>
        <form @submit.prevent="addNewBook" class="row g-3">
          <div class="col-md-3">
            <input
              v-model="newBook.isbn"
              type="text"
              class="form-control"
              placeholder="Mã ISBN (VD: 978-604-1-021)"
              required
            />
          </div>
          <div class="col-md-4">
            <input
              v-model="newBook.title"
              type="text"
              class="form-control"
              placeholder="Tên sách *"
              required
            />
          </div>
          <div class="col-md-3">
            <input
              v-model="newBook.author"
              type="text"
              class="form-control"
              placeholder="Tác giả *"
              required
            />
          </div>
          <div class="col-md-2">
            <select v-model="newBook.categoryId" class="form-select">
              <option v-for="c in categories" :key="c.id" :value="c.id">
                {{ c.name }}
              </option>
            </select>
          </div>
          <div class="col-md-3">
            <input
              v-model.number="newBook.totalCopies"
              type="number"
              min="1"
              class="form-control"
              placeholder="Số lượng bản sao"
              required
            />
          </div>
          <div class="col-md-6">
            <input
              v-model="newBook.description"
              type="text"
              class="form-control"
              placeholder="Mô tả tóm tắt nội dung sách..."
              required
            />
          </div>
          <div class="col-md-3">
            <button type="submit" class="btn btn-autumn w-100">
              Thêm vào kho
            </button>
          </div>
        </form>
      </div>

      <!-- Bảng danh sách sách -->
      <div class="card border-0 shadow-sm p-3">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-light">
              <tr>
                <th>ISBN</th>
                <th>Tên sách</th>
                <th>Tác giả</th>
                <th>Thể loại</th>
                <th>Tình trạng kệ</th>
                <th class="text-end">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="book in books" :key="book.id">
                <td class="small text-muted">{{ book.isbn }}</td>
                <td class="fw-bold">{{ book.title }}</td>
                <td>{{ book.author }}</td>
                <td>
                  <span class="badge bg-light text-dark border">{{
                    getCategoryName(book.categoryId)
                  }}</span>
                </td>
                <td>
                  <span
                    class="badge"
                    :class="
                      book.availableCopies > 0 ? 'bg-success' : 'bg-danger'
                    "
                  >
                    {{ book.availableCopies }} / {{ book.totalCopies }} bản
                  </span>
                </td>
                <td class="text-end">
                  <button
                    @click="increaseCopy(book)"
                    class="btn btn-outline-primary btn-sm me-1"
                    title="Nhập thêm 1 bản"
                  >
                    +1 bản
                  </button>
                  <button
                    @click="deleteBook(book.id)"
                    class="btn btn-outline-danger btn-sm"
                    title="Xóa sách"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- TAB 3: QUẢN LÝ MƯỢN – TRẢ -->
    <div v-if="activeTab === 'borrows'" class="card border-0 shadow-sm p-4">
      <h5 class="fw-bold mb-3" style="color: #732f16">
        Danh sách Phiếu Mượn của Độc giả
      </h5>
      <div v-if="slips.length === 0" class="text-muted">
        Chưa có phiếu mượn nào trong hệ thống.
      </div>
      <div v-else class="table-responsive">
        <table class="table table-bordered align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th>Mã phiếu</th>
              <th>Độc giả</th>
              <th>Sách mượn</th>
              <th>Ngày mượn / Hạn trả</th>
              <th>Trạng thái</th>
              <th>Xử lý Thủ thư</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="slip in slips" :key="slip.id">
              <td class="fw-bold">#{{ slip.id }}</td>
              <td>
                <div>
                  <strong>{{ slip.readerName }}</strong>
                </div>
                <div class="small text-muted">{{ slip.phone }}</div>
              </td>
              <td>
                <ul class="mb-0 ps-3 small">
                  <li v-for="item in slip.items" :key="item.id">
                    {{ item.title }}
                  </li>
                </ul>
              </td>
              <td class="small">
                <div>Mượn: {{ slip.borrowDate }}</div>
                <div class="text-danger fw-bold">Hạn: {{ slip.dueDate }}</div>
              </td>
              <td>
                <span
                  class="badge"
                  :class="
                    slip.status === 'Đang mượn'
                      ? 'bg-warning text-dark'
                      : 'bg-success'
                  "
                >
                  {{ slip.status }}
                </span>
              </td>
              <td>
                <button
                  v-if="slip.status === 'Đang mượn'"
                  @click="confirmReturn(slip)"
                  class="btn btn-success btn-sm"
                >
                  <i class="fas fa-check me-1"></i> Xác nhận đã trả
                </button>
                <span v-else class="text-muted small">Đã hoàn tất</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- TAB 4: QUẢN LÝ NGƯỜI DÙNG -->
    <div v-if="activeTab === 'users'" class="card border-0 shadow-sm p-4">
      <div
        class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"
      >
        <h5 class="fw-bold mb-0" style="color: #732f16">
          Danh sách Tài khoản Độc giả & Nhân viên
        </h5>
        <div class="d-flex gap-2">
          <input
            v-model="userSearch"
            type="text"
            class="form-control form-control-sm"
            style="min-width: 240px"
            placeholder="Tìm tên, email hoặc SĐT..."
          />
          <select
            v-model="userRoleFilter"
            class="form-select form-select-sm"
            style="width: 160px"
          >
            <option value="all">Tất cả vai trò</option>
            <option value="user">Độc giả (user)</option>
            <option value="librarian">Thủ thư (librarian)</option>
            <option value="admin">Quản trị (admin)</option>
          </select>
          <button
            @click="fetchUsers"
            class="btn btn-outline-secondary btn-sm"
            title="Tải lại danh sách"
          >
            <i class="fas fa-sync-alt"></i>
          </button>
        </div>
      </div>

      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th>Tài khoản</th>
              <th>Email & Liên hệ</th>
              <th>Hạng thẻ & Điểm</th>
              <th>Phân quyền</th>
              <th>Trạng thái</th>
              <th class="text-end">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="u in filteredUsers"
              :key="u._id"
              :class="{ 'table-danger': u.isLocked }"
            >
              <td>
                <div class="d-flex align-items-center gap-2">
                  <img
                    :src="
                      u.avatar ||
                      'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
                    "
                    alt="avatar"
                    class="rounded-circle border"
                    style="width: 36px; height: 36px; object-fit: cover"
                  />
                  <div>
                    <div class="fw-bold">{{ u.name }}</div>
                    <div class="small text-muted">
                      ID: {{ u._id.slice(-6).toUpperCase() }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="small">
                <div>{{ u.email }}</div>
                <div class="text-muted">
                  {{ u.phone || "Chưa cập nhật SĐT" }}
                </div>
              </td>
              <td>
                <span class="badge bg-warning text-dark me-1">{{
                  u.rank || "Đồng"
                }}</span>
                <span class="small text-muted">({{ u.points || 0 }}đ)</span>
              </td>
              <td>
                <select
                  :value="u.role"
                  @change="changeUserRole(u, $event.target.value)"
                  :disabled="u._id === auth.user?._id"
                  class="form-select form-select-sm"
                  style="width: 135px"
                >
                  <option value="user">Độc giả</option>
                  <option value="librarian">Thủ thư</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td>
                <span
                  class="badge"
                  :class="u.isLocked ? 'bg-danger' : 'bg-success'"
                >
                  {{ u.isLocked ? "Đã khóa" : "Hoạt động" }}
                </span>
              </td>
              <td class="text-end">
                <button
                  @click="toggleUserLock(u)"
                  :disabled="u._id === auth.user?._id"
                  class="btn btn-sm"
                  :class="
                    u.isLocked ? 'btn-outline-success' : 'btn-outline-danger'
                  "
                >
                  <i
                    class="fas me-1"
                    :class="u.isLocked ? 'fa-unlock' : 'fa-lock'"
                  ></i>
                  {{ u.isLocked ? "Mở khóa" : "Khóa" }}
                </button>
              </td>
            </tr>
            <tr v-if="filteredUsers.length === 0">
              <td colspan="6" class="text-center text-muted py-4">
                Không tìm thấy tài khoản nào phù hợp.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- TAB 5: CHAT HỖ TRỢ ĐỘC GIẢ REALTIME -->
    <div
      v-if="activeTab === 'chat'"
      class="card border-0 shadow-sm overflow-hidden"
    >
      <div class="row g-0" style="min-height: 460px">
        <!-- Cột trái: Danh sách User đang nhắn tin -->
        <div class="col-md-4 border-end bg-light">
          <div
            class="p-3 border-bottom fw-bold bg-white d-flex justify-content-between align-items-center"
          >
            <span>Hội thoại Độc giả</span>
            <button
              @click="openAdminChat"
              class="btn btn-outline-secondary btn-sm"
              title="Làm mới"
            >
              <i class="fas fa-sync-alt"></i>
            </button>
          </div>
          <div
            v-if="chatRooms.length === 0"
            class="p-4 text-muted small text-center"
          >
            Chưa có tin nhắn nào từ độc giả.
          </div>
          <div
            v-for="room in chatRooms"
            :key="room._id"
            @click="selectChatRoom(room)"
            class="p-3 border-bottom"
            style="cursor: pointer"
            :class="
              selectedRoom?._id === room._id ? 'bg-warning bg-opacity-25' : ''
            "
          >
            <div class="fw-bold">{{ room.roomUserName }}</div>
            <div class="small text-muted text-truncate">
              {{ room.lastMessage }}
            </div>
          </div>
        </div>

        <!-- Cột phải: Khung hội thoại chi tiết -->
        <div class="col-md-8 d-flex flex-column">
          <div v-if="!selectedRoom" class="m-auto text-muted">
            Chọn một độc giả bên trái để bắt đầu hỗ trợ trực tuyến
          </div>
          <template v-else>
            <div class="p-3 border-bottom fw-bold bg-white">
              Đang trò chuyện với:
              <span style="color: #732f16">{{
                selectedRoom.roomUserName
              }}</span>
            </div>
            <div
              ref="adminMsgBox"
              class="p-3 flex-grow-1 bg-light"
              style="height: 330px; overflow-y: auto"
            >
              <div
                v-for="(m, idx) in roomMessages"
                :key="idx"
                class="mb-2 d-flex flex-column"
                :class="
                  m.senderRole !== 'user'
                    ? 'align-items-end'
                    : 'align-items-start'
                "
              >
                <small class="text-muted" style="font-size: 11px">{{
                  m.senderName
                }}</small>
                <div
                  class="px-3 py-2 rounded-3 small"
                  :class="
                    m.senderRole !== 'user'
                      ? 'bg-autumn text-white'
                      : 'bg-white border text-dark'
                  "
                  style="max-width: 80%"
                >
                  {{ m.content }}
                </div>
              </div>
            </div>
            <form
              @submit.prevent="sendAdminReply"
              class="p-3 bg-white border-top d-flex gap-2"
            >
              <input
                v-model="adminReplyText"
                type="text"
                class="form-control"
                placeholder="Nhập phản hồi cho độc giả..."
                required
              />
              <button type="submit" class="btn btn-autumn px-4">
                <i class="fas fa-paper-plane me-1"></i> Gửi
              </button>
            </form>
          </template>
        </div>
      </div>
    </div>

    <!-- TAB 6: CẤU HÌNH HỆ THỐNG -->
    <div
      v-if="activeTab === 'config'"
      class="card border-0 shadow-sm p-4"
      style="max-width: 600px"
    >
      <h5 class="fw-bold mb-3" style="color: #732f16">
        Quy định & Cấu hình Thư viện
      </h5>
      <form @submit.prevent="saveConfig">
        <div class="mb-3">
          <label class="form-label fw-bold"
            >Thời gian mượn mặc định (ngày)</label
          >
          <input
            v-model.number="config.defaultDays"
            type="number"
            class="form-control"
          />
        </div>
        <div class="mb-3">
          <label class="form-label fw-bold"
            >Số sách tối đa được mượn cùng lúc (cuốn)</label
          >
          <input
            v-model.number="config.maxBooks"
            type="number"
            class="form-control"
          />
        </div>
        <div class="mb-3">
          <label class="form-label fw-bold">Số lần gia hạn tối đa</label>
          <input
            v-model.number="config.maxRenew"
            type="number"
            class="form-control"
          />
        </div>
        <div class="mb-3">
          <label class="form-label fw-bold"
            >Mức phí phạt quá hạn (VNĐ / ngày / cuốn)</label
          >
          <input
            v-model.number="config.finePerDay"
            type="number"
            class="form-control"
          />
        </div>
        <button type="submit" class="btn btn-autumn">Lưu cấu hình</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, nextTick, onMounted, onUnmounted } from "vue";
import { useAuthStore } from "@/stores/auth.store";
import { booksData, categories } from "@/data/mockBooks";
import socket from "@/services/socket.service";
import createApiClient from "@/services/api.service";

const auth = useAuthStore();
const realtimeApi = createApiClient("/api/realtime");
const userApi = createApiClient("/api/users");
const activeTab = ref("overview");

const books = ref([...booksData]);
const slips = ref([]);

// State cho Quản lý Người dùng
const users = ref([]);
const userSearch = ref("");
const userRoleFilter = ref("all");

// State cho Chat Realtime
const chatRooms = ref([]);
const selectedRoom = ref(null);
const roomMessages = ref([]);
const adminReplyText = ref("");
const adminMsgBox = ref(null);

const newBook = reactive({
  isbn: "",
  title: "",
  author: "",
  categoryId: 1,
  totalCopies: 3,
  description: "",
});

const config = reactive({
  defaultDays: 14,
  maxBooks: 5,
  maxRenew: 2,
  finePerDay: 5000,
});

const scrollChatBottom = async () => {
  await nextTick();
  if (adminMsgBox.value) {
    adminMsgBox.value.scrollTop = adminMsgBox.value.scrollHeight;
  }
};

const handleIncomingMessage = (msg) => {
  if (selectedRoom.value && msg.roomId === selectedRoom.value._id) {
    roomMessages.value.push(msg);
    scrollChatBottom();
  }
  if (activeTab.value === "chat") {
    openAdminChat();
  }
};

onMounted(() => {
  slips.value = JSON.parse(localStorage.getItem("borrow_slips") || "[]");
  const savedConfig = JSON.parse(
    localStorage.getItem("library_config") || "null",
  );
  if (savedConfig) Object.assign(config, savedConfig);

  fetchUsers();
  socket.on("receive_message", handleIncomingMessage);
});

onUnmounted(() => {
  socket.off("receive_message", handleIncomingMessage);
});

const getCategoryName = (id) =>
  categories.find((c) => c.id === id)?.name || "Khác";
const totalAllCopies = computed(() =>
  books.value.reduce((s, b) => s + b.totalCopies, 0),
);
const totalAvailableCopies = computed(() =>
  books.value.reduce((s, b) => s + b.availableCopies, 0),
);
const activeSlipsCount = computed(
  () => slips.value.filter((s) => s.status === "Đang mượn").length,
);
const outOfStockBooks = computed(() =>
  books.value.filter((b) => b.availableCopies === 0),
);

const addNewBook = () => {
  books.value.unshift({
    id: Date.now(),
    isbn: newBook.isbn,
    title: newBook.title,
    author: newBook.author,
    categoryId: newBook.categoryId,
    totalCopies: newBook.totalCopies,
    availableCopies: newBook.totalCopies,
    description: newBook.description,
    coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
  });
  newBook.isbn = "";
  newBook.title = "";
  newBook.author = "";
  newBook.description = "";
  alert("Đã thêm đầu sách mới vào kho!");
};

const increaseCopy = (book) => {
  const wasOut = book.availableCopies === 0;
  book.totalCopies += 1;
  book.availableCopies += 1;

  // Bắn thông báo Realtime cho độc giả đã đặt trước nếu sách vừa có lại trên kệ
  if (wasOut) {
    const reserved = JSON.parse(
      localStorage.getItem("last_reserved_book") || "null",
    );
    if (reserved && reserved.bookTitle === book.title) {
      socket.emit("push_notification", {
        userId: reserved.userId,
        type: "available",
        title: "Sách đặt trước đã có hàng!",
        message: `Cuốn "${book.title}" bạn đặt trước vừa được nhập lên kệ. Hãy đăng ký mượn ngay!`,
      });
    }
  }
};

const deleteBook = (id) => {
  if (confirm("Bạn có chắc muốn xóa đầu sách này khỏi kho?")) {
    books.value = books.value.filter((b) => b.id !== id);
  }
};

const confirmReturn = (slip) => {
  slip.status = "Đã trả (Thủ thư xác nhận)";
  localStorage.setItem("borrow_slips", JSON.stringify(slips.value));
  alert(`Đã xác nhận hoàn trả phiếu #${slip.id}!`);
};

// Quản lý Người dùng
const fetchUsers = async () => {
  try {
    const res = await userApi.get("/");
    users.value = res.data;
  } catch (err) {
    console.error("Lỗi tải danh sách người dùng:", err);
  }
};

const openUsersTab = () => {
  activeTab.value = "users";
  fetchUsers();
};

const filteredUsers = computed(() => {
  const q = userSearch.value.toLowerCase().trim();
  return users.value.filter((u) => {
    const matchText =
      !q ||
      u.name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.phone?.includes(q);
    const matchRole =
      userRoleFilter.value === "all" || u.role === userRoleFilter.value;
    return matchText && matchRole;
  });
});

const changeUserRole = async (user, newRole) => {
  try {
    await userApi.patch(`/${user._id}/role`, { role: newRole });
    user.role = newRole;
    alert(
      `Đã cập nhật vai trò của ${user.name} thành ${newRole.toUpperCase()}!`,
    );
  } catch (err) {
    alert(err.response?.data?.message || "Lỗi cập nhật vai trò!");
    fetchUsers();
  }
};

const toggleUserLock = async (user) => {
  const actionText = user.isLocked ? "mở khóa" : "khóa";
  if (!confirm(`Bạn có chắc muốn ${actionText} tài khoản "${user.name}"?`)) {
    return;
  }
  try {
    const res = await userApi.patch(`/${user._id}/toggle-lock`);
    user.isLocked = res.data.isLocked;
    alert(res.data.message);
  } catch (err) {
    alert(err.response?.data?.message || "Lỗi thay đổi trạng thái tài khoản!");
  }
};

const openAdminChat = async () => {
  activeTab.value = "chat";
  try {
    const res = await realtimeApi.get("/chat/rooms");
    chatRooms.value = res.data;
  } catch (err) {
    console.log(err);
  }
};

const selectChatRoom = async (room) => {
  selectedRoom.value = room;
  try {
    const res = await realtimeApi.get(`/chat/messages/${room._id}`);
    roomMessages.value = res.data;
    scrollChatBottom();
  } catch (err) {
    console.log(err);
  }
};

const sendAdminReply = () => {
  if (!adminReplyText.value.trim() || !selectedRoom.value) return;
  socket.emit("send_message", {
    roomId: selectedRoom.value._id,
    roomUserName: selectedRoom.value.roomUserName,
    senderId: auth.user._id,
    senderName: `Thủ thư ${auth.user.name}`,
    senderRole: auth.user.role,
    content: adminReplyText.value,
  });
  adminReplyText.value = "";
};

const saveConfig = () => {
  localStorage.setItem("library_config", JSON.stringify(config));
  alert("Đã lưu cấu hình quy định thư viện!");
};
</script>
