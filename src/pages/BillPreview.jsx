import { useState } from "react";
import { useOrders } from "../context/OrderContext";
import { generateBillPDF } from "../utils/pdfGenerator";
import { useToast } from "../components/Toast";

export default function BillPreview() {
  const { orders } = useOrders();
  const [selectedId, setSelectedId] = useState(orders[0]?.id || "");
  const showToast = useToast();

  const order = orders.find((o) => o.id === selectedId);
  const balance = order ? order.totalPrice - order.advancePaid : 0;

  const handleDownload = () => {
    if (!order) return;
    generateBillPDF(order);
    showToast("Bill PDF downloaded!");
  };

  const handleWhatsApp = () => {
    if (!order) return;
    const msg = `Hello ${order.customerName}, your ${order.garment} (Order ${order.id}) is ready for pickup. Balance due: ₹${balance}. Please visit us at your convenience. — Pragati Tailoring, Coimbatore`;
    window.open(`https://wa.me/91${order.phone}?text=${encodeURIComponent(msg)}`, "_blank");
    showToast("WhatsApp opened!");
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Bill Preview</h1>
        <p className="page-subtitle">Preview and download bills for any order</p>
      </div>

      {/* Order selector */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="form-group">
          <label>Select Order</label>
          <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
            {orders.map((o) => (
              <option key={o.id} value={o.id}>
                {o.id} — {o.customerName} ({o.garment})
              </option>
            ))}
          </select>
        </div>
      </div>

      {order ? (
        <>
          {/* Bill */}
          <div className="bill-wrapper" style={{ marginBottom: 24 }}>
            <div style={{ textAlign: "center", marginBottom: 20, paddingBottom: 16, borderBottom: "1px solid var(--border)" }}>
              <div className="bill-shop-name">Pragati Tailoring</div>
              <div className="bill-shop-sub">45, Gandhi Nagar, Coimbatore — 98400 12345</div>
              <div className="bill-shop-sub" style={{ marginTop: 4 }}>srmurugan.tailoring@gmail.com</div>
              <div style={{ marginTop: 10, display: "inline-block", background: "var(--accent-light)", color: "var(--accent-dark)", padding: "4px 14px", borderRadius: 20, fontSize: 12, fontWeight: 700, letterSpacing: 1 }}>
                ORDER BILL
              </div>
            </div>

            <div className="bill-row"><span className="label">Order ID</span><span style={{ fontFamily: "monospace", fontWeight: 600 }}>{order.id}</span></div>
            <div className="bill-row"><span className="label">Bill Date</span><span>{new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span></div>

            <hr className="bill-divider" />

            <div className="bill-row"><span className="label">Customer Name</span><span style={{ fontWeight: 600 }}>{order.customerName}</span></div>
            <div className="bill-row"><span className="label">Phone Number</span><span>{order.phone}</span></div>
            <div className="bill-row"><span className="label">Garment Type</span><span>{order.garment}</span></div>
            <div className="bill-row">
              <span className="label">Due Date</span>
              <span>{new Date(order.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
            </div>

            <hr className="bill-divider" />

            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>
                Measurements (inches)
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                {Object.entries(order.measurements).map(([k, v]) =>
                  v ? (
                    <div key={k} style={{ fontSize: 13, background: "var(--bg)", padding: "6px 10px", borderRadius: "var(--radius-sm)" }}>
                      <span style={{ color: "var(--text-secondary)", textTransform: "capitalize" }}>{k}: </span>
                      <span style={{ fontWeight: 600 }}>{v}"</span>
                    </div>
                  ) : null
                )}
              </div>
            </div>

            {order.notes && (
              <>
                <hr className="bill-divider" />
                <div className="bill-row" style={{ alignItems: "flex-start" }}>
                  <span className="label">Instructions</span>
                  <span style={{ maxWidth: 280, textAlign: "right", color: "var(--text-secondary)", fontStyle: "italic" }}>{order.notes}</span>
                </div>
              </>
            )}

            <hr className="bill-divider" />

            <div className="bill-total-row"><span>Total Price</span><span>₹{order.totalPrice}</span></div>
            <div className="bill-row"><span className="label">Advance Paid</span><span style={{ color: "var(--success)", fontWeight: 600 }}>₹{order.advancePaid}</span></div>

            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "10px 14px", borderRadius: "var(--radius-sm)", marginTop: 8,
              background: balance === 0 ? "var(--success-bg)" : "var(--danger-bg)",
              color: balance === 0 ? "var(--success)" : "var(--danger)",
              fontWeight: 700, fontSize: 15
            }}>
              <span>{balance === 0 ? "✓ Fully Paid" : "Balance Due on Pickup"}</span>
              {balance > 0 && <span>₹{balance}</span>}
            </div>

            <div style={{ textAlign: "center", marginTop: 20, paddingTop: 16, borderTop: "1px solid var(--border)", fontSize: 12, color: "var(--text-muted)", fontStyle: "italic" }}>
              Thank you for choosing .<br />Please bring this bill when collecting your order.
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn btn-primary btn-lg" onClick={() => {
    handleDownload();
    setTimeout(() => {
      const msg = `Hello ${order.customerName}, your ${order.garment} (Order ${order.id}) is ready for pickup. Balance due: ₹${balance}. — Pragati Tailoring`;
      window.open(`https://wa.me/91${order.phone}?text=${encodeURIComponent(msg)}`, "_blank");
    }, 1500);
  }}>
              🖨️ Download PDF Bill
            </button>
            <button className="btn btn-lg btn-whatsapp" onClick={() => {
    handleDownload();
    setTimeout(() => {
      const msg = `Hello ${order.customerName}, your ${order.garment} (Order ${order.id}) is ready for pickup. Balance due: ₹${balance}. — Pragati Tailoring`;
      window.open(`https://wa.me/91${order.phone}?text=${encodeURIComponent(msg)}`, "_blank");
    }, 1500);
  }}>
              📱 Send WhatsApp Reminder
            </button>
          </div>
        </>
      ) : (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <div className="empty-state-text">No orders found. Add an order first.</div>
          </div>
        </div>
      )}
    </div>
  );
}
