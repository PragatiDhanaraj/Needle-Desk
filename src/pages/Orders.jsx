import { useState } from "react";
import { useOrders } from "../context/OrderContext";
import OrderCard from "../components/OrderCard";
import { useNavigate } from "react-router-dom";

const FILTERS = ["All", "Due Today", "Overdue", "Active", "Paid"];

export default function Orders() {
  const { orders, getOrderStatus } = useOrders();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filtered = orders.filter((o) => {
    const status = getOrderStatus(o);
    const matchSearch =
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.phone.includes(search) ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.garment.toLowerCase().includes(search.toLowerCase());

    if (!matchSearch) return false;

    if (filter === "All") return true;
    if (filter === "Due Today") return status === "due-today";
    if (filter === "Overdue") return status === "overdue";
    if (filter === "Active") return status === "active";
    if (filter === "Paid") return status === "paid";
    return true;
  });

  const counts = {
    All: orders.length,
    "Due Today": orders.filter((o) => getOrderStatus(o) === "due-today").length,
    Overdue: orders.filter((o) => getOrderStatus(o) === "overdue").length,
    Active: orders.filter((o) => getOrderStatus(o) === "active").length,
    Paid: orders.filter((o) => getOrderStatus(o) === "paid").length,
  };

  return (
    <div>
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 className="page-title">All Orders</h1>
          <p className="page-subtitle">{orders.length} total orders in the system</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/new-order")}>➕ New Order</button>
      </div>

      {/* Search */}
      <div className="search-bar">
        <span style={{ color: "var(--text-muted)" }}>🔍</span>
        <input
          placeholder="Search by name, phone, order ID, or garment..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="btn btn-sm" onClick={() => setSearch("")} style={{ padding: "4px 8px" }}>✕</button>
        )}
      </div>

      {/* Filters */}
      <div className="filter-bar">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f} ({counts[f]})
          </button>
        ))}
      </div>

      {/* Orders */}
      {filtered.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <div className="empty-state-text">No orders found. Try a different filter or search.</div>
          </div>
        </div>
      ) : (
        <div className="orders-list">
          {filtered.map((o) => <OrderCard key={o.id} order={o} />)}
        </div>
      )}
    </div>
  );
}
