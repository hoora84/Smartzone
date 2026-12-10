import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import { Link } from "react-router-dom";

export default function SellerLogin() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleGoogleLogin = async () => {
    setError("");

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/seller-dashboard`,
      },
    });

    if (error) {
      setError(error.message);
    }
  };

  return (
    <div className="seller-login-page">
      <div className="seller-login-box">

        <h1>Welcome to SmartZone!</h1>

        <h2>Seller Login</h2>

        <p>
          Sign in with your Google account to continue
          to your seller dashboard.
        </p>

        <button
          className="google-login-button"
          onClick={handleGoogleLogin}
        >
          Continue with Google
        </button>

        {error && (
          <p className="login-error">{error}</p>
        )}

        <button
          className="back-button"
          onClick={() => navigate("/seller")}
        >
          Back to Seller Page
        </button>

        <p>
  Don't have a seller account?{" "}
  <Link to="/seller-signup">
    Sign Up
  </Link>
</p>

      </div>
    </div>
  );
}