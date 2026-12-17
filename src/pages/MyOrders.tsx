import { useEffect, useState } from "react";
import { supabase } from "../supabase";

type Order = {
  id: string;
  quantity: number;
  full_name: string;
  contact_number: string;
  address: string;
  payment_method: string;
  created_at: string;
  phones: {
    brand: string;
    model: string;
    storage: string;
    ram: string;
    color: string;
    condition: string;
    price: number;
    image_url: string | null;
  } | null;
};

export default function MyOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const [openIds, setOpenIds] = useState<string[]>([]);

const toggleDetails = (id: string) => {
  setOpenIds((prev) =>
    prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
  );
};

  useEffect(() => {
    const loadOrders = async () => {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        setLoading(false);
        return;
      }

      const { data } = await supabase
        .from("orders")
        .select("*, phones(*)")
        .eq("buyer_id", user.id)
        .order("created_at", { ascending: false });

      setOrders((data as Order[]) ?? []);
      setLoading(false);
    };

    loadOrders();
  }, []);

  return (
    <div className="buyer-products-page">

      <div className="buyer-welcome">
        <h1>My Orders</h1>
        <p>Phones you have bought</p>
      </div>

      <div className="products-section">
        {loading && <p>Loading...</p>}

        {!loading && orders.length === 0 && (
          <p>You haven't bought any phones yet.</p>
        )}

        <div className="products-grid">
          {orders.map((o) =>
            o.phones ? (
              <div className="product-card" key={o.id}>
                {o.phones.image_url && (
                  <img
                    src={o.phones.image_url}
                    alt={o.phones.model}
                    className="phone-image"
                  />
                )}

                <h3>{o.phones.brand} {o.phones.model}</h3>

                <p>
                  {o.phones.storage}{" "}
                  {o.phones.ram && `/ ${o.phones.ram} RAM`}{" "}
                  {o.phones.color && `• ${o.phones.color}`}
                </p>

                <p>{o.phones.condition}</p>

<button onClick={() => toggleDetails(o.id)}>
  {openIds.includes(o.id) ? "Hide Details" : "More Details"}
</button>

{openIds.includes(o.id) && (
  <div className="order-details">
    <p><strong>Quantity:</strong> {o.quantity}</p>
    <p><strong>Price each:</strong> Rs. {o.phones.price}</p>
    <p><strong>Total:</strong> Rs. {o.quantity * o.phones.price}</p>
    <p><strong>Payment:</strong> {o.payment_method}</p>
    <p><strong>Name:</strong> {o.full_name}</p>
    <p><strong>Contact:</strong> {o.contact_number}</p>
    <p><strong>Address:</strong> {o.address}</p>
    <p>
      <strong>Ordered on:</strong>{" "}
      {new Date(o.created_at).toLocaleDateString()}
    </p>
  </div>
)}
              </div>
            ) : null
          )}
        </div>
      </div>

    </div>
  );
}