import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth.store";

const routes = [
  { path: "/", name: "home", component: () => import("@/views/HomeView.vue") },
  {
    path: "/about",
    name: "about",
    component: () => import("@/views/AboutView.vue"),
  },
  {
    path: "/contact",
    name: "contact",
    component: () => import("@/views/ContactView.vue"),
  },
  {
    path: "/borrow-slip",
    name: "borrow.slip",
    component: () => import("@/views/CheckoutView.vue"),
  },
  {
    path: "/my-borrows",
    name: "my.borrows",
    component: () => import("@/views/MyBorrowsView.vue"),
  },
  {
    path: "/thank-you",
    name: "thankyou",
    component: () => import("@/views/ThankYouView.vue"),
  },
  {
    path: "/slips/:id",
    name: "slip.detail",
    component: () => import("@/views/OrderDetailView.vue"),
  },
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/LoginView.vue"),
    meta: { guestOnly: true },
  },
  {
    path: "/register",
    name: "register",
    component: () => import("@/views/RegisterView.vue"),
    meta: { guestOnly: true },
  },
  {
    path: "/profile",
    name: "profile",
    component: () => import("@/views/ProfileView.vue"),
    meta: { requiresAuth: true },
  },
  {
    path: "/admin",
    name: "admin.dashboard",
    component: () => import("@/views/AdminDashboardView.vue"),
    meta: { requiresAuth: true, roles: ["admin", "librarian"] },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isLoggedIn) return next({ name: "login" });
  if (to.meta.guestOnly && auth.isLoggedIn) return next({ name: "home" });
  if (to.meta.roles && !to.meta.roles.includes(auth.user?.role)) {
    alert("Bạn không có quyền truy cập trang quản trị!");
    return next({ name: "home" });
  }
  next();
});

export default router;
