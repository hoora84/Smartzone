
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabase";

function SellerSignup() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
  email,
  password,
  options: {
    emailRedirectTo: `${window.location.origin}/seller-dashboard`,
    data: {
      full_name: fullName,
      account_type: "seller",
    },
  },
});

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (data.session) {
      navigate("/seller-dashboard");
    } else {
      setMessage(
        "Registration successful! Please confirm your email and click the verification link."
      );
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1>Seller Registration</h1>
        <p>Create your SmartZone seller account</p>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          {error && (<p className="error-message">{error}</p>)}
          {message && (<p className="success-message">{message}</p>)}

          <button type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register as a Seller"}
          </button>
        </form>

        <p>
          Already have an account?{" "}
          <Link to="/seller-login">Seller Login</Link>
        </p>
      </div>
    </div>
  );
}

export default SellerSignup;
