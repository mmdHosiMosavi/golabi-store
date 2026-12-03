import React from "react";
import { PRODUCT } from "../../lib/data";
import AllProduct from "./AllProduct";
import classes from "./AllProducts.module.css";

export default function AllProducts({ brand }) {
  const filteredProducts = brand
    ? PRODUCT.filter((p) => p.brand === brand)
    : PRODUCT;

  return (
    <main>
      {filteredProducts.map((p) => (
        <AllProduct key={p.id} {...p} />
      ))}
    </main>
  );
}
