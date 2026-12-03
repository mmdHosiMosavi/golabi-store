import classes from "./EarlyAccess.module.css";

import { Link } from "react-router-dom";

import slider1 from "../../assets/img/slider1.webp";
import slider2 from "../../assets/img/slider2.webp";
import slider3 from "../../assets/img/slider3.webp";

import lenovo from "../../assets/img/lenovo-logo.svg";
import asus from "../../assets/img/asus-logo.svg";
import microsoft from "../../assets/img/microsoft-logo.svg";
import apple from "../../assets/img/apple-logo.svg";
import hp from "../../assets/img/hp-logo.svg";
import acer from "../../assets/img/acer-logo.svg";

export default function EarlyAccess() {
  return (
    <div id={classes.first}>
      <div id={classes.slider}>
        <div
          id="carouselExampleFade"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <Link to="/products">
                <img src={slider1} className="d-block w-100" alt="slider" />
              </Link>
            </div>

            <div className="carousel-item">
              <Link to="/products/lenovo">
                <img src={slider2} className="d-block w-100" alt="slider" />
              </Link>
            </div>

            <div className="carousel-item">
              <Link to="/products/asus">
                <img src={slider3} className="d-block w-100" alt="slider" />
              </Link>
            </div>
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleFade"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleFade"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>
      <div id={classes.lists}>
        <h2 id={classes.listDesc}>دسته‌بندی‌ها</h2>
        <div id={classes.items}>
          <Link to="/products/acer" id={classes.acer}>
            <div>
              <img src={acer} alt="acer" />
            </div>
            <p className={classes.listText}>ایسر</p>
          </Link>

          <Link to="/products/hp" id={classes.hp}>
            <div>
              <img src={hp} alt="hp" />
            </div>
            <p className={classes.listText}>اچ‌پی</p>
          </Link>
          <Link to="/products/apple" id={classes.apple}>
            <div>
              <img src={apple} alt="apple" />
            </div>
            <p className={classes.listText}>اپل</p>
          </Link>
          <Link to="/products/microsoft" id={classes.surface}>
            <div>
              <img src={microsoft} alt="microsoft" />
            </div>
            <p className={classes.listText}>سرفیس</p>
          </Link>

          <Link to="/products/asus" id={classes.asus}>
            <div>
              <img src={asus} alt="asus" />
            </div>
            <p className={classes.listText}>ایسوس</p>
          </Link>
          <Link to="/products/lenovo" id={classes.lenovo}>
            <div>
              <img src={lenovo} alt="lenovo" />
            </div>
            <p className={classes.listText}>لنوو</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
