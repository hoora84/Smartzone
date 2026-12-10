
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";

export default function BuyerSignup() {

  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async (e: React.FormEvent) => {

    e.preventDefault();

    setError("");
    setMessage("");

    const { data, error } = await supabase.auth.signUp({

      email: email,
      password: password,

      options: {
        data: {
          full_name: fullName,
          account_type: "buyer"
        }
      }

    });

    if (error) {
      setError(error.message);
      return;
    }

    if (data.session) {
      navigate("/about");
    } else {
      setMessage(
        "Account created! Please check your email to confirm your account, then log in."
      );
    }

  };

  return (
    <div className="auth-page">

      <div className="auth-box">

        <h1>Buyer Signup</h1>

        <p>Create your SmartZone buyer account.</p>

        <form onSubmit={handleSignup}>

          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />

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
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Create Account
          </button>

        </form>

        {error && <p className="login-error">{error}</p>}

        {message && <p>{message}</p>}

        <p>
          Already have an account?{" "}
          <Link to="/buyer-login">Login</Link>
        </p>

      </div>

    </div>
  );
}
