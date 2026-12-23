function Cart({ cart,setPage }) {

  return(

    <div className="cart-container">

      <h2>Your Cart</h2>

      {cart.map((item,i)=>(

        <div key={i} className="cart-item">

          {item.name} - ₹{item.price}

        </div>

      ))}

      <button
      onClick={()=>setPage("order")}>
        Place Order
      </button>



    </div>

  )

}

export default Cart