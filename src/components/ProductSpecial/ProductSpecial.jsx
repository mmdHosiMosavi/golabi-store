import { Link, useParams } from "react-router-dom";
import { PRODUCT } from "../../lib/data";
import classes from "./ProductSpecial.module.css";
import { useState } from "react";
import { useToast } from "../../hooks/useToast";
import { useCart } from "../../hooks/useCart";

export default function ProductSpecial() {
  const params = useParams();

  const [color, setColor] = useState("gray");
  const [secondcolor, setSecondColor] = useState("gray");

  const products = PRODUCT.find((p) => p.id == params.productsId);

  const { addToCart } = useCart();
  const { showToast } = useToast();

  if (!products) {
    throw new Error("محصول مورد نظر وجود ندارد");
  }

  function handleClick() {
    setColor((prev) => (prev === "gray" ? "black" : "gray"));
  }

  function handleSecondClick() {
    setSecondColor((prev) => (prev === "gray" ? "black" : "gray"));
  }

  function handleAddClick() {
    addToCart(products);
    showToast("محصول به سبد خرید اضافه شد");
  }

  return (
    <div className="container">
      <main className={classes.main}>
        <div>
          <div style={{ paddingTop: "10px" }} className="container">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link className={classes.Link} to="/">
                    خانه
                  </Link>
                </li>

                <li className="breadcrumb-item">
                  <Link className={classes.Link} to="/products">
                    محصولات
                  </Link>
                </li>

                <li className="breadcrumb-item">
                  <Link
                    className={classes.Link}
                    to={`/products/${products.brand}`}
                  >
                    {products.brand}
                  </Link>
                </li>

                <li className="breadcrumb-item" aria-current="page">
                  {products.shortName}
                </li>
              </ol>
            </nav>
          </div>

          <div className="container">
            <img
              className={classes.img}
              src={products.img}
              alt={products.name}
            />
          </div>
        </div>

        <div className={classes.details}>
          <h1 className={`container ${classes.h1}`}>{products.name}</h1>

          <div style={{ fontSize: "small" }} className="container">
            <div className="d-flex gap-3 mb-3">
              <a
                style={{
                  color: color,
                  transition: "0.3s",
                }}
                data-bs-toggle="collapse"
                href="#specifications"
                role="button"
                aria-expanded="false"
                aria-controls="specifications"
                onClick={handleClick}
              >
                مشخصات
              </a>

              <a
                style={{
                  color: secondcolor,
                  transition: "0.3s",
                }}
                data-bs-toggle="collapse"
                href="#description"
                role="button"
                aria-expanded="false"
                aria-controls="description"
                onClick={handleSecondClick}
              >
                توضیحات
              </a>
            </div>

            <div
              className={`collapse ${classes.cards} ${classes.desktopOpen}`}
              id="specifications"
            >
              <div className={`card card-body ${classes.info}`}>
                <h5>مشخصات محصول:</h5>

                <p>
                  CPU: <span className={classes.infoTags}>{products.cpu}</span>{" "}
                  | GPU:{" "}
                  <span className={classes.infoTags}>{products.gpu}</span> |
                  RAM: <span className={classes.infoTags}>{products.ram}</span>
                </p>
              </div>
            </div>

            <div
              className={`collapse ${classes.cards} ${classes.desktopOpen}`}
              id="description"
            >
              <div className={`card card-body ${classes.info}`}>
                <h5>توضیحات محصول:</h5>
                <p>{products.description}</p>
              </div>
            </div>

            <div className={classes.priceBox}>
              <div className={classes.priceInfo}>
                <span className={classes.priceTitle}>قیمت محصول</span>

                <div>
                  <span className={classes.price}>
                    {products.price.toLocaleString("fa-IR")}
                  </span>

                  <span className={classes.toman}>تومان</span>
                </div>
              </div>

              <button onClick={handleAddClick} className={classes.buyButton}>
                افزودن به سبد خرید
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
