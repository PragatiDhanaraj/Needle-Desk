import { useOrders } from "../context/OrderContext";
import { useToast } from "../components/Toast";

export default function Payments() {
  const { orders, markPaid, getOrderStatus } = useOrders();
  const showToast = useToast();

  const pending = orders.filter((o) => o.totalPrice - o.advancePaid > 0 && getOrderStatus(o) !== "paid");
  const completed = orders.filter((o) => getOrderStatus(o) === "paid");
  const totalPending = pending.reduce((s, o) => s + (o.totalPrice - o.advancePaid), 0);
  const totalCollected = completed.reduce((s, o) => s + o.totalPrice, 0);

  const formatDate = (d) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Payment Tracker</h1>
        <p className="page-subtitle">Track pending balances and completed payments</p>
      </div>

      {/* Summary */}
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
        <div className="stat-card danger">
          <div className="stat-label">Pending Collection</div>
          <div className="stat-value danger">₹{totalPending}</div>
        </div>
        <div className="stat-card success">
          <div className="stat-label">Total Collected</div>
          <div className="stat-value" style={{ fontSize: 24 }}>₹{totalCollected}</div>
        </div>
        <div className="stat-card accent">
          <div className="stat-label">Pending Orders</div>
          <div className="stat-value">{pending.length}</div>
        </div>
      </div>

      {/* Pending payments */}
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700, marginBottom: 14 }}>
        💸 Pending Balances
      </h2>

      {pending.length === 0 ? (
        <div className="card" style={{ marginBottom: 28 }}>
          <div className="empty-state">
            <div className="empty-state-icon">🎉</div>
            <div className="empty-state-text">All payments collected!</div>
          </div>
        </div>
      ) : (
        <div className="card" style={{ marginBottom: 28, padding: 0, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
                {["Order ID", "Customer", "Garment", "Due Date", "Total", "Advance", "Balance", "Action"].map((h) => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pending.map((o, i) => {
                const balance = o.totalPrice - o.advancePaid;
                const status = getOrderStatus(o);
                return (
                  <tr key={o.id} style={{ borderBottom: i < pending.length - 1 ? "1px solid var(--border)" : "none", background: status === "overdue" ? "rgba(163,45,45,0.03)" : "transparent" }}>
                    <td style={{ padding: "12px 16px", fontFamily: "monospace", fontSize: 12, color: "var(--text-muted)" }}>{o.id}</td>
                    <td style={{ padding: "12px 16px", fontWeight: 600 }}>{o.customerName}</td>
                    <td style={{ padding: "12px 16px", color: "var(--text-secondary)" }}>{o.garment}</td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ color: status === "overdue" ? "var(--danger)" : status === "due-today" ? "var(--warning)" : "var(--text-secondary)", fontWeight: status === "overdue" || status === "due-today" ? 600 : 400 }}>
                        {formatDate(o.dueDate)}
                        {status === "overdue" && " ⚠"}
                        {status === "due-today" && " ⏰"}
                      </span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>₹{o.totalPrice}</td>
                    <td style={{ padding: "12px 16px", color: "var(--success)" }}>₹{o.advancePaid}</td>
                    <td style={{ padding: "12px 16px", color: "var(--danger)", fontWeight: 700 }}>₹{balance}</td>
                    <td style={{ padding: "12px 16px" }}>
                      <button className="btn btn-sm btn-whatsapp" onClick={() => {
                        markPaid(o.id);
                        showToast(`₹${balance} collected from ${o.customerName} ✓`);
                      }}>
                        ✓ Mark Paid
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Completed */}
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700, marginBottom: 14 }}>
        ✅ Completed Payments
      </h2>
      {completed.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">📋</div>
            <div className="empty-state-text">No completed payments yet.</div>
          </div>
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
            <thead>
              <tr style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
                {["Order ID", "Customer", "Garment", "Amount Collected"].map((h) => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {completed.map((o, i) => (
                <tr key={o.id} style={{ borderBottom: i < completed.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <td style={{ padding: "12px 16px", fontFamily: "monospace", fontSize: 12, color: "var(--text-muted)" }}>{o.id}</td>
                  <td style={{ padding: "12px 16px", fontWeight: 600 }}>{o.customerName}</td>
                  <td style={{ padding: "12px 16px", color: "var(--text-secondary)" }}>{o.garment}</td>
                  <td style={{ padding: "12px 16px", color: "var(--success)", fontWeight: 700 }}>₹{o.totalPrice} ✓</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
