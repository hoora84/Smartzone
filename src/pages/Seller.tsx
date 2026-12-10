import { useNavigate } from "react-router-dom";
import phoneImage from "../assets/phone 1.jpg";
import sellerImage2 from "../assets/phone 2.jpg";
import sellerImage3 from "../assets/phone 3.jpg";

export default function Seller() {
  const navigate = useNavigate();

  return (
    <div className="seller-page">

      {/* SECTION 1 - Main Background Image */}
      <section
        className="seller-hero"
        style={{ backgroundImage: `url(${phoneImage})` }}
      >
        <div className="seller-content">
          <h1>Become a Seller</h1>

          <p>
            Welcome to SmartZone!
            Start selling your smartphones with us.
          </p>

          <button onClick={() => navigate("/seller-login")}>Register as a Seller</button>
        </div>
      </section>


      {/* SECTION 2 - First Additional Image */}
      <section className="seller-section">

        <div className="seller-image">
          <img src={sellerImage2} alt="Smartphone selling" />
        </div>

        <div className="seller-text">
          <h1>Start Your Selling Journey</h1>

          <p>
            SmartZone provides an easy platform
            to sell your smartphones. Connect with
            customers and showcase your products
            in one convenient place.
          </p>
        </div>

      </section>


      {/* SECTION 3 - Second Additional Image */}
      <section className="seller-section reverse">

        <div className="seller-image">
          <img src={sellerImage3} alt="Smartphone marketplace" />
        </div>

        <div className="seller-text">
          <h1>Reach More Customers</h1>

          <p>
            Promote your smartphones through
            SmartZone. Give customers the opportunity
            to discover your products and contact
            you easily.
          </p>
        </div>

      </section>

    </div>
  );
}
