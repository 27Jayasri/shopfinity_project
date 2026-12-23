import React, { useState, useEffect } from "react";
import axios from "axios";
import "./style.css";

function App() {
  const defaultProducts = [
    {
      _id: 1,
      name: "shoes",
      price: 500,
      category: "Men",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
      _id: 2,
      name: "Fresh Apples",
      price: 120,
      category: "Grocery",
      image:
        "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"
    },
    {
      _id: 3,
      name: "Saree",
      price: 1499,
      category: "Women",
      image:
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c"
    },
    {
      _id: 4,
      name: "lip color",
      price: 200,
      category: "Women",
      image:
        "https://images.unsplash.com/photo-1586495777744-4413f21062fa"
    },
    {
      _id: 5,
      name: "western wear",
      price: 350,
      category: "Women",
      image:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518"
    }
  ];

  const [products, setProducts] = useState(defaultProducts);
  const [filteredProducts, setFilteredProducts] = useState(defaultProducts);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [page, setPage] = useState("home");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ Add Product states
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newImage, setNewImage] = useState("");
  const [newCategory, setNewCategory] = useState("Men");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        if (res.data.length > 0) {
          setProducts(res.data);
          setFilteredProducts(res.data);
        }
      })
      .catch(() => {
        setProducts(defaultProducts);
        setFilteredProducts(defaultProducts);
      });
  }, []);

  useEffect(() => {
    let data = products;

    if (category !== "All") {
      data = data.filter((p) => p.category === category);
    }

    if (search) {
      data = data.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredProducts(data);
  }, [search, category, products]);

  const login = () => {
    alert("Login Successful ✅");
    setPage("home");
  };

  const register = () => {
    alert("Registered Successfully ✅");
    setPage("login");
  };

  const addToCart = (product) => {
  setCart([...cart, product]);
  alert("Added to cart");
};
const placeOrder = () => {
  const orderedItems = cart.map((item) => ({
    ...item,
    payment: paymentMethod
  }));

  setOrders([...orders, ...orderedItems]);
  setCart([]);
  alert(`Order placed successfully with ${paymentMethod} ✅`);
  setPage("orders");
};



  const addToWishlist = (product) => {
    if (!wishlist.find((p) => p._id === product._id)) {
      setWishlist([...wishlist, product]);
      alert("Added to wishlist");
    }
  };

  // ✅ Add Product with category
  const addNewProduct = () => {
    if (!newName || !newPrice || !newImage) {
      alert("Enter product name, price, image and category");
      return;
    }

    const newProduct = {
      _id: Date.now(),
      name: newName,
      price: Number(newPrice),
      category: newCategory,
      image: newImage
    };

    const updated = [...products, newProduct];
    setProducts(updated);
    setFilteredProducts(updated);

    setNewName("");
    setNewPrice("");
    setNewImage("");
    setNewCategory("Men");

    alert("Product added successfully ✅");
  };

  return (
    <div>
      {/* NAVBAR */}
      <div className="navbar">
        <h1 className="logo">SHOPFINITY</h1>

        <input
          className="search"
          placeholder="Search for products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="nav-links">
  <button onClick={() => setPage("home")}>Home</button>
  <button onClick={() => setPage("login")}>Login</button>
  <button onClick={() => setPage("register")}>Register</button>

  <button onClick={() => setPage("cart")}>
    Cart ({cart.length})
  </button>

  <button onClick={() => setPage("orders")}>
    Orders ({orders.length})
  </button>

  <button onClick={() => setPage("wishlist")}>
    Wishlist ({wishlist.length})
  </button>
</div>
      </div>

      {/* HOME */}
      {page === "home" && (
        <>
          <div className="categories">
            {[
              "All",
              "Women",
              "Men",
              "Electronics",
              "Baby",
              "Grocery",
              "Home Appliance"
            ].map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)}>
                {cat}
              </button>
            ))}
          </div>

          {/* ✅ ADD PRODUCT BOX */}
          <div className="add-product-box">
            <h2>Add Product</h2>

            <input
              type="text"
              placeholder="Product Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />

            <input
              type="number"
              placeholder="Price"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
            />

            <input
              type="text"
              placeholder="Paste Image URL"
              value={newImage}
              onChange={(e) => setNewImage(e.target.value)}
            />

            {/* ✅ CATEGORY DROPDOWN */}
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            >
              <option>Women</option>
              <option>Men</option>
              <option>Electronics</option>
              <option>Baby</option>
              <option>Grocery</option>
              <option>Home Appliance</option>
            </select>

            <button onClick={addNewProduct}>Add</button>
          </div>

          <div className="products">
            {filteredProducts.map((p) => (
              <div className="card" key={p._id}>
                <span
                  className="wishlist-icon"
                  onClick={() => addToWishlist(p)}
                >
                  ❤
                </span>

                <img src={p.image} alt={p.name} />
                <h3>{p.name}</h3>
                <p className="price">₹{p.price}</p>
                <p>{p.category}</p>
                <div className="rating">⭐⭐⭐⭐☆</div>

                <button onClick={() => addToCart(p)}>Add to Cart</button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* LOGIN */}
      {page === "login" && (
  <div className="modern-login-page">
    <div className="modern-login-card">
      <div className="login-left">
        <h2>Login In</h2>

        <input
          type="text"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <p className="forgot-text">forgot password</p>

        <button onClick={login}>Log In</button>

        <p
          className="signup-link"
          onClick={() => setPage("register")}
        >
          Sign up
        </p>

        <div className="social-icons">
          <span>G</span>
          <span>f</span>
        </div>
      </div>

      <div className="login-right">
        <img
          src="https://cdn-icons-png.flaticon.com/512/263/263142.png"
          alt="cart"
        />
      </div>
    </div>
  </div>
)}
     {page === "register" && (
     <div
    style={{
      display: "flex",
      justifyContent: "center",
      paddingTop: "40px",
      minHeight: "80vh",
      background: "#f3f3f3"
    }}
  >
    <div
      style={{
        background: "white",
        width: "380px",
        padding: "25px",
        borderRadius: "8px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        border: "1px solid #ddd"
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Create Account</h2>

      <label style={{ fontWeight: "bold" }}>Your name</label>
      <input
        type="text"
        placeholder="Enter your name"
        style={inputStyle}
      />

      <label style={{ fontWeight: "bold" }}>Mobile number</label>
      <div style={{ display: "flex", gap: "10px" }}>
        <select style={{ ...inputStyle, width: "100px" }}>
          <option>IN +91</option>
        </select>

        <input
          type="text"
          placeholder="Mobile number"
          style={{ ...inputStyle, flex: 1 }}
        />
      </div>

      <label style={{ fontWeight: "bold" }}>Email (optional)</label>
      <input
        type="email"
        placeholder="Enter email"
        style={inputStyle}
      />

      <label style={{ fontWeight: "bold" }}>Password</label>
      <input
        type="password"
        placeholder="At least 6 characters"
        style={inputStyle}
      />

      <button onClick={register} style={registerButtonStyle}>
        Register
      </button>
    </div>
  </div>
)}
        
{/* CART */}
{page === "cart" && (
  <div className="cart-page">
    <h2>Your Cart</h2>

    {cart.length === 0 ? (
      <p>Your cart is empty</p>
    ) : (
      <>
        {cart.map((p, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              background: "white",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <img
              src={p.image}
              alt={p.name}
              style={{
                width: "80px",
                height: "80px",
                objectFit: "cover",
                borderRadius: "8px"
              }}
            />

            <div>
              <h3 style={{ margin: "0 0 5px 0" }}>{p.name}</h3>

              <p
                style={{
                  margin: "0",
                  color: "#ff3f6c",
                  fontWeight: "bold"
                }}
              >
                ₹{p.price}
              </p>

              <p
                style={{
                  margin: "5px 0 0 0",
                  color: "#666"
                }}
              >
                {p.category}
              </p>
            </div>
          </div>
        ))}

        <div style={{ marginTop: "20px", marginBottom: "20px" }}>
  <h3>Select Payment Method</h3>

  <select
    value={paymentMethod}
    onChange={(e) => setPaymentMethod(e.target.value)}
    style={{
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #ccc"
    }}
  >
    <option>Cash on Delivery</option>
    <option>UPI</option>
    <option>Net Banking</option>
    <option>GPay</option>
  </select>

  {(paymentMethod === "UPI" || paymentMethod === "GPay") && (
    <div
      style={{
        marginTop: "20px",
        textAlign: "center",
        background: "white",
        padding: "15px",
        borderRadius: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <p style={{ fontWeight: "bold" }}>
        Scan QR to pay with {paymentMethod}
      </p>

      <img
        src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=SHOPFINITY-PAYMENT"
        alt="QR Scanner"
        style={{
          width: "200px",
          height: "200px",
          marginTop: "10px"
        }}
      />
    </div>
  )}

  {paymentMethod === "Net Banking" && (
    <div
      style={{
        marginTop: "20px",
        background: "white",
        padding: "15px",
        borderRadius: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <p style={{ fontWeight: "bold" }}>
        Redirecting to secure bank payment 🔐
      </p>

      <select
        style={{
          width: "100%",
          padding: "10px",
          marginTop: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      >
        <option>Select Bank</option>
        <option>SBI</option>
        <option>HDFC</option>
        <option>ICICI</option>
        <option>Axis Bank</option>
      </select>
    </div>
  )}
</div>
          <button
          onClick={placeOrder}
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "20px",
            background: "#ff3f6c",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          Place Order
        </button>
      </>
    )}
  </div>
)}

{/* ORDERS */}
{page === "orders" && (
  <div
    style={{
      padding: "30px",
      background: "#f8f8f8",
      minHeight: "100vh"
    }}
  >
    <h2 style={{ color: "green", marginBottom: "20px" }}>
      Your Order History 📦
    </h2>

    {orders.length === 0 ? (
      <p>No orders yet</p>
    ) : (
      orders.map((p, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
            background: "white",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}
        >
          <img
            src={p.image}
            alt={p.name}
            style={{
              width: "80px",
              height: "80px",
              objectFit: "cover",
              borderRadius: "8px"
            }}
          />

          <div>
            <h3>{p.name}</h3>
            <p style={{ color: "#ff3f6c", fontWeight: "bold" }}>
              ₹{p.price}
            </p>
            <p>{p.category}</p>
            <p style={{ color: "green", fontWeight: "bold" }}>
              Ordered Successfully ✅
            </p>
            <p style={{ color: "#555" }}>
              Delivery by Tomorrow 🚚
            </p>
          </div>
        </div>
      ))
    )}
  </div>
)}

      {page === "wishlist" && (
  <div
    style={{
      padding: "30px",
      background: "#f5f5f5",
      minHeight: "100vh"
    }}
  >
    <h2 style={{ marginBottom: "20px" }}>My Wishlist ❤️</h2>

    {wishlist.length === 0 ? (
      <p>No items in wishlist</p>
    ) : (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px"
        }}
      >
        {wishlist.map((p, i) => (
          <div
            key={i}
            style={{
              background: "white",
              borderRadius: "12px",
              padding: "15px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              transition: "0.3s",
              cursor: "pointer"
            }}
          >
            <img
              src={p.image}
              alt={p.name}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />

            <h3 style={{ marginTop: "10px" }}>{p.name}</h3>
            <p style={{ fontWeight: "bold", color: "#ff3f6c" }}>
              ₹{p.price}
            </p>
            <p>{p.category}</p>
             <p style={{ color: "#555" }}>
             Payment: {p.payment}
             </p>

            <button
              onClick={() => addToCart(p)}
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "10px",
                background: "#ff3f6c",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Move to Cart
            </button>
          </div>
        ))}
      </div>
    )}
  </div>
)}
    </div>
  );
}
const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "8px 0 15px 0",
  border: "1px solid #ccc",
  borderRadius: "4px",
  boxSizing: "border-box"
};

const registerButtonStyle = {
  width: "100%",
  padding: "12px",
  background: "#ff9900",
  color: "white",
  border: "none",
  borderRadius: "4px",
  fontWeight: "bold",
  cursor: "pointer"
};
export default App;