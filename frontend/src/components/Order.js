import { useState } from "react";

function Order({ cart, setPage }) {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [success, setSuccess] = useState(false);

  const placeOrder = () => {

    if (!name || !phone || !address) {
      alert("Please fill all details");
      return;
    }

    setSuccess(true);

  };

  return (

    <div className="order-container">

      <h2>Order Summary</h2>

      {cart.map((item, i) => (

        <div key={i} className="cart-item">
          {item.name} - ₹{item.price}
        </div>

      ))}

      <hr />

      <h2>Customer Details</h2>

      <input
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <textarea
        placeholder="Enter Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <button className="order-btn" onClick={placeOrder}>
        Place Order
      </button>

      {success && (

        <div className="success">

          <h3>✅ Order Placed Successfully!</h3>

          <p>Thank you {name} for your order.</p>

          <button onClick={() => setPage("home")}>
            Continue Shopping
          </button>

        </div>

      )}

    </div>

  );

}

export default Order;