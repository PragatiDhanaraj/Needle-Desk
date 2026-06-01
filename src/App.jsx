import { HashRouter as BrowserRouter, Routes, Route } from "react-router-dom";
import { OrderProvider } from "./context/OrderContext";
import { ToastProvider } from "./components/Toast";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import NewOrder from "./pages/NewOrder";
import Orders from "./pages/Orders";
import Payments from "./pages/Payments";
import BillPreview from "./pages/BillPreview";

export default function App() {
  return (
    <BrowserRouter>
      <OrderProvider>
        <ToastProvider>
          <div className="app-shell">
            <Sidebar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/new-order" element={<NewOrder />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/payments" element={<Payments />} />
                <Route path="/bill" element={<BillPreview />} />
              </Routes>
            </main>
          </div>
        </ToastProvider>
      </OrderProvider>
    </BrowserRouter>
  );
}
