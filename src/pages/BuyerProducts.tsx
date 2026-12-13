import { useEffect, useState } from "react";
import { supabase } from "../supabase";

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

  useEffect(() => {
    const loadPhones = async () => {
      const { data } = await supabase
        .from("phones")
        .select("*")
        .order("created_at", { ascending: false });

      setPhones(data ?? []);
      setLoading(false);
    };

    loadPhones();
  }, []);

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
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}