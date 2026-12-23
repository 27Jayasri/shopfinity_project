import { useState } from "react";
import axios from "axios";

function AddProduct() {
  const [data,setData]=useState({});

  const add = async () => {
    await axios.post("http://localhost:5000/products", data);
    window.location.reload();
  };

  return (
    <div>
      <input placeholder="Name" onChange={(e)=>setData({...data,name:e.target.value})}/>
      <input placeholder="Price" onChange={(e)=>setData({...data,price:e.target.value})}/>
      <input placeholder="Image URL" onChange={(e)=>setData({...data,image:e.target.value})}/>
      <input placeholder="Category" onChange={(e)=>setData({...data,category:e.target.value})}/>
      <button onClick={add}>Add</button>
    </div>
  );
}

export default AddProduct;