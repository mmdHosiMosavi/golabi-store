import circle from "../../assets/img/green-circle.svg";
import toman from "../../assets/img/toman.svg";
import cart from "../../assets/img/add-to-cart.svg";
import classes from "./AllProduct.module.css";
import { useCart } from "../../hooks/useCart";
import { useToast } from "../../hooks/useToast";
import { Link } from "react-router-dom";

export default function AllProduct({
  id,
  shortName,
  price,
  img,
  cpu,
  gpu,
  ram,
}) {
  const { showToast } = useToast();
  const { addToCart } = useCart();
  const p = { id, shortName, price, img, cpu, gpu, ram };
  function handleClick() {
    addToCart(p);
    showToast("محصول به سبد خرید اضافه شد");
  }
  return (
    <Link
      style={{ textDecoration: "none", color: "black" }}
      to={`/products/${id}`}
    >
      <div className={classes.product}>
        <img className={classes.productImage} src={img} alt="" />

        <div className={classes.info}>
          <h6>{shortName}</h6>

          <p>
            {cpu} | {gpu} | {ram}
          </p>

          <p>
            <img className={classes.circle} src={circle} alt="" />
            <span className={classes.margin}>موجود</span>
          </p>

          <span>
            {Number(price).toLocaleString("fa-IR")}
            <span>
              <img
                className={`${classes.toman} ${classes.margin}`}
                src={toman}
                alt="toman"
              />
            </span>
          </span>
        </div>

        <div className={classes.buttonBox}>
          <button
            className="btn btn-dark"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();

              handleClick();
            }}
          >
            <img src={cart} alt="" />
          </button>
        </div>
      </div>
    </Link>
  );
}
