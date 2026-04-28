class ApiClient {
  constructor(request, baseURL) {
    this.request = request;
    this.baseURL = baseURL;
  }

  async getProductsList() {
    return this.request.get(`${this.baseURL}api/productsList`);
  }

  async searchProduct(searchTerm) {
    return this.request.post(`${this.baseURL}api/searchProduct`, {
      form: {
        search_product: searchTerm
      }
    });
  }
}

module.exports = {
  ApiClient
};
