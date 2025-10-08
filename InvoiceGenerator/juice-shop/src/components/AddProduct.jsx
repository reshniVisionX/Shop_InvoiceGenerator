import React, { useState, useEffect } from 'react';
import axios from 'axios'; 
import '../Css/Styles.css';

const AddProduct = ({ onAdd }) => {
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [price, setPrice] = useState(0);

    // Fetch from DB using backend API
    useEffect(() => {
        axios.get('http://localhost:5000/api/products') // <-- Replace with your backend route
            .then(res => {
                setProducts(res.data); 
            })
            .catch(err => {
                console.error("Error fetching products:", err);
            });
    }, []);

    const handleProductChange = (e) => {
        const pid = e.target.value;
        const product = products.find((p) => p.pid === pid);
        setSelectedProduct(product);
        if (product) {
            setPrice(product.price * quantity);
        } else {
            setPrice(0);
        }
    };

    const handleQuantityChange = (e) => {
        const q = parseInt(e.target.value, 10);
        setQuantity(q);
        if (selectedProduct) {
            setPrice(selectedProduct.price * q);
        }
    };

    const handleAddClick = () => {
        if (selectedProduct && quantity > 0) {
            onAdd({
                ...selectedProduct,
                quantity,
                totalPrice: price,
            });
            setSelectedProduct(null);
            setQuantity(1);
            setPrice(0);
            document.querySelector('.product-select').value = ""; 
        }
    };

    return (
        <div>
            <label htmlFor="product-select" className="product-label">
                Product
            </label>
            <select
                id="product-select"
                className="product-select"
                onChange={handleProductChange}
                value={selectedProduct ? selectedProduct.pid : ''}
            >
                <option value="">Choose a Juice...</option>
                {products.map((p) => (
                    <option key={p.pid} value={p.pid}>
                        {p.P_name} — ₹{p.price}
                    </option>
                ))}
            </select>

            <label htmlFor="quantity-input" className="product-label">
                Quantity
            </label>
            <input
                id="quantity-input"
                type="number"
                value={quantity}
                onChange={handleQuantityChange}
                min="1"
                className="quantity-input"
            />

            <button onClick={handleAddClick} className="add-product-button">
                Add Product
            </button>
        </div>
    );
};

export default AddProduct;
