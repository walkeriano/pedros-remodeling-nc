import "./FinancingAd.css";
import gift from "../../assets/icons/gift.svg";
import arrow from "../../assets/icons/arrow.svg";
import bgFinancyBanner from "../../assets/img/ad-image.jpg";

export default function FinancingAd() {
  return (
    <a href="https://www.goodleap.dev/pedrosremodelingandhomeimprovementsinc/bfadfec8-be51-4cef-9152-91b5a919e72f"  target="_blank" className="box-animation">
      <div className="box-gift">
        <img src={gift} alt="icon-btn" />
      </div>
      <h2 className="title-box">financing<br/>service<br/>available</h2>
      <button className="button-box">
        aply now
        <span>
          <img src={arrow} alt="icon-btn" />
        </span>
      </button>
      <div className="container">
        <span></span>
        <img
          className="header-house-bg-two"
          src={bgFinancyBanner}
          alt="bg-page"
        />
      </div>
    </a>
  );
}
