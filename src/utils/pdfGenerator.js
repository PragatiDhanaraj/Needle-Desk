import { jsPDF } from "jspdf";

export function generateBillPDF(order) {
  const doc = new jsPDF({ unit: "mm", format: "a5" });
  const W = doc.internal.pageSize.getWidth();
  const balance = order.totalPrice - order.advancePaid;

  // ── Header ──
  doc.setFillColor(26, 18, 8);
  doc.rect(0, 0, W, 28, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Pragati Tailoring", W / 2, 11, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(200, 200, 200);
  doc.text("66/1, Anna Nagar, Karur — 6374379981", W / 2, 17, { align: "center" });
  doc.text("pragatid2006@gmail.com", W / 2, 22, { align: "center" });

  // ── Bill title ──
  doc.setTextColor(200, 83, 26);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("ORDER BILL", W / 2, 35, { align: "center" });

  // ── Order info ──
  doc.setTextColor(26, 18, 8);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);

  const infoY = 44;
  doc.setFont("helvetica", "bold");
  doc.text("Order ID:", 10, infoY);
  doc.setFont("helvetica", "normal");
  doc.text(order.id, 40, infoY);

  doc.setFont("helvetica", "bold");
  doc.text("Bill Date:", 10, infoY + 7);
  doc.setFont("helvetica", "normal");
  doc.text(new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }), 40, infoY + 7);

  // ── Divider ──
  doc.setDrawColor(224, 213, 204);
  doc.line(10, infoY + 12, W - 10, infoY + 12);

  // ── Customer details ──
  const custY = infoY + 20;
  doc.setFillColor(245, 240, 235);
  doc.roundedRect(10, custY - 6, W - 20, 28, 3, 3, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(107, 92, 78);
  doc.text("CUSTOMER DETAILS", 14, custY);

  doc.setTextColor(26, 18, 8);
  doc.setFontSize(9);
  doc.text(`Name: ${order.customerName}`, 14, custY + 7);
  doc.text(`Phone: ${order.phone}`, 14, custY + 14);
  doc.text(`Garment: ${order.garment}`, 80, custY + 7);
  doc.text(`Due Date: ${new Date(order.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`, 80, custY + 14);

  // ── Measurements ──
  const measY = custY + 36;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(107, 92, 78);
  doc.text("MEASUREMENTS (inches)", 10, measY);

  doc.setTextColor(26, 18, 8);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);

  const m = order.measurements;
  const measData = [
    ["Chest", m.chest || "—", "Waist", m.waist || "—"],
    ["Hip", m.hip || "—", "Shoulder", m.shoulder || "—"],
    ["Sleeve", m.sleeve || "—", "Length", m.length || "—"],
  ];

  measData.forEach((row, i) => {
    const y = measY + 8 + i * 7;
    doc.setFont("helvetica", "bold");
    doc.text(row[0] + ":", 10, y);
    doc.setFont("helvetica", "normal");
    doc.text(row[1] + '"', 30, y);
    doc.setFont("helvetica", "bold");
    doc.text(row[2] + ":", 75, y);
    doc.setFont("helvetica", "normal");
    doc.text(row[3] + '"', 95, y);
  });

  // ── Notes ──
  if (order.notes) {
    const noteY = measY + 36;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(107, 92, 78);
    doc.text("SPECIAL INSTRUCTIONS", 10, noteY);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(26, 18, 8);
    doc.setFontSize(9);
    const lines = doc.splitTextToSize(order.notes, W - 20);
    doc.text(lines, 10, noteY + 7);
  }

  // ── Payment summary ──
  const payY = 170;
  doc.setDrawColor(224, 213, 204);
  doc.line(10, payY - 4, W - 10, payY - 4);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(107, 92, 78);
  doc.text("PAYMENT SUMMARY", 10, payY);

  doc.setTextColor(26, 18, 8);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");

  doc.text("Total Price:", 10, payY + 9);
  doc.setFont("helvetica", "bold");
  doc.text(`Rs. ${order.totalPrice}`, W - 10, payY + 9, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.text("Advance Paid:", 10, payY + 17);
  doc.setFont("helvetica", "bold");
  doc.text(`Rs. ${order.advancePaid}`, W - 10, payY + 17, { align: "right" });

  // Balance row with background
  doc.setFillColor(balance === 0 ? 234 : 250, balance === 0 ? 244 : 233, balance === 0 ? 233 : 233);
  doc.roundedRect(10, payY + 21, W - 20, 12, 2, 2, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(balance === 0 ? 59 : 163, balance === 0 ? 122 : 45, balance === 0 ? 58 : 45);
  doc.text(balance === 0 ? "FULLY PAID ✓" : "Balance Due on Pickup:", 14, payY + 29);
  if (balance > 0) {
    doc.text(`Rs. ${balance}`, W - 14, payY + 29, { align: "right" });
  }

  // ── Footer ──
  doc.setFillColor(26, 18, 8);
  doc.rect(0, doc.internal.pageSize.getHeight() - 14, W, 14, "F");
  doc.setTextColor(200, 200, 200);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("Thank you for choosing Pragati Tailoring. Please bring this bill when collecting your order.", W / 2, doc.internal.pageSize.getHeight() - 7, { align: "center" });

  doc.save(`StitchTrack_Bill_${order.id}_${order.customerName.replace(" ", "_")}.pdf`);
}
