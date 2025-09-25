import React from "react";
import type { IProduct } from "../data/data";
import ProductItem from "./ProductItem";
interface IProps {
  data: IProduct[];
}

const ProductList: React.FC<IProps> = ({ data }) => {
  const groupedByCategory = data.reduce((acc: any, product: IProduct) => {
    const category = product.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {});
  console.log(groupedByCategory);
  return (
    <div className="flex flex-col items-center justify-center">
      {Object.keys(groupedByCategory).map((category, index) => {
        return (
          <div key={index + 1} className="w-full">
            <div className="flex justify-center w-full text-2xl font-bold mb-5">
              {category}
            </div>
            {groupedByCategory[category].length > 0 &&
              groupedByCategory[category].map((item: IProduct, index: any) => (
                <ProductItem key={index + 1} product={item} />
              ))}
          </div>
        );
      })}
    </div>
  );
};

export default ProductList;
