import React, { useState } from "react";
import axios from "axios";

function PostProduct() {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const addProduct = () => {
    axios.post("http://localhost:5000/products", {
      name,
      price,
      image
    }).then(() => {
      alert("Product Added");
      window.location.reload();
    });
  };

  return (
    <div className="container">
      <h2>Add Product</h2>

      <input placeholder="Name" onChange={(e)=>setName(e.target.value)} />
      <input placeholder="Price" onChange={(e)=>setPrice(e.target.value)} />
      <input placeholder="Image URL" onChange={(e)=>setImage(e.target.value)} />

      <button onClick={addProduct}>Add</button>
    </div>
  );
}

export default PostProduct;