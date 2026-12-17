import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate
} from "react-router-dom";

import Home from "./pages/Home";
import Seller from "./pages/Seller";

import BuyerLogin from "./pages/BuyerLogin";
import BuyerSignup from "./pages/BuyerSignup";

import SellerLogin from "./pages/sellerLogin";
import SellerSignup from "./pages/SellerSignup";

import SellerDashboard from "./pages/SellerDashboard";
import SellerProducts from "./pages/SellerProducts";
import SellerOrders from "./pages/SellerOrders";
import BuyerProducts from "./pages/BuyerProducts";
import MyOrders from "./pages/MyOrders";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabase";

const smoothScrollTo = (targetY: number, duration = 1200) => {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();

  const ease = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1);
    window.scrollTo(0, startY + distance * ease(progress));

    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
};

function Navigation() {

  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [showEmail, setShowEmail] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Check the logged-in user
  useEffect(() => {
   
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };

  }, []);


  // LOGOUT FUNCTION
  const handleLogout = async () => {

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(error.message);
      return;
    }

    setUser(null);
    setShowEmail(false);
    setMenuOpen(false);

    // Redirect to Home page after logout
    navigate("/", { replace: true });
  };


  // ABOUT BUTTON: scroll to the second section on the home page
  const goToAbout = () => {
    setMenuOpen(false);
  if (location.pathname !== "/") navigate("/");

  setTimeout(() => {
    const section = document.getElementById("about");

    if (section) {
      const top = section.getBoundingClientRect().top + window.scrollY;
      smoothScrollTo(top, 1200);
    }
  }, 100);
};


  // Any logged-in user
  const isLoggedIn = !!user;

  const isSeller = user?.user_metadata?.account_type === "seller";
  const isBuyer = user?.user_metadata?.account_type === "buyer";

  // User's name and first letter for the letter icon
  const userName =
    user?.user_metadata?.full_name || user?.user_metadata?.name || "";

  const initial = (userName || user?.email || "?").charAt(0).toUpperCase();


  // Hide navigation on seller dashboard
  if (location.pathname === "/seller-dashboard") {
    return null;
  }


  // HOME PAGE
  // HOME PAGE
if (location.pathname === "/") {
  return (
    <nav className={`nav-floating nav-home${menuOpen ? " menu-open" : ""}`}>
      <h2>SmartZone</h2>

      <button
        className="menu-toggle"
        aria-label="Menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className="nav-menu">

        <div className="nav-center">
          <a
            href="/#about"
            onClick={(e) => {
              e.preventDefault();
              goToAbout();
            }}
          >
            About
          </a>

          {!isLoggedIn ? (
            <>
              <Link to="/buyer-login" className="login-button">
                LOGIN
              </Link>

              <Link to="/buyer-signup" className="signup-button">
                SIGNUP
              </Link>
            </>
          ) : (
            <button className="logout-button" onClick={handleLogout}>
              LOGOUT
            </button>
          )}
        </div>

        <div className="nav-right">
          {isLoggedIn && (
            <div className="email-wrapper">
              <button
                className="letter-button"
                aria-label="Account"
                onClick={() => setShowEmail(!showEmail)}
              >
                {initial}
              </button>

              {showEmail && (
                <div className="email-dropdown">
                  <strong>{userName}</strong>
                  <br />
                  {user?.email}
                </div>
              )}
            </div>
          )}

          {isBuyer && (
            <Link to="/buy-products" className="seller-button">
              Dashboard
            </Link>
          )}

          {isSeller ? (
            <Link to="/seller-products" className="seller-button">
              Dashboard
            </Link>
          ) : (
            <Link to="/seller" className="seller-button">
              Become a Seller
            </Link>
          )}
        </div>

      </div>
    </nav>
  );
}
  // BECOME A SELLER PAGE
