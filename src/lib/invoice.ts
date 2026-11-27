import { jsPDF } from "jspdf";
import type { Booking } from "@/lib/types";
import { calculateTotal, formatCurrency, formatDate } from "@/lib/utils";

/** Generate a downloadable PDF receipt for a confirmed booking. */
export function downloadBookingInvoice(booking: Booking) {
  const doc = new jsPDF();
  const total = calculateTotal(booking.hourlyRate, booking.startTime, booking.endTime);

  doc.setFillColor(234, 88, 12);
  doc.rect(0, 0, 210, 32, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("StudioSpace", 18, 21);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("BOOKING INVOICE", 192, 21, { align: "right" });

  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text(`Invoice #SS-${booking._id.slice(-8).toUpperCase()}`, 18, 50);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text(`Issued: ${formatDate(new Date().toISOString())}`, 18, 58);

  const line = (label: string, value: string, y: number) => {
    doc.setTextColor(100, 116, 139);
    doc.text(label, 18, y);
    doc.setTextColor(15, 23, 42);
    doc.setFont("helvetica", "bold");
    doc.text(value, 192, y, { align: "right" });
    doc.setFont("helvetica", "normal");
  };

  line("Status", booking.status, 76);
  line("Guest", booking.userName, 86);
  line("Host", booking.ownerEmail, 96);
  line("Studio", booking.studioTitle, 106);
  line("Date", formatDate(booking.date), 116);
  line("Time", `${booking.startTime} - ${booking.endTime}`, 126);

  doc.setDrawColor(226, 232, 240);
  doc.line(18, 136, 192, 136);

  line("Hourly rate", formatCurrency(booking.hourlyRate), 148);
  doc.setFontSize(14);
  line("Total", formatCurrency(total), 164);

  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text("Thank you for creating with StudioSpace.", 18, 190);
  doc.text("This is a system-generated receipt.", 18, 197);

  doc.save(`StudioSpace-Invoice-${booking._id.slice(-8)}.pdf`);
}
