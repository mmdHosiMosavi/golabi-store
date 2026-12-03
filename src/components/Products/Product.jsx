import toman from "../../assets/img/toman.svg";
import btnIcon from "../../assets/img/bag-plus.svg";
import classes from "./Product.module.css";
import { useCart } from "../../hooks/useCart";
import { useToast } from "../../hooks/useToast";
import { Link } from "react-router-dom";

export default function Product({
  id,
  name,
  shortName,
  price,
  img,
  cpu,
  gpu,
  ram,
}) {
  const formatted = Number(price).toLocaleString("fa-IR");
  const { addToCart } = useCart();

  const product = {
    id,
    name,
    shortName,
    price,
    img,
    cpu,
    gpu,
    ram,
  };
  const { showToast } = useToast();
  function handleClick() {
    addToCart(product);
    showToast("محصول به سبد خرید اضافه شد");
  }

  return (
    <Link
      style={{ textDecoration: "none", color: "black" }}
      to={`/products/${id}`}
    >
      <div className={`swiper-slide ${classes.swiperSlide} ${classes.product}`}>
        <img src={img} alt={name} />

        <strong>
          <p className={classes.productName}>{name}</p>
        </strong>

        <div className={classes.div}>
          <div className={classes.priceBox}>
            <span className={classes.productName}>
              {formatted}
              <span>
                <img className={classes.toman} src={toman} alt="" />
              </span>
            </span>

            <button
              className={`btn btn-secondary ${classes.buton}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();

                handleClick();
              }}
            >
              <img
                className={classes.bagIcon}
                src={btnIcon}
                alt="افزودن به سبد خرید"
              />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
