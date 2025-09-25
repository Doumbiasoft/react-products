import ProductEndpoints from "./product/ProductEndpoints";
class UnitOfWork {
  product = ProductEndpoints;
}

export default new UnitOfWork();
