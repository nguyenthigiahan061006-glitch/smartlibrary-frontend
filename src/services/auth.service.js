import createApiClient from "./api.service";

class AuthService {
  constructor(baseUrl = "/api/auth") {
    this.api = createApiClient(baseUrl);
  }
  async register(data) {
    return (await this.api.post("/register", data)).data;
  }
  async login(data) {
    return (await this.api.post("/login", data)).data;
  }
  async getProfile() {
    return (await this.api.get("/profile")).data;
  }
  async updateProfile(data) {
    return (await this.api.put("/profile", data)).data;
  }
  async changePassword(data) {
    return (await this.api.put("/change-password", data)).data;
  }
}

export default new AuthService();
