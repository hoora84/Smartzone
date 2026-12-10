
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../supabase";

export default function SellerDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } =
        await supabase.auth.getSession();

      if (!session) {
        navigate("/seller-login", { replace: true });
        setLoading(false);
        return;
      }

      const currentUser = session.user;

      if (!currentUser.email_confirmed_at) {
        await supabase.auth.signOut();
        navigate("/seller-login", { replace: true });
        return;
      }

      if (currentUser.user_metadata?.account_type !== "seller") {
        navigate("/", { replace: true });
        return;
      }

      setUser(currentUser);
      setLoading(false);
    };

    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") {
        setUser(null);
        navigate("/", { replace: true });
      } else if (session?.user) {
        setUser(session.user);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [navigate]);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout failed:", error.message);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!user) {
    return null;
  }

  const sellerName =
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email ||
    "Seller";

  const profilePicture =
    user.user_metadata?.avatar_url ||
    user.user_metadata?.picture;

  const profileLetter = sellerName.charAt(0).toUpperCase();

  return (
    <div className="seller-dashboard">

      <header className="dashboard-header">

        {/* LEFT SIDE: Seller profile */}
        <div className="profile-container">

          <button
            className="profile-button"
            onClick={() => setShowMenu(!showMenu)}
          >
            {profilePicture ? (
              <img
                src={profilePicture}
                alt="Seller Profile"
                className="profile-picture"
              />
            ) : (
              <span className="profile-initial">
                {profileLetter}
              </span>
            )}

            <span>{sellerName}</span>
            <span>⌄</span>
          </button>

          {showMenu && (
            <div className="profile-dropdown">

              <strong>{sellerName}</strong>
              <p>{user.email}</p>

              <button onClick={handleLogout}>
                Logout
              </button>

            </div>
          )}

        </div>

        {/* RIGHT SIDE: Website name */}
        <h2>SmartZone</h2>

      </header>

      <main className="dashboard-content">
        <h1>Welcome to SmartZone Seller Dashboard!</h1>

        <p>Welcome, {sellerName}</p>

        <p>Email: {user.email}</p>
      </main>

    </div>
  );
}
