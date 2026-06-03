import { useState } from "react";
import { useOrders } from "../context/OrderContext";
import { useToast } from "./Toast";
import { generateBillPDF } from "../utils/pdfGenerator";

const STATUS_BADGE = {
  overdue: <span className="badge badge-overdue">⚠ Overdue</span>,
  "due-today": <span className="badge badge-due-today">⏰ Due Today</span>,
  active: <span className="badge badge-active">🔵 Active</span>,
  paid: <span className="badge badge-paid">✓ Paid</span>,
};

export default function OrderCard({ order, showActions = true }) {
  const { markPaid, deleteOrder, getOrderStatus } = useOrders();
  const showToast = useToast();
  const [showDetails, setShowDetails] = useState(false);
  const status = getOrderStatus(order);
  const balance = order.totalPrice - order.advancePaid;
  const initials = order.customerName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  const sendWhatsApp = () => {
    const msg = `Hello ${order.customerName}, your ${order.garment} (Order ${order.id}) is ready for pickup. Balance due: ₹${balance}. Please visit us at your earliest convenience. — Pragati Tailoring`;
    window.open(`https://wa.me/91${order.phone}?text=${encodeURIComponent(msg)}`, "_blank");
    showToast("WhatsApp opened!");
  };

  const handleMarkPaid = () => {
    markPaid(order.id);
    showToast("Order marked as fully paid ✓");
  };

  const handleDelete = () => {
    if (window.confirm(`Delete order for ${order.customerName}?`)) {
      deleteOrder(order.id);
      showToast("Order deleted");
    }
  };

  const handleDownloadBill = () => {
    generateBillPDF(order);
    showToast("Bill downloaded!");
  };

  const formatDate = (d) =>
    new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <>
      <div className={`order-card ${status}`}>
        <div className="order-avatar">{initials}</div>

        <div className="order-info">
          <div className="order-name">{order.customerName}</div>
          <div className="order-meta">
            {order.garment} &nbsp;·&nbsp; Due: {formatDate(order.dueDate)}
          </div>
          <div className="order-id">{order.id}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {STATUS_BADGE[status]}
        </div>

        <div className="order-amount">
          <div className="order-total">₹{order.totalPrice}</div>
          <div className={`order-balance ${balance === 0 ? "paid-full" : ""}`}>
            {balance === 0 ? "Fully paid" : `Balance ₹${balance}`}
          </div>
        </div>

        {showActions && (
          <div className="order-actions">
            <button className="btn btn-sm btn-whatsapp" onClick={sendWhatsApp} title="Send WhatsApp reminder">
              📱 Remind
            </button>
            <button className="btn btn-sm" onClick={handleDownloadBill} title="Download bill">
              🖨️ Bill
            </button>
            <button className="btn btn-sm" onClick={() => setShowDetails(true)} title="View details">
              👁
            </button>
            {status !== "paid" && (
              <button className="btn btn-sm btn-whatsapp" onClick={handleMarkPaid} title="Mark as paid">
                ✓ Paid
              </button>
            )}
            <button className="btn btn-sm btn-danger" onClick={handleDelete} title="Delete">
              🗑
            </button>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      {showDetails && (
        <div className="modal-overlay" onClick={() => setShowDetails(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">📋 Order Details</div>
              <button className="modal-close" onClick={() => setShowDetails(false)}>✕</button>
            </div>

            {/* Status Badge */}
            <div style={{ marginBottom: 16 }}>
              {STATUS_BADGE[status]}
              <span style={{ marginLeft: 8, fontFamily: "monospace", fontSize: 13, color: "var(--text-muted)" }}>{order.id}</span>
            </div>

            {/* Customer Info */}
            <div style={{ background: "var(--bg)", borderRadius: "var(--radius-md)", padding: "14px 16px", marginBottom: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>👤 Customer Details</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Name</div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{order.customerName}</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Phone</div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{order.phone}</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Garment</div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{order.garment}</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Due Date</div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{formatDate(order.dueDate)}</div>
                </div>
              </div>
            </div>

            {/* Measurements */}
            <div style={{ background: "var(--bg)", borderRadius: "var(--radius-md)", padding: "14px 16px", marginBottom: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>📏 Measurements (inches)</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                {Object.entries(order.measurements || {}).map(([k, v]) => v ? (
                  <div key={k}>
                    <div style={{ fontSize: 12, color: "var(--text-secondary)", textTransform: "capitalize" }}>{k}</div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{v}"</div>
                  </div>
                ) : null)}
              </div>
            </div>

            {/* Payment */}
            <div style={{ background: "var(--bg)", borderRadius: "var(--radius-md)", padding: "14px 16px", marginBottom: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 10 }}>💰 Payment Details</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Total Price</div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>₹{order.totalPrice}</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Advance Paid</div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "var(--success)" }}>₹{order.advancePaid}</div>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Balance Due</div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: balance === 0 ? "var(--success)" : "var(--danger)" }}>
                    {balance === 0 ? "Fully Paid ✓" : `₹${balance}`}
                  </div>
                </div>
              </div>
            </div>

            {/* Notes */}
            {order.notes && (
              <div style={{ background: "var(--bg)", borderRadius: "var(--radius-md)", padding: "14px 16px", marginBottom: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>📝 Special Instructions</div>
                <div style={{ fontSize: 14, color: "var(--text-primary)", fontStyle: "italic" }}>{order.notes}</div>
              </div>
            )}

            {/* Actions */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button className="btn btn-primary" onClick={() => { handleDownloadBill(); setShowDetails(false); }}>
                🖨️ Download Bill
              </button>
              <button className="btn btn-whatsapp" onClick={() => { sendWhatsApp(); setShowDetails(false); }}>
                📱 WhatsApp
              </button>
              {status !== "paid" && (
                <button className="btn btn-whatsapp" onClick={() => { handleMarkPaid(); setShowDetails(false); }}>
                  ✓ Mark Paid
                </button>
              )}
              <button className="btn" onClick={() => setShowDetails(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}