if (location.pathname === "/seller") {
  return (
    <nav className={`nav-floating nav-home${menuOpen ? " menu-open" : ""}`}>
      <h2>SmartZone</h2>

      <button
        className="menu-toggle"
        aria-label="Menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className="nav-menu">

        <div className="nav-center">
          <Link to="/seller-login" className="login-button">
            SELLER LOGIN
          </Link>

          <Link to="/seller-signup" className="signup-button">
            SELLER SIGNUP
          </Link>
        </div>

        <div className="nav-right">
          <Link to="/" className="seller-button">
            Go to Home
          </Link>
        </div>

      </div>
    </nav>
  );
}


  // LOGIN AND SIGNUP PAGES (buyer and seller): only "Go to Home"
  if (
    location.pathname === "/buyer-login" ||
    location.pathname === "/buyer-signup" ||
    location.pathname === "/seller-login" ||
    location.pathname === "/seller-signup"
  ) {
    return (
      <nav className="nav-floating nav-simple">
        <h2>SmartZone</h2>

        <div className="nav-center"></div>

        <Link to="/" className="seller-button">
          Go to Home
        </Link>
      </nav>
    );
  }


  // BUYER PRODUCTS PAGE: cart icon + logout
  if (location.pathname === "/buy-products") {
    return (
      <nav className="nav-floating">
        <h2>SmartZone</h2>

        <div className="nav-center"></div>

        <div className="nav-right">
          <button
            className="cart-button"
            aria-label="Cart"
            onClick={() => navigate("/my-orders")}
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 7H6" />
            </svg>
          </button>

          <button className="logout-button seller-logout" onClick={handleLogout}>
            LOGOUT
          </button>
        </div>
      </nav>
    );
  }


  // BUYER MY ORDERS PAGE
  if (location.pathname === "/my-orders") {
    return (
      <nav className="nav-floating">
        <h2>SmartZone</h2>

        <div className="nav-center"></div>

        <div className="nav-right">
          <Link to="/buy-products" className="seller-button">
            Back to Phones
          </Link>

          <button className="logout-button seller-logout" onClick={handleLogout}>
            LOGOUT
          </button>
        </div>
      </nav>
    );
  }


  // SELLER PRODUCTS PAGE: My Orders + logout
  if (location.pathname === "/seller-products") {
    return (
      <nav className="nav-floating">
        <h2>SmartZone</h2>

        <div className="nav-center"></div>

        <div className="nav-right">
          <Link to="/seller-orders" className="seller-button">
            My Orders
          </Link>

          <button className="logout-button seller-logout" onClick={handleLogout}>
            LOGOUT
          </button>
        </div>
      </nav>
    );
  }


  // SELLER ORDERS PAGE
  if (location.pathname === "/seller-orders") {
    return (
      <nav className="nav-floating">
        <h2>SmartZone</h2>

        <div className="nav-center"></div>

        <div className="nav-right">
          <Link to="/seller-products" className="seller-button">
            Back to Phones
          </Link>

          <button className="logout-button seller-logout" onClick={handleLogout}>
            LOGOUT
          </button>
        </div>
      </nav>
    );
  }


  // Any other page
  return (
    <nav className="nav-floating">
      <h2>SmartZone</h2>

      <div className="nav-center"></div>

      <Link to="/" className="seller-button">
        Go to Home
      </Link>
    </nav>
  );
}


function App() {

  return (
    <BrowserRouter>

      <Navigation />

      <Routes>

        {/* HOME PAGE */}
        <Route path="/" element={<Home />} />

        {/* SELLER PAGE */}
        <Route path="/seller" element={<Seller />} />


        {/* BUYER PAGES */}
        <Route path="/buyer-login" element={<BuyerLogin />} />

        <Route path="/buyer-signup" element={<BuyerSignup />} />

        <Route path="/buy-products" element={<BuyerProducts />} />

        <Route path="/my-orders" element={<MyOrders />} />


        {/* SELLER PAGES */}
        <Route path="/seller-login" element={<SellerLogin />} />

        <Route path="/seller-signup" element={<SellerSignup />} />

        <Route path="/seller-products" element={<SellerProducts />} />

        <Route path="/seller-orders" element={<SellerOrders />} />


        {/* SELLER DASHBOARD */}
        <Route path="/seller-dashboard" element={<SellerDashboard />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;