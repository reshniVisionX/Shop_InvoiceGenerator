import React, { useState } from 'react';
import jsPDF from 'jspdf';
import '../Css/Styles.css';
import axios from 'axios'; 

const GenerateInvoice = ({ items, subtotal, taxAmount, total, taxRate }) => {
  const [customerName, setCustomerName] = useState('');
  const [customerMobile, setCustomerMobile] = useState('');
 const [message, setMessage] = useState(""); 

const Validate = () => {
  if (!customerName.trim()) {
    setMessage("❌ Customer name is required");
    return false;
  }

  if (!/^\d{10}$/.test(customerMobile)) {
    setMessage("❌ Phone number must be 10 digits");
    return false;
  }

  if (!items || items.length === 0) {
    setMessage("❌ At least one item is required");
    return false;
  }

  // Clear any previous message if validation passes
  setMessage("");
  return true;
};



  // Function to generate PDF content
  const createPdf = () => {
    const doc = new jsPDF();
    const date = new Date().toLocaleDateString();
    const time = new Date().toLocaleTimeString();

    // Shop Details
    doc.setFont('courier', 'italic'); 
    doc.setFontSize(14);
    doc.setTextColor(186, 36, 13);
    doc.text('JuiceFlow Shop', 45, 18);
    doc.setFontSize(10);
    doc.text('123 Fresh Street, GreenTown', 45, 24);
    doc.text('Contact: +1 (555) 123-4567', 45, 30);

    // Title in Center
    doc.setFont('times', 'bold');
    doc.setFontSize(20);
    doc.setTextColor(255, 140, 0);  
    doc.text('Invoice', 105, 42, { align: 'center' });

    // Date & Time
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100); 
    doc.text(`Date: ${date}`, 14, 52);
    doc.text(`Time: ${time}`, 180, 52, { align: 'right' });

    // Customer Info
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`Customer: ${customerName || '-'}`, 14, 62);
    doc.text(`Mobile: ${customerMobile || '-'}`, 14, 70);

    // Table Header Background
    let yPos = 80;
    doc.setFillColor(255, 140, 0);
    doc.rect(14, yPos - 6, 180, 8, 'F');

    // Table Header
    doc.setFontSize(12);
    doc.setTextColor(255, 255, 255);
    doc.text('Item', 14, yPos);
    doc.text('Qty', 80, yPos);
    doc.text('Price', 110, yPos);
    doc.text('Total', 150, yPos);
    yPos += 8;

    // Items
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(50, 50, 50);
    items.forEach((item, index) => {
      if (index % 2 === 0) {
        doc.setFillColor(255, 235, 200); 
        doc.rect(14, yPos - 6, 180, 8, 'F');
      }

      doc.text(item.P_name, 14, yPos);
      doc.text(String(item.quantity), 80, yPos);
      doc.text(`$${item.price.toFixed(2)}`, 110, yPos);
      doc.text(`$${item.totalPrice.toFixed(2)}`, 150, yPos);
      yPos += 8;
    });

    // Summary
    yPos += 10;
    doc.setTextColor(39, 174, 96);
    doc.text(`Subtotal: $${subtotal.toFixed(2)}`, 110, yPos);
    yPos += 6;
    doc.text(`Tax (${taxRate * 100}%): $${taxAmount.toFixed(2)}`, 110, yPos);
    yPos += 6;
    doc.setFontSize(14);
    doc.setFont('times', 'bold');
    doc.text(`Total: $${total.toFixed(2)}`, 110, yPos);

    // Footer
    yPos += 20;
    doc.setFillColor(255, 140, 0);
    doc.rect(0, yPos - 6, 210, 12, 'F');
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.text('Thank you for choosing JuiceFlow! Stay Fresh always..!', 105, yPos, { align: 'center' });

    return doc;
  };

  // Open in new tab
  const handlePreview = () => {
      if (!Validate()) return; 
    const doc = createPdf();
    const pdfBlob = doc.output('blob');
    const pdfUrl = URL.createObjectURL(pdfBlob);
    window.open(pdfUrl);
  };

  // Download directly
  const handleDownload = () => {
      if (!Validate()) return; 
    const doc = createPdf();
    doc.save('invoice.pdf');
    InsertInto();
  };

   const InsertInto = async () => {
    try {
     // validation first
      await axios.post("http://localhost:5000/api/orders", {
        name: customerName,
        phno: customerMobile,
        totalOrders: items.length,
        totalPrice: total,
      });

      setMessage("✅ Order saved successfully!");
    } catch (err) {
      setMessage(`❌ ${err.message || err.response?.data?.error}`);
    }
  };


  return (
    <div className="Invoicecontainer">
      <input 
        type="text" 
        id="name" 
        name="name" 
        placeholder="Enter customer name" 
        className="invoice-entry" 
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        required 
      />

      <input 
        type="tel" 
        id="mobile" 
        name="mobile" 
        placeholder="Enter customer mobile number" 
        className="invoice-entry" 
        value={customerMobile}
        onChange={(e) => setCustomerMobile(e.target.value)}
        required 
      />
      <div class="messages">{message}</div>

      <button onClick={handlePreview} className="download-button">
        Generate Invoice
      </button>
      <button onClick={handleDownload} className="download-button">
        Download Invoice
      </button>
    </div>
  );
};

export default GenerateInvoice;
