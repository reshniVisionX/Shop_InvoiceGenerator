import React, { useState } from 'react';
import AddProduct from './AddProduct';
import RemoveProduct from './RemoveProduct'; // This will be used for clearing all items
import GenerateInvoice from './GenerateInvoice';
import '../Css/Styles.css'; 
import { useNavigate } from "react-router-dom";

const HomePage = () => {
    const [invoiceItems, setInvoiceItems] = useState([]);
    const [taxRate, setTaxRate] = useState(0.08); // Assuming an 8% tax rate from the image
    const navigate = useNavigate();

    const handleAdd = (item) => {
        // Check if the product already exists in the invoice items
        setInvoiceItems((prevItems) => {
            const existingItemIndex = prevItems.findIndex(
                (invItem) => invItem.pid === item.pid
            );

            if (existingItemIndex > -1) {
                // If it exists, update the quantity and total price
                const updatedItems = [...prevItems];
                const existingItem = updatedItems[existingItemIndex];
                existingItem.quantity += item.quantity;
                existingItem.totalPrice = existingItem.price * existingItem.quantity;
                return updatedItems;
            } else {
                // Otherwise, add the new item
                return [...prevItems, item];
            }
        });
    };

    const handleRemoveItem = (pidToRemove) => {
        setInvoiceItems((prevItems) =>
            prevItems.filter((item) => item.pid !== pidToRemove)
        );
    };

    const handleClearAll = () => {
        setInvoiceItems([]);
    };

    const subtotal = invoiceItems.reduce((acc, item) => acc + item.totalPrice, 0);
    const taxAmount = subtotal * taxRate;
    const total = subtotal + taxAmount;

    return (
        <div className="invoice-generator-container">
            <header className="header">
                <h1>
                    <span role="img" aria-label="apple" className="icon-apple">
                        🍎
                    </span>{' '}
                    JuiceFlow Freshjuice Shop{' '}
                    <span role="img" aria-label="dollar" className="icon-dollar">
                        💲
                    </span>
                     
                    <span>
                       <button onClick={() => navigate("/admin")} class="admin-btn">+</button>
                    </span>
                </h1>
                <p>JuiceFlow – Freshness in Every Sip.</p>
            </header>

            <section className="section select-product-section">
                <h2 className="section-title">Select Product</h2>
                <AddProduct onAdd={handleAdd} />
            </section>

            <section className="section invoice-items-section">
                <div className="invoice-items-header">
                    <h2 className="section-title">Invoice Items</h2>
                    <button className="clear-all-button" onClick={handleClearAll}>
                        Clear All
                    </button>
                </div>
                <div>
                    {invoiceItems.length === 0 ? (
                        <p>No items added yet.</p>
                    ) : (
                        invoiceItems.map((item, idx) => (
                            <div key={idx} className="invoice-item">
                                <div className="item-details">
                                    <span className="item-name">{item.P_name}</span> -{' '}
                                    <span className="item-quantity">
                                        ₹ {item.price.toFixed(2)} x {item.quantity}
                                    </span>
                                </div>
                                <span className="item-price">
                                    ₹ {item.totalPrice.toFixed(2)}
                                </span>
                                <button
                                    className="remove-item-button"
                                    onClick={() => handleRemoveItem(item.pid)}
                                >
                                    <img src="https://img.icons8.com/ios-filled/50/000000/trash.png" alt="Remove" /> {/* Trash icon */}
                                </button>
                            </div>
                        ))
                    )}
                </div>
                <div className="invoice-summary">
                    <div className="summary-row">
                        <span className="summary-label">Subtotal:</span>
                        <span className="summary-value">₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                        <span className="summary-label">Tax ({taxRate * 100}%):</span>
                        <span className="summary-value">₹{taxAmount.toFixed(2)}</span>
                    </div>
                    <div className="summary-row total-row">
                        <span className="summary-label">Total:</span>
                        <span className="summary-value">₹{total.toFixed(2)}</span>
                    </div>
                </div>
            </section>

            <section className="section generate-invoice-section">
                <h2 className="section-title">Generate Invoice</h2>
                {/* The GenerateInvoice component will handle the download functionality */}
                <GenerateInvoice items={invoiceItems} subtotal={subtotal} taxAmount={taxAmount} total={total} taxRate={taxRate}/>
            </section>
        </div>
    );
};

export default HomePage;