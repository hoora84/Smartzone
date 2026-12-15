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
import BuyerProducts from "./pages/BuyerProducts";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabase";

import MyOrders from "./pages/MyOrders";
import SellerOrders from "./pages/SellerOrders";


function Navigation() {

  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [showEmail, setShowEmail] = useState(false);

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

    // Redirect to Home page after logout
    navigate("/", { replace: true });
  };


  // ABOUT BUTTON: go to Home and scroll to the second section
  const goToAbout = () => {
    if (location.pathname !== "/") navigate("/");

    setTimeout(() => {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };


  // Hide navigation on seller dashboard
  if (location.pathname === "/seller-dashboard") {
    return null;
  }


  // Buyer login page: floating navigation
if (location.pathname === "/buyer-login") {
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

// Buyer signup page: floating navigation
if (location.pathname === "/buyer-signup") {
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

// Buyer products page: floating navigation
if (location.pathname === "/buy-products") {
  return (
    <nav className="nav-floating">
      <h2>SmartZone</h2>

      <div className="nav-center"></div>

      <div className="nav-right">
  <button className="cart-button" aria-label="Cart" onClick={() => navigate("/my-orders")}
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

// My orders page: floating navigation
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

// Seller login page: floating navigation
if (location.pathname === "/seller-login") {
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

// Seller signup page: floating navigation
if (location.pathname === "/seller-signup") {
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


// Seller products page: floating navigation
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

// Seller orders page: floating navigation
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

  // Buyer login page: only the "Go to Home" button
  if (location.pathname === "/buyer-login") {
    return (
      <nav>
        <h2>SmartZone</h2>

        <div className="nav-links">
          <Link to="/" className="login-button">
            Go to Home
          </Link>
        </div>
      </nav>
    );
  }


  // Seller pages
  const isSellerPage =
    location.pathname === "/seller" ||
    location.pathname === "/seller-login" ||
    location.pathname === "/seller-signup";


  // Home page
  const isHomePage = location.pathname === "/";


  // Any logged-in user
  const isLoggedIn = !!user;
  const initial = (
  user?.user_metadata?.full_name || user?.email || "?"
).charAt(0).toUpperCase();


  // Home page: floating navigation
  if (isHomePage) {
    return (
      <nav className="nav-floating">
        <h2>SmartZone</h2>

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

      {showEmail && <div className="email-dropdown">{user?.email}</div>}
    </div>
  )}

  <Link to="/seller" className="seller-button">
    Become a Seller
  </Link>
</div>
      </nav>
    );
  }

  // Become a Seller page: floating navigation
if (location.pathname === "/seller") {
  return (
    <nav className="nav-floating">
      <h2>SmartZone</h2>

      <div className="nav-center">
        <Link to="/seller-login" className="login-button">
          SELLER LOGIN
        </Link>

        <Link to="/seller-signup" className="signup-button">
          SELLER SIGNUP
        </Link>
      </div>

      <Link to="/" className="seller-button">
        Go to Home
      </Link>
    </nav>
  );
}


  // All other pages
  return (
    <nav>

      <h2>SmartZone</h2>

      <div className="nav-links">

        <Link to="/">{isSellerPage ? "Go to Home" : "Home"}</Link>

        {!isSellerPage && (
          <a
            href="/#about"
            onClick={(e) => {
              e.preventDefault();
              goToAbout();
            }}
          >
            About
          </a>
        )}


        {/* BECOME A SELLER BUTTON */}
        {!isSellerPage && (
          <Link to="/seller" className="seller-button">
            Become a Seller
          </Link>
        )}


        {/* SELLER LOGIN AND SIGNUP */}
        {isSellerPage && (
          <>
            <Link to="/seller-login" className="login-button">
              SELLER LOGIN
            </Link>

            <Link to="/seller-signup" className="signup-button">
              SELLER SIGNUP
            </Link>
          </>
        )}

      </div>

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


        {/* SELLER PAGES */}
        <Route path="/seller-login" element={<SellerLogin />} />

        <Route path="/seller-signup" element={<SellerSignup />} />

        <Route path="/seller-products" element={<SellerProducts />} />


        {/* SELLER DASHBOARD */}
        <Route path="/seller-dashboard" element={<SellerDashboard />} />

        <Route path="/my-orders" element={<MyOrders />} />

        <Route path="/seller-orders" element={<SellerOrders />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;