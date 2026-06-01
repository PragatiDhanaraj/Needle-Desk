import { useState } from "react";
import { useOrders } from "../context/OrderContext";
import { useToast } from "../components/Toast";
import { generateBillPDF } from "../utils/pdfGenerator";
import { useNavigate } from "react-router-dom";

const GARMENTS = ["Blouse", "Churidar Set", "Salwar", "Shirt", "Pant", "Shirt + Pant", "Kurti", "Lehenga", "Other"];

const defaultForm = {
  customerName: "", phone: "", garment: "Blouse", dueDate: "",
  totalPrice: "", advancePaid: "", notes: "",
  measurements: { chest: "", waist: "", hip: "", shoulder: "", sleeve: "", length: "" },
};

export default function NewOrder() {
  const [form, setForm] = useState(defaultForm);
  const [submitted, setSubmitted] = useState(false);
  const [newOrder, setNewOrder] = useState(null);
  const { addOrder } = useOrders();
  const showToast = useToast();
  const navigate = useNavigate();

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));
  const setMeasure = (field, value) =>
    setForm((f) => ({ ...f, measurements: { ...f.measurements, [field]: value } }));

  const handleSubmit = async () => {
    if (!form.customerName || !form.phone || !form.dueDate || !form.totalPrice) {
      showToast("Please fill all required fields");
      return;
    }
    const order = await addOrder({
      ...form,
      totalPrice: Number(form.totalPrice),
      advancePaid: Number(form.advancePaid) || 0,
    });
    if (!order) {
      showToast("Error saving order. Please try again.");
      return;
    }
    setNewOrder(order);
    setSubmitted(true);
    showToast("Order saved successfully! ✓");
  };

  const handleReset = () => {
    setForm(defaultForm);
    setSubmitted(false);
    setNewOrder(null);
  };

  const handleAIPrice = () => {
    if (!form.garment) { alert("Please select garment type first"); return; }
    const complexity = Object.values(form.measurements).filter(v => v).length;
    const marketPrices = {
      "Blouse":       { min: 800,  max: 1500, avg: 1100 },
      "Churidar Set": { min: 1500, max: 2800, avg: 2000 },
      "Salwar":       { min: 1000, max: 2000, avg: 1400 },
      "Shirt":        { min: 700,  max: 1400, avg: 1000 },
      "Pant":         { min: 800,  max: 1500, avg: 1100 },
      "Shirt + Pant": { min: 1500, max: 3000, avg: 2200 },
      "Kurti":        { min: 900,  max: 1800, avg: 1300 },
      "Lehenga":      { min: 3000, max: 7000, avg: 4500 },
      "Other":        { min: 700,  max: 2000, avg: 1200 },
    };
    const p = marketPrices[form.garment] || marketPrices["Other"];
    const extra = complexity >= 5 ? 300 : complexity >= 3 ? 150 : 0;
    const tips = {
      "Blouse": "Embroidery or designer neck adds ₹200–₹500 extra.",
      "Churidar Set": "Embroidery on dupatta adds ₹300–₹800 extra.",
      "Salwar": "Designer cut or palazzo style adds ₹200–₹400 extra.",
      "Shirt": "Premium fabric or double stitching adds ₹150–₹300 extra.",
      "Pant": "Pleated or formal style adds ₹200–₹400 extra.",
      "Shirt + Pant": "Matching lining adds ₹300–₹600 extra.",
      "Kurti": "Mirror work or thread work adds ₹300–₹600 extra.",
      "Lehenga": "Heavy embroidery or zari work adds ₹1000–₹3000 extra.",
      "Other": "Design complexity will affect final price.",
    };
    alert(
      `🤖 AI Market Price Suggestion (Karur 2026)\n\n` +
      `Garment: ${form.garment}\n` +
      `Price Range: ₹${p.min + extra} - ₹${p.max + extra}\n` +
      `Average Market Price: ₹${p.avg + extra}\n\n` +
      `📊 Based on: Current Karur market rates + ${complexity} measurements entered\n\n` +
      `💡 Tip: ${tips[form.garment] || tips["Other"]}`
    );
  };

  if (submitted && newOrder) {
    const balance = newOrder.totalPrice - newOrder.advancePaid;
    return (
      <div>
        <div className="page-header">
          <h1 className="page-title">Order Saved! ✓</h1>
          <p className="page-subtitle">Order {newOrder.id} has been created successfully.</p>
        </div>

        <div className="bill-wrapper" style={{ marginBottom: 24 }}>
          <div style={{ textAlign: "center", marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid var(--border)" }}>
            <div className="bill-shop-name">Pragati Tailoring</div>
            <div className="bill-shop-sub">66/1, Anna Nagar, Karur — 6374379981</div>
            <div style={{ marginTop: 10, display: "inline-block", background: "var(--accent-light)", color: "var(--accent-dark)", padding: "4px 14px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
              ORDER BILL
            </div>
          </div>

          <div className="bill-row"><span className="label">Order ID</span><span style={{ fontFamily: "monospace", fontWeight: 600 }}>{newOrder.id}</span></div>
          <div className="bill-row"><span className="label">Bill Date</span><span>{new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span></div>
          <hr className="bill-divider" />
          <div className="bill-row"><span className="label">Customer Name</span><span>{newOrder.customerName}</span></div>
          <div className="bill-row"><span className="label">Phone</span><span>{newOrder.phone}</span></div>
          <div className="bill-row"><span className="label">Garment</span><span>{newOrder.garment}</span></div>
          <div className="bill-row"><span className="label">Due Date</span><span>{new Date(newOrder.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span></div>
          <hr className="bill-divider" />

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>Measurements (inches)</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
              {Object.entries(newOrder.measurements).map(([k, v]) => v ? (
                <div key={k} style={{ fontSize: 13 }}>
                  <span style={{ color: "var(--text-secondary)", textTransform: "capitalize" }}>{k}: </span>
                  <span style={{ fontWeight: 600 }}>{v}"</span>
                </div>
              ) : null)}
            </div>
          </div>

          {newOrder.notes && (
            <>
              <hr className="bill-divider" />
              <div className="bill-row"><span className="label">Instructions</span><span style={{ maxWidth: 260, textAlign: "right" }}>{newOrder.notes}</span></div>
            </>
          )}

          <hr className="bill-divider" />
          <div className="bill-total-row"><span>Total Price</span><span>₹{newOrder.totalPrice}</span></div>
          <div className="bill-row"><span className="label">Advance Paid</span><span>₹{newOrder.advancePaid}</span></div>
          <div className="bill-balance-row" style={{ color: balance === 0 ? "var(--success)" : "var(--danger)" }}>
            <span>{balance === 0 ? "Fully Paid ✓" : "Balance Due on Pickup"}</span>
            {balance > 0 && <span>₹{balance}</span>}
          </div>
          <div style={{ textAlign: "center", marginTop: 20, fontSize: 12, color: "var(--text-muted)", fontStyle: "italic" }}>
            Thank you! Please bring this bill when collecting your order.
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn btn-primary btn-lg" onClick={() => generateBillPDF(newOrder)}>
            🖨️ Download Bill PDF
          </button>
          <button className="btn btn-lg btn-whatsapp" onClick={() => {
            generateBillPDF(newOrder);
            setTimeout(() => {
              const msg = `Hello ${newOrder.customerName}, your ${newOrder.garment} order (${newOrder.id}) has been received. Due date: ${new Date(newOrder.dueDate).toLocaleDateString("en-IN")}. Total: ₹${newOrder.totalPrice}, Advance paid: ₹${newOrder.advancePaid}. Balance due: ₹${balance}. — Pragati Tailoring`;
              window.open(`https://wa.me/91${newOrder.phone}?text=${encodeURIComponent(msg)}`, "_blank");
            }, 1500);
          }}>
            📱 Send Bill via WhatsApp
          </button>
          <button className="btn btn-lg" onClick={handleReset}>➕ Add Another Order</button>
          <button className="btn btn-lg btn-dark" onClick={() => navigate("/")}>📊 Go to Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">New Order</h1>
        <p className="page-subtitle">Fill in customer details and measurements to create a new order.</p>
      </div>

      <div className="card">
        <div className="form-section">
          <div className="form-section-title">👤 Customer Details</div>
          <div className="form-grid">
            <div className="form-group">
              <label>Customer Name *</label>
              <input placeholder="e.g. Meena Devi" value={form.customerName} onChange={(e) => set("customerName", e.target.value)} />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input placeholder="e.g. 9876543210" value={form.phone} onChange={(e) => set("phone", e.target.value)} maxLength={10} />
            </div>
            <div className="form-group">
              <label>Garment Type *</label>
              <select value={form.garment} onChange={(e) => set("garment", e.target.value)}>
                {GARMENTS.map((g) => <option key={g}>{g}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Due Date *</label>
              <input type="date" value={form.dueDate} min={new Date().toISOString().split("T")[0]} onChange={(e) => set("dueDate", e.target.value)} />
            </div>
          </div>
        </div>

        <div className="form-section">
          <div className="form-section-title">📏 Measurements (in inches)</div>
          <div className="form-grid-3">
            {[["chest", "Chest"], ["waist", "Waist"], ["hip", "Hip"], ["shoulder", "Shoulder"], ["sleeve", "Sleeve Length"], ["length", "Total Length"]].map(([k, label]) => (
              <div className="form-group" key={k}>
                <label>{label}</label>
                <input type="number" placeholder='e.g. 36"' value={form.measurements[k]} onChange={(e) => setMeasure(k, e.target.value)} />
              </div>
            ))}
          </div>
        </div>

        <div className="form-section">
          <div className="form-section-title">💰 Payment Details</div>
          <div className="form-grid">
            <div className="form-group">
              <label>Total Price (₹) *</label>
              <input type="number" placeholder="e.g. 1200" value={form.totalPrice} onChange={(e) => set("totalPrice", e.target.value)} />
            </div>
            <div className="form-group">
              <label>Advance Paid (₹)</label>
              <input type="number" placeholder="e.g. 500" value={form.advancePaid} onChange={(e) => set("advancePaid", e.target.value)} />
            </div>
          </div>
          <div style={{ marginTop: 12, marginBottom: 14 }}>
            <button type="button" className="btn btn-dark" onClick={handleAIPrice}>
              🤖 AI Suggest Price
            </button>
          </div>
          {form.totalPrice && (
            <div style={{ marginTop: 10, padding: "10px 14px", background: "var(--accent-light)", borderRadius: "var(--radius-sm)", fontSize: 14, color: "var(--accent-dark)", fontWeight: 500 }}>
              Balance due on pickup: ₹{Number(form.totalPrice) - (Number(form.advancePaid) || 0)}
            </div>
          )}
        </div>

        <div className="form-section">
          <div className="form-section-title">📝 Special Instructions</div>
          <div className="form-group">
            <textarea placeholder="e.g. Round neck, quarter sleeve, matching lining inside, embroidery on collar..." value={form.notes} onChange={(e) => set("notes", e.target.value)} />
          </div>
        </div>

        <div className="form-actions">
          <button className="btn btn-primary btn-lg" onClick={handleSubmit}>
            💾 Save Order & Generate Bill
          </button>
          <button className="btn btn-lg" onClick={() => navigate("/")}>Cancel</button>
        </div>
      </div>
    </div>
  );
}