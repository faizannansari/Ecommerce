import React from "react";

const textualStyle = {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "40px",
    backgroundColor: "#18181b",
    borderRadius: "16px",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    lineHeight: "1.8",
    color: "#a1a1aa",
};

const ReturnPolicy = () => {
    return (
        <div style={textualStyle}>
            <h2 style={{ color: '#fff', marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '15px' }}>
                Return & Refund Policy
            </h2>

            <p style={{ marginBottom: '20px' }}>
                We want you to feel confident while shopping with us. If you are not completely satisfied with your purchase, we are here to help with a smooth return or exchange process.
            </p>

            <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>1. Return Window</h4>
            <p style={{ marginBottom: '15px' }}>
                Customers may request a return within 7 days from the date of delivery for eligible items. Products must be unused, in original packaging, and in the same condition as received.
            </p>

            <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>2. Non-Returnable Items</h4>
            <p style={{ marginBottom: '15px' }}>
                Certain products such as customized items, gift cards, perishable goods, digital products, and items that have been used or damaged by the customer may not be eligible for return.
            </p>

            <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>3. Refund Process</h4>
            <p style={{ marginBottom: '15px' }}>
                Once the returned item is inspected and approved, the refund will be processed to the original payment method within 5 to 10 business days. Shipping charges are not always refundable unless the return is due to a product defect or an error on our part.
            </p>

            <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>4. Exchanges</h4>
            <p style={{ marginBottom: '15px' }}>
                If you received a damaged, incorrect, or defective product, we will arrange an exchange or replacement at no additional cost, subject to product availability.
            </p>

            <h4 style={{ color: '#f97316', marginTop: '25px', marginBottom: '10px' }}>5. Contact Us</h4>
            <p style={{ marginBottom: '15px' }}>
                For return requests, refund inquiries, or support related to your order, please contact our customer support team with your order ID and product details. We will assist you as quickly as possible.
            </p>
        </div>
    );
};

export default ReturnPolicy;