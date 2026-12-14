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


  

    </div>
  );
}
