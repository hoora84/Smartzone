import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function PersonIcon() {
  return (
    <svg
      className="person-icon"
      viewBox="0 0 24 24"
      width="32"
      height="32"
      fill="currentColor"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6z" />
    </svg>
  );
}

export default function Seller() {
  const navigate = useNavigate();

  const rowRef = useRef<HTMLDivElement>(null);
const [visible, setVisible] = useState(false);

useEffect(() => {
  const el = rowRef.current;
  if (!el) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    },
    { threshold: 0.2 }
  );

  observer.observe(el);

  return () => observer.disconnect();
}, []);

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

         <div className="testimonial-box">

    <h2 className="testimonials-title">Testimonials</h2>

    <div className={`steps-row ${visible ? "show" : ""}`} ref={rowRef}>

  <div className="step-box step-1">
    <span className="quote-mark">“</span>
   <p>
    Amazing shopping experience! This website offers a wide range of
    smartphones at reasonable prices. The product details are clear, and
    finding my favourite phone was very easy. Highly recommended!
  </p>

  <div className="comment-author">
  <PersonIcon />
  <span>Sarah Williams</span>
</div>
  </div>

  <div className="step-box step-2">
    <span className="quote-mark">“</span>
     <p>
    I really love this phone shopping website! It is user-friendly, easy
    to navigate, and provides all the information I need before
    purchasing. I had a wonderful experience shopping here.
  </p>

  <div className="comment-author">
  <PersonIcon />
  <span>John David</span>
</div>
  </div>

  <div className="step-box step-3">
    <span className="quote-mark">“</span>
     <p>
    One of the best websites for smartphone shopping! The designs are
    attractive, the prices are affordable, and comparing different phone
    models is simple. I would definitely recommend this website to others.
  </p>

  <div className="comment-author">
  <PersonIcon />
  <span>Michael Fernando</span>
</div>
  </div>

  </div>
  </div>

</section>


  

    </div>
  );
}
