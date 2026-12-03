import classes from "./Trust.module.css";

import headset from "../../assets/img/headset.svg";
import countdown from "../../assets/img/countdown.svg";
import truck from "../../assets/img/truck.svg";
import checkTick from "../../assets/img/check-tick.svg";

export default function Trust() {
  return (
    <footer>
      <div className={classes.featureList}>
        <h5 className={classes.h5}>اعتماد به ما</h5>

        <div className={classes.features}>
          <div className={classes.featuresItem}>
            <img className={classes.featuresIcon} src={headset} alt="" />
            <p className={classes.featuresText}>پشتیبانی ۲۴/۷</p>
          </div>

          <div className={classes.featuresItem}>
            <img className={classes.featuresIcon} src={countdown} alt="" />
            <p className={classes.featuresText}>۷ روز ضمانت</p>
          </div>

          <div className={classes.featuresItem}>
            <img className={classes.featuresIcon} src={truck} alt="" />
            <p className={classes.featuresText}>ارسال سریع</p>
          </div>

          <div className={classes.featuresItem}>
            <img className={classes.featuresIcon} src={checkTick} alt="" />
            <p className={classes.featuresText}>ضمانت اصالت</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
