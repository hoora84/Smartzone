
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../supabase";

export default function BuyerSignup() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data, error: signupError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            account_type: "buyer",
          },
        },
      });

      if (!signupError && data.session) {
        navigate("/buyer-products");
        return;
      }

      if (
        signupError?.message.toLowerCase().includes("already registered")
      ) {
        const { data: loginData, error: loginError } =
          await supabase.auth.signInWithPassword({
            email,
            password,
          });

        if (loginError) {
          setError("This account already exists. Please check your password.");
          return;
        }

        if (loginData.user?.user_metadata?.account_type !== "buyer") {
          await supabase.auth.signOut();
          setError("This email is not registered as a buyer account.");
          return;
        }

        navigate("/buyer-products");
        return;
      }

      if (signupError) {
        setError(signupError.message);
        return;
      }

      setError(
        "Please check your email confirmation settings in Supabase."
      );
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1>Buyer Sign Up</h1>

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
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Please wait..." : "Create Account"}
          </button>
        </form>

        <p>
          Already have an account? <Link to="/buyer-login">Login</Link>
        </p>
      </div>
    </div>
  );
}
