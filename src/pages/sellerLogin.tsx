import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

export default function SellerLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      return;
    }

    if (data.user?.user_metadata?.account_type !== "seller") {
      await supabase.auth.signOut();
      setError("This is not a seller account. Please sign up as a seller.");
      return;
    }

    navigate("/seller-products", { replace: true });
  };

  return (
    <div className="auth-page">
      <div className="auth-box">

        <h1>Seller Login</h1>

        <p>Welcome back to SmartZone!</p>

        <form onSubmit={handleLogin}>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

        </form>

        {error && <p className="login-error">{error}</p>}

        <p>
          Don't have a seller account?{" "}
          <Link to="/seller-signup">Sign Up</Link>
        </p>

      </div>
    </div>
  );
}