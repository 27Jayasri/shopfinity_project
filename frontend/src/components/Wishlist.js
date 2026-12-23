function Wishlist({ wishlist }) {

  return (
    <div style={{ padding: "20px" }}>
      <h2>❤️ Wishlist</h2>

      <div className="grid">
        {wishlist.map((p, i) => (
          <div className="card" key={i}>
            <img src={p.image} alt="" />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Wishlist;