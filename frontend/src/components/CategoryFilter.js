function CategoryFilter({ setFilter }) {
  return (
    <div className="category">
      <button onClick={()=>setFilter("")}>All</button>
      <button onClick={()=>setFilter("Women")}>Women</button>
      <button onClick={()=>setFilter("Men")}>Men</button>
      <button onClick={()=>setFilter("Grocery")}>Grocery</button>
      <button onClick={()=>setFilter("Electronics")}>Electronics</button>

      {/* 🔥 NEW */}
      <button onClick={()=>setFilter("Baby")}>Baby</button>
      <button onClick={()=>setFilter("Jewels")}>Jewels</button>
      <button onClick={()=>setFilter("Sports")}>Sports</button>
    </div>
  );
}

export default CategoryFilter;