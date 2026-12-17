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
  phones: { brand: string; model: string; price: number } | null;
};

export default function SellerOrders() {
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
        .select("*, phones!inner(brand, model, price)")
        .eq("phones.seller_id", user.id)
        .order("created_at", { ascending: false });

      setOrders((data as Order[]) ?? []);
      setLoading(false);
    };

    loadOrders();
  }, []);

  return (
    <div className="seller-products-page">
      <div className="orders-section">
        <h2>
          My Orders
          {orders.length > 0 && (
            <span className="order-count">{orders.length}</span>
          )}
        </h2>

        {loading && <p>Loading...</p>}

        {!loading && orders.length === 0 && <p>No orders yet.</p>}

        <div className="orders-list">
          {orders.map((o) => (
            <div className="order-message" key={o.id}>
              <div className="order-message-header">
                <span className="order-badge">New Order</span>
                <span className="order-date">
                  {new Date(o.created_at).toLocaleString()}
                </span>
              </div>

              <h3>{o.phones?.brand} {o.phones?.model}</h3>

              <button
                className="more-details-button"
                onClick={() => toggleDetails(o.id)}
              >
                {openIds.includes(o.id) ? "Hide Details" : "More Details"}
              </button>

              {openIds.includes(o.id) && (
                <div className="order-info">
                  <p><strong>Quantity:</strong> {o.quantity}</p>
                  <p><strong>Total:</strong> Rs. {o.quantity * (o.phones?.price ?? 0)}</p>
                  <p><strong>Contact:</strong> {o.contact_number}</p>
                  <p><strong>Payment:</strong> {o.payment_method}</p>
                  <p><strong>Address:</strong> {o.address}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}