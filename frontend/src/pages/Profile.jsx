import React, { useContext, useEffect, useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { user,logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  // const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchMyOrders = async () => {
      try {
        const response = await fetch("/api/orders/myOrders", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        const data = await response.json();
        if (response.ok) {
          setOrders(Array.isArray(data) ? data : []);
        }else {
     //token obsolete or 401 :clear and bounce
     if (response.status === 401) {
        logout();
        navigate("/login");
      }
      setOrders([]);
    }
      } catch (error) {
        console.error( error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyOrders();
  }, [user, navigate]);

const handleLogout = () => {
  logout();
  navigate("/login");
};
const containerStyle = {
  maxWidth: "1000px",
  margin: "40px auto",
  padding: "30px",
  backgroundColor: "#18181b",
  borderRadius: "12px",
  border: "1px solid rgba(255, 255, 255, 0.05)",
  color: "#fafafa",
};
const badgeStyle = {
  display: "inline-block",
  padding: "5px 10px",
  backgroundColor: "#3f3f46",
  borderRadius: "6px",
  border: "1px solid rgba(255, 255, 255, 0.1)",
};

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "20px" }}>
      <h2>{user.name}&apos;s Order History</h2>
      {loading && <p>Loading orders...</p>}
      {error && <p style={{ color: "#ef4444" }}>{error}</p>} 
      {!loading && !error && orders.length === 0 && (
        <p>You have not placed any orders yet.</p>
      )}
      {!loading && orders.map((order) => (
        <div
          key={order._id}
          style={{
            marginBottom: "20px",
            padding: "20px",
            border: "1px solid #3f3f46",
            borderRadius: "10px",
          }}
        >
          <p><strong>Order ID:</strong> {order._id}</p>
          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Total:</strong> ${Number(order.totalAmount).toFixed(2)}</p>
          <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
          <ul>
            {order.items?.map((item, index) => (
              <li key={item._id || index}>
                {item.productId?.name || "Product"} — Qty: {item.qty} — ${Number(item.price).toFixed(2)}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Profile;