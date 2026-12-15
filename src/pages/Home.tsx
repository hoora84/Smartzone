import phoneImage from "../assets/home1.png";
import { useEffect, useRef, useState } from "react";
import secondImage from "../assets/1000_F_549405094_kZTowHMVo5ba1esZzJ6uuQ0vzvrFMD97.png"

function CountUp({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          setCount(Math.floor(progress * end));

          if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.5 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <h3 ref={ref} className="big-number">
      {count}+
    </h3>
  );
}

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
            <CountUp end={120} />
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

            <div className="home-image-wrapper box-image">
  <img src={secondImage} alt="Shopping" className="home-image" />
</div>
          </div>

        </div>
      </div>
    </>
  );
}