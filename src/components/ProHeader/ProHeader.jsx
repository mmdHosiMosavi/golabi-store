import { Link, useNavigate } from "react-router-dom";
import cart from "../../assets/img/cart.svg";
import classes from "./ProductHeader.module.css";
import caret from "../../assets/img/caret-left.svg";

export default function ProHeader({ h2 }) {
  const navigate = useNavigate();

  return (
    <header id={classes.header}>
      <Link to="/cart">
        <img src={cart} alt="logo" />
      </Link>

      <h2 className={classes.productText}>{h2}</h2>

      <Link onClick={() => navigate(-1)}>
        <img className={classes.backLogo} src={caret} alt="بازگشت" />
      </Link>
    </header>
  );
}
