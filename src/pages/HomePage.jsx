import { useContext } from "react";
import EarlyAccess from "../components/EarlyAccess/EarlyAccess";
import Header from "../components/Header/Header";
import Products from "../components/Products/Products";
import Search from "../components/Search/Search";
import Trust from "../components/Trust/Trust";

export default function HomePage() {
  return (
    <div>
      <Header />
      <Search />
      <EarlyAccess />
      <Products />
      <Trust />
    </div>
  );
}
