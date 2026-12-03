import React from "react";
import Search from "../components/Search/Search";
import ProductSpecial from "../components/ProductSpecial/ProductSpecial";
import ProductHeader from "../components/ProductHeader/ProductHeader";

export default function ProductSpecialPage() {
  return (
    <>
      <ProductHeader h2="محصول" />
      <Search />
      <ProductSpecial />
    </>
  );
}
