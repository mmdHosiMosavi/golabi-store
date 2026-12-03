import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import amazing from "../../assets/img/amazing.png";
import amazingIcon from "../../assets/img/amazing-icon.png";
import { PRODUCT } from "../../lib/data";
import Product from "./Product";
import classes from "./Products.module.css";

export default function Products() {
  return (
    <main id={classes.main}>
      <Swiper
        className={`mySwiper ${classes.swiperClass}`}
        slidesPerView="auto"
        spaceBetween={12}
      >
        <SwiperSlide
          className={`${classes.swiperSlide} ${classes.productLink}`}
          style={{ margin: "0 12px" }}
        >
          <Link to="/products">
            <img src={amazing} alt="" />
            <img src={amazingIcon} alt="" />
            <p className={classes.showAll}>مشاهده همه</p>
          </Link>
        </SwiperSlide>

        {PRODUCT.slice(5, 15).map((p) => (
          <SwiperSlide key={p.id} className={classes.swiperSlide}>
            <Product {...p} />
          </SwiperSlide>
        ))}
      </Swiper>
    </main>
  );
}
