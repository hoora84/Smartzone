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

export default function SellerProducts() {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [storage, setStorage] = useState("");
  const [ram, setRam] = useState("");
  const [color, setColor] = useState("");
  const [condition, setCondition] = useState("Used");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const [phones, setPhones] = useState<Phone[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadPhones = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from("phones")
      .select("*")
      .eq("seller_id", user.id)
      .order("created_at", { ascending: false });

    setPhones(data ?? []);
  };

  const loadOrders = async () => {
    const { data } = await supabase
      .from("orders")
      .select("*, phones(brand, model, price)")
      .order("created_at", { ascending: false });

    setOrders((data as Order[]) ?? []);
  };

  useEffect(() => {
    loadPhones();
    loadOrders();
  }, []);

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setCurrentImage(null);
    setBrand(""); setModel(""); setStorage(""); setRam("");
    setColor(""); setCondition("Used"); setPrice("");
    setDescription(""); setImage(null);
  };

  const handleEdit = (p: Phone) => {
    setEditingId(p.id);
    setBrand(p.brand);
    setModel(p.model);
    setStorage(p.storage ?? "");
    setRam(p.ram ?? "");
    setColor(p.color ?? "");
    setCondition(p.condition);
    setPrice(String(p.price));
    setDescription(p.description ?? "");
    setCurrentImage(p.image_url);
    setImage(null);
    setMessage("");
    setError("");
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    let imageUrl: string | null = currentImage;

    if (image) {
      const safeName = image.name.replace(/[^a-zA-Z0-9.]/g, "_");
      const path = `${Date.now()}-${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from("phone-images")
        .upload(path, image);

      if (uploadError) {
        setError(uploadError.message);
        setLoading(false);
        return;
      }

      imageUrl = supabase.storage
        .from("phone-images")
        .getPublicUrl(path).data.publicUrl;
    }

    const phoneData = {
      brand,
      model,
      storage,
      ram,
      color,
      condition,
      price: Number(price),
      description,
      image_url: imageUrl,
    };

    const { error: saveError } = editingId
      ? await supabase.from("phones").update(phoneData).eq("id", editingId)
      : await supabase.from("phones").insert(phoneData);

    setLoading(false);

    if (saveError) {
      setError(saveError.message);
      return;
    }

    setMessage(
      editingId ? "Phone updated successfully!" : "Phone posted successfully!"
    );
    resetForm();
    loadPhones();
  };

  const handleDelete = async (id: string) => {
    await supabase.from("phones").delete().eq("id", id);
    loadPhones();
    loadOrders();
  };

  return (
    <div className="seller-products-page">

      {showForm && (
        <div className="modal-overlay" onClick={resetForm}>
          <div
            className="auth-box phone-form-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={resetForm}
            >
              ✕
            </button>

            <h1>{editingId ? "Edit Phone" : "Sell Your Phone"}</h1>

            <form onSubmit={handleSubmit}>
              <label>Brand</label>
              <input placeholder="e.g. Oppo" value={brand}
                onChange={(e) => setBrand(e.target.value)} required />

              <label>Model</label>
              <input placeholder="e.g. A5 2020" value={model}
                onChange={(e) => setModel(e.target.value)} required />

              <label>Storage</label>
              <input placeholder="e.g. 64GB" value={storage}
                onChange={(e) => setStorage(e.target.value)} />

              <label>RAM</label>
              <input placeholder="e.g. 4GB" value={ram}
                onChange={(e) => setRam(e.target.value)} />

              <label>Color</label>
              <input placeholder="e.g. Mirror Black" value={color}
                onChange={(e) => setColor(e.target.value)} />

              <label>Condition</label>
              <select value={condition}
                onChange={(e) => setCondition(e.target.value)}>
                <option>New</option>
                <option>Like New</option>
                <option>Used</option>
                <option>Needs Repair</option>
              </select>

              <label>Price (Rs.)</label>
              <input type="number" min="0" placeholder="e.g. 35000" value={price}
                onChange={(e) => setPrice(e.target.value)} required />

              <label>Description</label>
              <textarea rows={4} placeholder="Battery health, scratches, accessories..."
                value={description}
                onChange={(e) => setDescription(e.target.value)} />

              <label>{editingId ? "Change Photo (optional)" : "Photo"}</label>
              <input type="file" accept="image/*"
                onChange={(e) => setImage(e.target.files?.[0] ?? null)} />

              {currentImage && !image && (
                <img src={currentImage} alt="Current" className="phone-image" />
              )}

              {error && <p className="error-message">{error}</p>}

              <button type="submit" disabled={loading}>
                {loading ? "Saving..." : editingId ? "Update Phone" : "Post Phone"}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="orders-section">
        <h2>
          Orders Received
          {orders.length > 0 && (
            <span className="order-count">{orders.length}</span>
          )}
        </h2>

        {orders.length === 0 && <p>No orders yet.</p>}

        <div className="orders-list">
          {orders.map((o) => (
            <div className="order-message" key={o.id}>
              <div className="order-message-header">
                <span className="order-badge">New Order</span>
                <span className="order-date">
                  {new Date(o.created_at).toLocaleString()}
                </span>
              </div>

              <h3>
                {o.full_name} wants to buy {o.phones?.brand} {o.phones?.model}
              </h3>

              <div className="order-info">
                <p><strong>Quantity:</strong> {o.quantity}</p>
                <p><strong>Total:</strong> Rs. {o.quantity * (o.phones?.price ?? 0)}</p>
                <p><strong>Contact:</strong> {o.contact_number}</p>
                <p><strong>Payment:</strong> {o.payment_method}</p>
                <p><strong>Address:</strong> {o.address}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="products-section">
        <div className="products-header">
          <h2>My Posted Phones</h2>

          <button
            className="post-phone-button"
            onClick={() => {
              resetForm();
              setMessage("");
              setError("");
              setShowForm(true);
            }}
          >
            + Post a Phone
          </button>
        </div>

        {message && <p className="success-message">{message}</p>}

        <div className="products-grid">
          {phones.map((p) => (
            <div className="product-card" key={p.id}>
              {p.image_url && (
                <img src={p.image_url} alt={p.model} className="phone-image" />
              )}
              <h3>{p.brand} {p.model}</h3>
              <p>{p.storage} {p.ram && `/ ${p.ram} RAM`} {p.color && `• ${p.color}`}</p>
              <p>{p.condition}</p>
              <p><strong>Rs. {p.price}</strong></p>
              <button onClick={() => handleEdit(p)}>Edit</button>
              <button onClick={() => handleDelete(p.id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}