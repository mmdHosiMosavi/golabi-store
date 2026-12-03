import { useCart } from "../../hooks/useCart";
import toman from "../../assets/img/toman.svg";
import trash from "../../assets/img/trash.svg";
import classes from "./Cart.module.css";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    downCrease,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart();
  const [isButtonClicked, setIsButtonClicked] = useState(false);
  const [mainText, setMainText] = useState("ادامه خرید");

  function handleContinBtn() {
    setIsButtonClicked(true);
    setMainText(
      <div className="spinner-border" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>,
    );
    clearCart();
  }

  return (
    <>
      <main id="main">
        {cart.map((p) => (
          <Link
            style={{ textDecoration: "none", color: "black" }}
            to={`/products/${p.id}`}
          >
            <div className={classes.product} key={p.id}>
              <img
                src={p.img}
                className={classes.productImage}
                alt={p.shortName}
              />

              <div className={classes.info}>
                <h6>{p.shortName}</h6>

                <p>
                  {p.cpu} | {p.gpu} | {p.ram}
                </p>

                <span>
                  {Number(p.qty * p.price).toLocaleString("fa-IR")}
                  <img src={toman} className={classes.toman} alt="تومان" />
                </span>
              </div>

              <div
                className={classes.buttonBox}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <div className={classes.quantityStepper}>
                  <button
                    className={classes.button}
                    onClick={() => increaseQuantity(p.id)}
                  >
                    +
                  </button>

                  <span>{p.qty.toLocaleString("FA-iR")}</span>

                  <button
                    className={classes.button}
                    onClick={() => downCrease(p.id)}
                  >
                    −
                  </button>
                  <button
                    className={classes.img}
                    onClick={() => removeFromCart(p.id)}
                  >
                    <img className={classes.img} src={trash} alt="" />
                  </button>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </main>
      {cart.length > 0 && (
        <footer>
          <div className={classes.divs}>
            <span className={classes.data}>تعداد محصولات:</span>{" "}
            <span>{totalItems.toLocaleString("FA-iR")} عدد</span>
          </div>
          <div style={{ width: "80%", margin: "0 0 0 o" }}>
            <hr />
          </div>
          <div className={classes.divs} style={{ marginBottom: "16px" }}>
            <span className={classes.data}>مجموع قیمت: </span>
            <span>
              {totalPrice.toLocaleString("FA-iR")}

              <img className={classes.completeToman} src={toman} alt="" />
            </span>
          </div>

          <button
            className={`btn btn-success ${classes.completeButton}`}
            disabled={isButtonClicked}
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
          >
            {mainText}
          </button>
        </footer>
      )}
      <div
        className="modal fade"
        id="exampleModal"
        tabindex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">از خرید خود مطمئن هستید؟</div>
            <div className="modal-footer">
              <button
                onClick={handleContinBtn}
                type="button"
                className="btn btn-success"
                data-bs-dismiss="modal"
              >
                تکمیل خرید
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={classes.empty}>
        {cart.length === 0 && <p>سبد خرید شما خالی است!</p>}
      </div>
    </>
  );
}
