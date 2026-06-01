import { createContext, useContext, useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const snapshot = await getDocs(collection(db, "orders"));
        const data = snapshot.docs.map((d) => ({ ...d.data(), docId: d.id }));
        setOrders(data);
      } catch (error) {
        console.error("Firebase error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const addOrder = async (order) => {
    const newOrder = {
      ...order,
      id: "TLR-" + (1000 + orders.length + 1),
      status: "active",
      createdAt: new Date().toISOString(),
    };
    try {
      const docRef = await addDoc(collection(db, "orders"), newOrder);
      const saved = { ...newOrder, docId: docRef.id };
      setOrders((prev) => [saved, ...prev]);
      return saved;
    } catch (error) {
      console.error("Error adding order:", error);
    }
  };

  const markPaid = async (id) => {
    const order = orders.find((o) => o.id === id);
    if (!order) return;
    try {
      await updateDoc(doc(db, "orders", order.docId), {
        advancePaid: order.totalPrice,
        status: "paid",
      });
      setOrders((prev) =>
        prev.map((o) =>
          o.id === id
            ? { ...o, advancePaid: o.totalPrice, status: "paid" }
            : o
        )
      );
    } catch (error) {
      console.error("Error updating order:", error);
    }
  };

  const deleteOrder = async (id) => {
    const order = orders.find((o) => o.id === id);
    if (!order) return;
    try {
      await deleteDoc(doc(db, "orders", order.docId));
      setOrders((prev) => prev.filter((o) => o.id !== id));
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  const updateOrderStatus = async (id, status) => {
    const order = orders.find((o) => o.id === id);
    if (!order) return;
    try {
      await updateDoc(doc(db, "orders", order.docId), { status });
      setOrders((prev) =>
        prev.map((o) => (o.id === id ? { ...o, status } : o))
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const getOrderStatus = (order) => {
    if (order.status === "paid") return "paid";
    const today = new Date().toISOString().split("T")[0];
    if (order.dueDate < today) return "overdue";
    if (order.dueDate === today) return "due-today";
    return "active";
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        loading,
        addOrder,
        updateOrderStatus,
        markPaid,
        deleteOrder,
        getOrderStatus,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export const useOrders = () => useContext(OrderContext);