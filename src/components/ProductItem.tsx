import React from "react";
import { type IProduct } from "../data/data";

interface IProps {
  product: IProduct;
}
const ProductItem: React.FC<IProps> = ({ product }) => {
  return (
    <>
      <div className="flex flex-row text gap-2 items-center justify-between p-3 bg-white shadow-sm rounded-md w-full mb-5">
        <h1
          className={`text-xl font-semibold ${
            !product.stocked ? "text-red-500" : ""
          }`}
        >
          {product.name}
        </h1>
        <h1 className="text-xl">{product.price}</h1>
      </div>
    </>
  );
};

export default ProductItem;
