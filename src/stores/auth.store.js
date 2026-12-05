import { defineStore } from "pinia";
import AuthService from "@/services/auth.service";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: JSON.parse(localStorage.getItem("user")) || null,
    token: localStorage.getItem("token") || null,
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === "admin",
    isStaff: (state) => ["admin", "librarian"].includes(state.user?.role),
  },
  actions: {
    async login(credentials) {
      const res = await AuthService.login(credentials);
      this.token = res.token;
      this.user = res.user;
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      return res;
    },
    async register(data) {
      const res = await AuthService.register(data);
      this.token = res.token;
      this.user = res.user;
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      return res;
    },
    updateUserLocal(user) {
      this.user = user;
      localStorage.setItem("user", JSON.stringify(user));
    },
    logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
});
