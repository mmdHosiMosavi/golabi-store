import React from "react";
import ProductHeader from "../components/ProductHeader/ProductHeader";
import Search from "../components/Search/Search";
import AllProducts from "../components/AllProduct/AllProducts";
import { Outlet } from "react-router-dom";

export default function ProductPage() {
  return (
    <>
      <ProductHeader h2="همه محصولات" />
      <Search />
      <Outlet />
    </>
  );
}
