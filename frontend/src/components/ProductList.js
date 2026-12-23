import { useEffect, useState } from "react";
import axios from "axios";

function ProductList({ search, setPage, cart, setCart }) {

  const [products,setProducts] = useState([]);

  useEffect(()=>{

    axios.get("http://localhost:5000/products")
    .then(res=>setProducts(res.data))

  },[])

  const addCart = (p)=>{

    setCart([...cart,p])
    setPage("cart")

  }

  const orderNow = (p)=>{

    setCart([p])
    setPage("order")

  }

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  return(

    <div className="grid">

      {filtered.map((p,i)=>(

        <div className="card" key={i}>

          <img src={p.image} alt={p.name} />

          <h3>{p.name}</h3>

          <p>₹{p.price}</p>

          <button onClick={()=>addCart(p)}>
            Add to Cart
          </button>

          <button className="order-btn"
          onClick={()=>orderNow(p)}>
            Order Now
          </button>

        </div>

      ))}

    </div>

  )

}

export default ProductList