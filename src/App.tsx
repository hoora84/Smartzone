
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate
} from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Seller from "./pages/Seller";

import BuyerLogin from "./pages/BuyerLogin";
import BuyerSignup from "./pages/BuyerSignup";

import SellerLogin from "./pages/sellerLogin";
import SellerSignup from "./pages/SellerSignup";

import SellerDashboard from "./pages/SellerDashboard";
import BuyerProducts from "./pages/BuyerProducts";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabase";


function Navigation() {

  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);

  // Get current login session
  useEffect(() => {

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for login and logout changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };

  }, []);


  // Logout function
  const handleLogout = async () => {

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(error.message);
      return;
    }

    setUser(null);
    navigate("/about", { replace: true });
  };


  // Hide navigation on seller dashboard
  if (location.pathname === "/seller-dashboard") {
    return null;
  }


  // Seller pages
  const isSellerPage =
    location.pathname === "/seller" ||
    location.pathname === "/seller-login" ||
    location.pathname === "/seller-signup";


  // Buyer pages
  const isBuyerPage =
    location.pathname === "/about" ||
    location.pathname === "/buyer-login" ||
    location.pathname === "/buyer-signup" ||
    location.pathname === "/buy-products";


  // Check buyer account
  const isBuyer =
    user?.user_metadata?.account_type === "buyer";


  return (
    <nav>

      <h2>SmartZone</h2>

      <div>

        <Link to="/">Home</Link>

        {" | "}

        <Link to="/about">About</Link>

        {" | "}


        {/* BECOME A SELLER */}
        {!isSellerPage && (
          <Link to="/seller" className="seller-button">
            Become a Seller
          </Link>
        )}


        {/* BUYER LOGIN AND SIGNUP */}
        {isBuyerPage && !user && (
          <>
            <Link to="/buyer-login" className="login-button">
              LOGIN
            </Link>

            <Link to="/buyer-signup" className="signup-button">
              SIGNUP
            </Link>
          </>
        )}


        {/* BUYER LOGOUT BUTTON */}
        {isBuyerPage && isBuyer && (
          <button
            className="logout-button"
            onClick={handleLogout}
          >
            LOGOUT
          </button>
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

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* ABOUT */}
        <Route path="/about" element={<About />} />

        {/* SELLER */}
        <Route path="/seller" element={<Seller />} />


        {/* BUYER PAGES */}
        <Route
          path="/buyer-login"
          element={<BuyerLogin />}
        />

        <Route
          path="/buyer-signup"
          element={<BuyerSignup />}
        />

        <Route
          path="/buy-products"
          element={<BuyerProducts />}
        />


        {/* SELLER PAGES */}
        <Route
          path="/seller-login"
          element={<SellerLogin />}
        />

        <Route
          path="/seller-signup"
          element={<SellerSignup />}
        />


        {/* SELLER DASHBOARD */}
        <Route
          path="/seller-dashboard"
          element={<SellerDashboard />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
