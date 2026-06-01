import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { icon: "📊", label: "Dashboard", path: "/" },
  { icon: "➕", label: "New Order", path: "/new-order" },
  { icon: "📋", label: "All Orders", path: "/orders" },
  { icon: "💰", label: "Payments", path: "/payments" },
  { icon: "🖨️", label: "Bill Preview", path: "/bill" },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🧵</div>
        <div>
          <div className="sidebar-logo-text">NeedleDesk</div>
          <div className="sidebar-logo-sub">Tailor Order Manager</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.path}
            className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
            onClick={() => navigate(item.path)}
          >
            <span className="nav-item-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div>Pragati Tailoring</div>
        <div style={{ marginTop: 4 }}>Karur</div>
      </div>
    </aside>
  );
}
