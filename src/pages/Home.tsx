
import phoneImage from "../assets/mobile_phone.jpg";

export default function Home() {

    return (

    
    <div
        className="home-container"
        style={{ backgroundImage: `url(${phoneImage})` }}
    >
        <div className="home-content">
            <h1>Welcome to SmartZone</h1>

            <p>Your trusted smartphone marketplace.</p>

            <h2>Discover Your Next Smartphone</h2>

            <p>Buy and sell smartphones at great prices.</p>
        </div>
    </div>
);
}


