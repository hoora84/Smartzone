import phoneImage from "../assets/images.jpg";

export default function About() {
  return (
     <div
        className="home-container"
        style={{ backgroundImage: `url(${phoneImage})` }}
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
  );
}


