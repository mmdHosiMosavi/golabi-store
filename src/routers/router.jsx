import { createBrowserRouter } from "react-router-dom";
import NavbarLayout from "../layout/NavbarLayout";
import ProductLayout from "../layout/ProductLayout";
import HomePage from "../pages/HomePage";
import AllProducts from "../components/AllProduct/AllProducts";
import CartPage from "../pages/CartPage";
import ProductSpecialPage from "../pages/ProductSpecialPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <NavbarLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },

      {
        path: "/products",
        element: <ProductLayout />,
        children: [
          {
            path: "/products",
            element: <AllProducts />,
          },
          {
            path: "Asus",
            element: <AllProducts brand="Asus" />,
          },
          {
            path: "Lenovo",
            element: <AllProducts brand="Lenovo" />,
          },
          {
            path: "Dell",
            element: <AllProducts brand="Dell" />,
          },
          {
            path: "hp",
            element: <AllProducts brand="HP" />,
          },
          {
            path: "apple",
            element: <AllProducts brand="Apple" />,
          },
          {
            path: "Microsoft",
            element: <AllProducts brand="Microsoft" />,
          },
          {
            path: "acer",
            element: <AllProducts brand="Acer" />,
          },
        ],
      },
      { path: "/cart", element: <CartPage /> },
    ],
  },
  {
    path: "/products/:productsId",
    element: <ProductSpecialPage />,
  },
]);
