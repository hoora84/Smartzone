// import phoneImage from "../assets/mobile_phone.jpg";
import aboutImage from "../assets/images.jpg";

export default function Home() {
  return (
    <>
      <div
        className="home-container"
        // style={{ backgroundImage: `url(${phoneImage})` }}
      >
        <div className="home-content">
          <h1>Welcome to SmartZone</h1>

          <p>Your trusted smartphone marketplace.</p>

          <h2>Discover Your Next Smartphone</h2>

          <p>Buy and sell smartphones at great prices.</p>
        </div>
      </div>

      <div
        id="about"
        className="home-container"
        style={{ backgroundImage: `url(${aboutImage})` }}
      >
        <div className="about-content">

          <p>
            SmartZone is an online marketplace for
            buying and selling smartphones.
          </p>

          <h2>Our Mission</h2>

          <p>
            Our mission is to make smartphone buying
            and selling simple, convenient and reliable.
          </p>

          <h2>What We Offer</h2>

          <ul>
            <li>Latest smartphones</li>
            <li>New and used phones</li>
            <li>Easy phone searching</li>
            <li>A platform to sell your phone</li>
          </ul>

        </div>
      </div>
    </>
  );
}