import React, { useState ,useEffect} from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./admin.css"; 

function AdminFunctionalities() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
   const [orders, setOrders] = useState([]);

    useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders");
        setOrders(res.data); // backend already sorts by createdAt DESC
      } catch (err) {
        console.error("Error fetching orders:", err.message);
      }
    };

    fetchOrders();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/products", {
        P_name: name,
        price,
      });

      setMessage(res.data.message);
      setName("");
      setPrice("");
    } catch (err) {
      setMessage(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div>
      {/* 🔹 Navbar */}
      <nav className="navbar">
        <h2 className="navbar-title">Admin Panel</h2>
        <Link to="/" className="navbar-link">Home</Link>
      </nav>

      {/* 🔹 Form Section */}
      <div class="Admin-page">
        <div class="create">
      <div className="form-container">
        <h2 className="form-title">Create Product</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
           
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="form-input"
              placeholder="Enter the prooduct name"
            />
          </div>
          <div className="form-group">
         
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              className="form-input"
              placeholder="Enter the price"
            />
          </div>
          <button type="submit" className="btn-submit">Add Product</button>
        </form>
        {message && <p className="form-message">{message}</p>}
      </div>
      </div>
      <div class = "history">
              <h2 className="history-title">Order History</h2>
      <div className="history-cards">
        {orders.length === 0 ? (
          <p className="no-orders">No orders found.</p>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order._id}>
              <h3 class="side-name">{order.name}</h3>
              <p><strong class="side-title">Phone:</strong> {order.phno}</p>
              <p><strong class="side-title">Total Orders:</strong> {order.totalOrders}</p>
              <p><strong class="side-title">Total Price:</strong><span class="rps"> ₹</span>{order.totalPrice.toFixed(2)}</p>
              <p className="order-date">
                {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
      </div>
    </div>

    </div>
  );
}

export default AdminFunctionalities;
