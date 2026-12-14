import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";


type Phone = {
  id: string;
  brand: string;
  model: string;
  storage: string;
  ram: string;
  color: string;
  condition: string;
  price: number;
  description: string;
  image_url: string | null;
};

export default function BuyerProducts() {
  const [phones, setPhones] = useState<Phone[]>([]);
  const [loading, setLoading] = useState(true);

  const [selected, setSelected] = useState<Phone | null>(null);
  const [quantity, setQuantity] = useState("1");
  const [fullName, setFullName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

useEffect(() => {
  window.history.pushState(null, "", window.location.href);

  const goHome = () => navigate("/", { replace: true });
  window.addEventListener("popstate", goHome);

  return () => window.removeEventListener("popstate", goHome);
}, []);

  useEffect(() => {
    const loadPhones = async () => {
      const { data } = await supabase
        .from("phones")
        .select("*")
        .order("created_at", { ascending: false });

      setPhones(data ?? []);

      const { data: { user } } = await supabase.auth.getUser();

      setLoading(false);
    };

    loadPhones();
  }, []);

  const closeModal = () => {
    setSelected(null);
    setQuantity("1");
    setFullName("");
    setContactNumber("");
    setAddress("");
    setPaymentMethod("Cash on Delivery");
    setError("");
  };

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;

    setError("");
    setSubmitting(true);

    const { error: orderError } = await supabase.from("orders").insert({
      phone_id: selected.id,
      quantity: Number(quantity),
      full_name: fullName,
      contact_number: contactNumber,
      address,
      payment_method: paymentMethod,
    });

    setSubmitting(false);

    if (orderError) {
      setError(orderError.message);
      return;
    }

    
    closeModal();
  };

  return (
    <div className="buyer-products-page">

      <div className="buyer-welcome">
        <h1>Available Phones</h1>
        <p>Browse phones posted by sellers</p>
      </div>

      <div className="products-section">
        {loading && <p>Loading...</p>}

        {!loading && phones.length === 0 && <p>No phones posted yet.</p>}

        <div className="products-grid">
          {phones.map((p) => (
            <div className="product-card" key={p.id}>
              {p.image_url && (
                <img src={p.image_url} alt={p.model} className="phone-image" />
              )}
              <h3>{p.brand} {p.model}</h3>
              <p>{p.storage} {p.ram && `/ ${p.ram} RAM`} {p.color && `• ${p.color}`}</p>
              <p>{p.condition}</p>
              {p.description && <p>{p.description}</p>}
              <p><strong>Rs. {p.price}</strong></p>

              <button onClick={() => setSelected(p)}>Buy Now</button>
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="auth-box phone-form-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="modal-close" onClick={closeModal}>
              ✕
            </button>

            <h1>Buy {selected.brand} {selected.model}</h1>

            <form onSubmit={handleOrder}>
              <label>How many do you want?</label>
              <input type="number" min="1" max="10" value={quantity}
                onChange={(e) => setQuantity(e.target.value)} required />

              <label>Full Name</label>
              <input placeholder="Your name" value={fullName}
                onChange={(e) => setFullName(e.target.value)} required />

              <label>Contact Number</label>
              <input type="tel" placeholder="e.g. 0771234567" value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)} required />

              <label>Delivery Address</label>
              <textarea rows={3} placeholder="House no, street, city" value={address}
                onChange={(e) => setAddress(e.target.value)} required />

              <label>Payment Method</label>
              <select value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}>
                <option>Cash on Delivery</option>
                <option>Bank Transfer</option>
                <option>Card</option>
              </select>

              <p className="order-total">
                Total: Rs. {(Number(quantity) || 0) * selected.price}
              </p>

              {error && <p className="error-message">{error}</p>}

              <button type="submit" disabled={submitting}>
                {submitting ? "Placing order..." : "Confirm Order"}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}