import { useOrders } from "../context/OrderContext";
import OrderCard from "../components/OrderCard";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { orders, getOrderStatus } = useOrders();
  const navigate = useNavigate();

  const today = orders.filter((o) => getOrderStatus(o) === "due-today");
  const overdue = orders.filter((o) => getOrderStatus(o) === "overdue");
  const active = orders.filter((o) => getOrderStatus(o) === "active");
  const paid = orders.filter((o) => getOrderStatus(o) === "paid");
  const totalPending = orders.reduce((sum, o) => sum + (o.totalPrice - o.advancePaid), 0);

  const urgent = [...overdue, ...today];
  const upcoming = active.slice(0, 3);

  return (
    <div>
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
        <button className="btn btn-primary btn-lg" onClick={() => navigate("/new-order")}>
          ➕ New Order
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card accent">
          <div className="stat-label">Total Orders</div>
          <div className="stat-value">{orders.length}</div>
        </div>
        <div className="stat-card danger">
          <div className="stat-label">Due Today</div>
          <div className={`stat-value ${today.length > 0 ? "danger" : ""}`}>{today.length}</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-label">Overdue</div>
          <div className={`stat-value ${overdue.length > 0 ? "warning" : ""}`}>{overdue.length}</div>
        </div>
        <div className="stat-card success">
          <div className="stat-label">Pending Collection</div>
          <div className="stat-value" style={{ fontSize: 22 }}>₹{totalPending}</div>
        </div>
      </div>

      {/* Urgent orders */}
      {urgent.length > 0 && (
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700 }}>
              🚨 Needs Attention ({urgent.length})
            </h2>
          </div>
          <div className="orders-list">
            {urgent.map((o) => <OrderCard key={o.id} order={o} />)}
          </div>
        </div>
      )}

      {/* Upcoming */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700 }}>
            📋 Upcoming Orders
          </h2>
          <button className="btn btn-sm" onClick={() => navigate("/orders")}>View all →</button>
        </div>
        {upcoming.length === 0 ? (
          <div className="card">
            <div className="empty-state">
              <div className="empty-state-icon">🎉</div>
              <div className="empty-state-text">No upcoming orders. Add a new one!</div>
            </div>
          </div>
        ) : (
          <div className="orders-list">
            {upcoming.map((o) => <OrderCard key={o.id} order={o} />)}
          </div>
        )}
      </div>

      {/* Recently completed */}
      {paid.length > 0 && (
        <div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 700, marginBottom: 14 }}>
            ✅ Recently Completed
          </h2>
          <div className="orders-list">
            {paid.slice(0, 2).map((o) => <OrderCard key={o.id} order={o} />)}
          </div>
        </div>
      )}
    </div>
  );
}
