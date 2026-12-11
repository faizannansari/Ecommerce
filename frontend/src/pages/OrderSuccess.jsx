import React from "react";
import { Link} from "react-router-dom";
// import "../styles/Checkout.css";

const OrderSuccess = () => {
  // const { state } = useLocation();
  const containerStyle = {
    maxWidth: "600px",
    margin: "50px auto",
    padding: "50px 30px",
    textAlign: "center",
    backgroundColor: "#18181b",
    borderRadius: "16px",
    boxShadow: "0 10px 40px rgba(0, 0, 0, 0.5)",
  };

  return (
    <div style={containerStyle}>
      <h2 style={{ color: "#10b981", fontSize: "2.5rem", marginBottom: "20px" }}>
        payment Successful!</h2>
      <p style={{ color: "#a1a1aa", fontSize: "1.2rem", marginBottom: "40px" }}>
        Thanks you for order.we have received your payment and will process your shipment shortly.
      </p>
      <Link to="/shop" className="btn">Continue Shopping</Link> 
    </div>
  );
};

export default OrderSuccess;