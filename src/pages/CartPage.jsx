import Cart from "../components/Cart/Cart";
import ProductHeader from "../components/ProductHeader/ProductHeader";

export default function CartPage() {
  return (
    <div>
      {" "}
      <ProductHeader h2="سبد خرید" />
      <Cart />
    </div>
  );
}
