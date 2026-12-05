import createApiClient from "./api.service";

class AiService {
  constructor(baseUrl = "/api/ai") {
    this.api = createApiClient(baseUrl);
  }
  async getRecommendations(payload) {
    return (await this.api.post("/recommend", payload)).data;
  }
}

export default new AiService();
