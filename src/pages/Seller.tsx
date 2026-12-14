import { useNavigate } from "react-router-dom";


export default function Seller() {
  const navigate = useNavigate();

  return (
    <div className="seller-page">

      {/* SECTION 1 - Main Background Image */}
      <section
        className="seller-hero"
        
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

      <section className="seller-steps">

  <div className="step-box step-1">
    <span className="quote-mark">“</span>
    <h2>Create your account</h2>
    <p>Sign up as a seller in a few seconds with your email.</p>
  </div>

  <div className="step-box step-2">
    <span className="quote-mark">“</span>
    <h2>Post your phone</h2>
    <p>Add the details, price and a photo of your phone.</p>
  </div>

  <div className="step-box step-3">
    <span className="quote-mark">“</span>
    <h2>Reach buyers</h2>
    <p>Buyers see your phone and you can update it any time.</p>
  </div>

</section>


  

    </div>
  );
}
