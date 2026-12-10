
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

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "./supabase";




function Navigation() {

  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {

    // Get the current login session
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

  const handleLogout = async () => {

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error(error.message);
      return;
    }

    setShowProfile(false);
    navigate("/about");
  };

  if (location.pathname === "/seller-dashboard") {
    return null;
  }

  const isSellerPage =
    location.pathname === "/seller" ||
    location.pathname === "/seller-login" ||
    location.pathname === "/seller-signup";

  const isBuyerPage =
    location.pathname === "/about" ||
    location.pathname === "/buyer-login" ||
    location.pathname === "/buyer-signup";

  const buyerName =
    user?.user_metadata?.full_name ||
    user?.email;

  const profileLetter =
    (buyerName?.charAt(0) || "B").toUpperCase();

  return (
    <nav>

      <h2>SmartZone</h2>

      <div>

        <Link to="/">Home</Link>

        {" | "}

        <Link to="/about">About</Link>

        {" | "}

        {!isSellerPage && (
          <Link to="/seller" className="seller-button">
            Become a Seller
          </Link>
        )}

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

        {isBuyerPage && user && (
          <div className="buyer-profile">

            <button
              className="buyer-profile-button"
              onClick={() => setShowProfile(!showProfile)}
            >
              {profileLetter}
            </button>

            {showProfile && (
              <div className="buyer-profile-dropdown">

                <strong>{buyerName}</strong>

                <p>{user.email}</p>

                <button onClick={handleLogout}>
                  Logout
                </button>

              </div>
            )}

          </div>
        )}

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

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/seller" element={<Seller />} />

        {/* BUYER PAGES */}
        <Route path="/buyer-login" element={<BuyerLogin />} />

        <Route path="/buyer-signup" element={<BuyerSignup />} />

        {/* SELLER PAGES */}
        <Route path="/seller-login" element={<SellerLogin />} />

        <Route path="/seller-signup" element={<SellerSignup />} />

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
