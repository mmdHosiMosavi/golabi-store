import { Link } from "react-router-dom";
import classes from "./Header.module.css";
import logo from "../../assets/img/main.webp";

export default function Header() {
  return (
    <header>
      <Link to="/" className={classes.logo}>
        <img src={logo} className={classes.img} alt="Logo" />
        <h2 className={classes.h2}>فروشگاه تخصصی لپتاپ گلابی</h2>
      </Link>
    </header>
  );
}
