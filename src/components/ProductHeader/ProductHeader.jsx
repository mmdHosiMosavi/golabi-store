import { Link, useNavigate } from "react-router-dom";
import classes from "./ProductHeader.module.css";
import logo from "../../assets/img/main.webp";
import caret from "../../assets/img/caret-left.svg";

export default function ProductHeader({ h2 }) {
  const navigate = useNavigate();

  return (
    <header id={classes.header}>
      <Link to="/">
        <img className={classes.mainLogo} src={logo} alt="logo" />
      </Link>

      <h2 className={classes.productText}>{h2}</h2>

      <Link onClick={() => navigate(-1)}>
        <img className={classes.backLogo} src={caret} alt="بازگشت" />
      </Link>
    </header>
  );
}
