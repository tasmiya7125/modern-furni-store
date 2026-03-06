import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const Checkout = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [showSuccess, setShowSuccess] = useState(false);

  if (!state || !state.product) {
    return <h2 style={{ padding: "40px" }}>No product selected</h2>;
  }

  const { product, qty } = state;
  const total = product.price * qty;

  return (
    <>
      <div className="checkout-wrapper">
        <h2>Checkout</h2>

        <div className="checkout-card">
          <img src={product.img} alt={product.name} />

          <div className="checkout-info">
            <h3>{product.name}</h3>
            <p>Quantity: {qty}</p>
            <p>₹{product.price}.00 × {qty}</p>

            <h4>Total: ₹{total}.00</h4>

            <button
              className="place-order-btn"
              onClick={() => setShowSuccess(true)}
            >
              Place Order
            </button>

            <button
              className="back-btn"
              onClick={() => navigate(-1)}
            >
              ← Back
            </button>
          </div>
        </div>
      </div>

      {/* ✅ SUCCESS MODAL */}
      {showSuccess && (
        <div className="order-success-overlay">
          <div className="order-success-box">
            <div className="success-icon">✓</div>
            <h2>Order Placed Successfully</h2>
            <p>
              Thank you for your purchase.
              <br />
              Your order will be delivered soon.
            </p>

            <button
              className="success-btn"
              onClick={() => navigate("/products")}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Checkout;
