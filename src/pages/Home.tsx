import phoneImage from "../assets/home1.png";

export default function Home() {
  return (
    <>
      <div className="home-container home-first">
        <h1 className="welcome-text">
          Welcome
          <br />
          <span className="spacer">Welco</span>To SmartZone
        </h1>

        <div className="home-image-wrapper">
  <img src={phoneImage} alt="Smartphone" className="home-image" />
</div>

        <p className="tagline">
          The ultimate
          <br />
          phone shopping is here
        </p>

        <p className="bye-text">
          Bye Bye! see you later
          <br />
          with new updated versions
        </p>
      </div>

      {/* SECOND SECTION */}
      <div id="about" className="second-section">

        <h2 className="benefits-text">
          One simple shopping.
          <br />
          Many <span className="benefits-light">wowser benefits.</span>
        </h2>

        <p className="benefits-subtext">
          Discover the latest technology at affordable prices.
          <br />
          Powerful performance and long-lasting battery life.
          <br />
          Shop now and stay with smart technology!
        </p>

        <div className="rect-area">

          <div className="mirror-box tall">
            <h2 className="box-top-text">Get Up to</h2>
            <h3 className="big-number">120+</h3>
            <p className="box-sub">online shops</p>
            <p>
              Explore the newest phones from top brands
              with the latest features and designs.
            </p>
          </div>

          <div className="mirror-box wide">
            <div className="wide-text">
              <h2 className="box-top-text wide-top">
                Shop anywhere.
                <br />
                <span className="light-text">Track here.</span>
              </h2>

              <p>
                Post your phone in minutes, set your own price
                <br />
                and reach buyers all over the country.
                <br />
                It doesn't matter which platform you shop on.
                <br />
                You can track everything here.
                <br />
                And import earlier orders too.
              </p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}