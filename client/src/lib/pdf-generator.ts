import jsPDF from "jspdf";

export async function generateInvoicePDF(
  invoice: any,
  member: any,
  orderItems: any[],
) {
  try {
    const doc = new jsPDF();

  // Header
  doc.setFontSize(20);
  doc.text("RestoCash Invoice", 20, 20);

  doc.setFontSize(12);
  doc.text(`Invoice #: ${invoice.id}`, 20, 35);
  doc.text(`Date: ${new Date(invoice.createdAt).toLocaleDateString()}`, 20, 45);

  // Member Info
  if (member) {
    doc.text("Member Information:", 20, 65);
    doc.text(`Name: ${member.name}`, 25, 75);
    doc.text(`Card #: ${member.cardNumber}`, 25, 85);
    doc.text(`Plan: ${member.plan.toUpperCase()}`, 25, 95);
  }

  // Items
  doc.text("Order Items:", 20, 115);
  let y = 125;

  orderItems.forEach((item, index) => {
    doc.text(`${index + 1}. ${item.menuItem?.name} x${item.quantity}`, 25, y);
    doc.text(`$${item.total.toFixed(2)}`, 150, y);
    y += 10;
  });

  // Totals
  y += 10;
  doc.text(`Subtotal: $${invoice.subtotal}`, 25, y);
  y += 10;
  doc.text(`Tax: $${invoice.tax}`, 25, y);
  y += 10;
  if (parseFloat(invoice.cashbackEarned) > 0) {
    doc.text(`Cashback Earned: $${invoice.cashbackEarned}`, 25, y);
    y += 10;
  }
  doc.text(`Total: $${invoice.total}`, 25, y);

  // Payment Method
  y += 20;
  doc.text(`Payment Method: ${invoice.paymentMethod.toUpperCase()}`, 25, y);
  if (parseFloat(invoice.cardAmount) > 0) {
    y += 10;
    doc.text(`Card Payment: $${invoice.cardAmount}`, 25, y);
  }
  if (parseFloat(invoice.cashAmount) > 0) {
    y += 10;
    doc.text(`Cash Payment: $${invoice.cashAmount}`, 25, y);
  }

  // Footer
  y += 30;
  doc.text("Thank you for your business!", 20, y);

  // Save the PDF
    doc.save(`invoice_${invoice.id}.pdf`);
  } catch (error) {
    console.error('PDF generation failed:', error);
    throw new Error('Failed to generate PDF invoice');
  }
}

// Export alias for backward compatibility
export { generateInvoicePDF as generateInvoice };
