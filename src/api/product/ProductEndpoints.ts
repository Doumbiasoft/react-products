import Api from "../ApiBaseConfig";

class ProductEndpoints {
  static async getProduct(): Promise<any> {
    return await Api.get<any>(`api/v1/users`);
  }
}

export default ProductEndpoints;
