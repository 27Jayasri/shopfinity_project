import React from "react";

function Navbar({ setSearch, setPage, cart }) {

  return (
    <div className="navbar">

      <h1 className="logo" onClick={() => setPage("home")}>
        Shopfinity
      </h1>

      <input
        type="text"
        placeholder="Search products..."
        onChange={(e)=>setSearch(e.target.value)}
      />

      <div>

        <button onClick={()=>setPage("home")}>
          Home
         </button>

        <button onClick={()=>setPage("login")}>
          Login
        </button>

        <button onClick={()=>setPage("register")}>
          Register
        </button>

        <button onClick={()=>setPage("cart")}>
          Cart ({cart.length})
        </button>
          
         <button onClick={() => setPage("orders")}>
           Orders ({orders.length})
          </button>
        <button onClick={() => setPage("orders")}>
         Orders ({orders.length})
        </button>

        <button onClick={()=>setPage("Wishlist")}>
          Wishlist
        </button>

      </div>

    </div>
  );
}

export default Navbar;