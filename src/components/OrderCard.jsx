import { useOrders } from "../context/OrderContext";
import { useToast } from "./Toast";
import { generateBillPDF } from "../utils/pdfGenerator";
import { useNavigate } from "react-router-dom";

const STATUS_BADGE = {
  overdue: <span className="badge badge-overdue">⚠ Overdue</span>,
  "due-today": <span className="badge badge-due-today">⏰ Due Today</span>,
  active: <span className="badge badge-active">🔵 Active</span>,
  paid: <span className="badge badge-paid">✓ Paid</span>,
};

export default function OrderCard({ order, showActions = true }) {
  const { markPaid, deleteOrder, getOrderStatus } = useOrders();
  const showToast = useToast();
  const navigate = useNavigate();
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
          <button className="btn btn-sm" onClick={() => navigate(`/orders/${order.id}`)} title="View details">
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
  );
}