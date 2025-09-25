import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import { productsData } from "../data/data";
import ProductList from "../components/ProductList";
import Header from "../components/Header";
import UnitOfWork from "../api/UnitOfWork";

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState(productsData);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const handleStockChange = (e: any) => {
    setOnlyInStock(e.target.checked);
  };
  const handleFilter = (term: string) => {
    getFilter(term);
  };

  const getFilter = (term: string = "") => {
    if (!term && !onlyInStock) {
      setProducts(productsData);
      return;
    }
    const filteredProducts = productsData.filter((p) =>
      p.name.toLowerCase().includes(term.toLowerCase()) && onlyInStock
        ? p.stocked === onlyInStock
        : p.name.toLowerCase().includes(term.toLowerCase())
    );
    setProducts(filteredProducts);
  };
  const getProducts = async () => {
    const result = await UnitOfWork.product.getProduct();
    return result;
  };
  useEffect(() => {
    getProducts();
  }, []);
  useEffect(() => {
    getFilter();
  }, [onlyInStock]);

  return (
    <>
      <div className="max-w-2xl w-full">
        <SearchBar onFilter={handleFilter} />
        <div className="flex w-full mb-5">
          <label
            htmlFor="onlyInStock"
            className="flex items-center gap-2 text-2xl font-semibold cursor-pointer"
          >
            <input
              id="onlyInStock"
              type="checkbox"
              checked={onlyInStock}
              onChange={handleStockChange}
              className="form-checkbox h-5 w-5 text-indigo-600 transition duration-150 ease-in-out"
            />
            Only Show Product in Stock
          </label>
        </div>
        <Header titles={["Name", "Price"]} />
        <ProductList data={products} />
        {products.length === 0 && (
          <div className="text-2xl flex items-center justify-center mt-5">
            📥 No product!
          </div>
        )}
      </div>
    </>
  );
};

export default ProductsPage;
