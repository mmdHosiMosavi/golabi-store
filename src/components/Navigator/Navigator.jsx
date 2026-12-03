import { NavLink } from "react-router-dom";
import cart from "../../assets/img/cart.svg";
import house from "../../assets/img/house.svg";
import laptop from "../../assets/img/laptop.svg";
import classes from "./Navigator.module.css";

export default function Navigator() {
  return (
    <div id={classes.navigator}>
      <NavLink
        to="/cart"
        className={({ isActive }) => (isActive ? classes.activeLink : "")}
      >
        <div className={classes.navItem}>
          <img src={cart} alt="" />
          <p>سبد خرید</p>
        </div>
      </NavLink>

      <NavLink
        to="/"
        end
        className={({ isActive }) => (isActive ? classes.activeLink : "")}
      >
        <div className={classes.navItem}>
          <img src={house} alt="" />
          <p>خانه</p>
        </div>
      </NavLink>

      <NavLink
        to="/products"
        className={({ isActive }) => (isActive ? classes.activeLink : "")}
      >
        <div className={classes.navItem}>
          <img src={laptop} alt="" />
          <p>محصولات</p>
        </div>
      </NavLink>
    </div>
  );
}
