// src/pages/Home.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} className={`w-4 h-4 ${star <= Math.round(rating) ? "text-amber-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-gray-500 ml-1">{Number(rating).toFixed(1)}</span>
    </div>
  );
}

function ProductCard({ product }) {
  const imageUrl = product.productImage?.startsWith("http")
    ? product.productImage
    : `http://localhost:3000/${product.productImage}`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="relative overflow-hidden bg-gray-50 h-52">
        <img src={imageUrl} alt={product.productName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => { e.target.src = "https://placehold.co/400x300?text=No+Image"; }} />
        <span className="absolute top-3 left-3 bg-white text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">{product.category}</span>
        {product.productStock <= 5 && product.productStock > 0 && (
          <span className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">Only {product.productStock} left!</span>
        )}
        {product.productStock === 0 && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Out of Stock</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <h2 className="text-gray-900 font-semibold text-base leading-snug mb-1 truncate">{product.productName}</h2>
        <StarRating rating={product.rating} />
        <p className="text-gray-500 text-xs mt-2 line-clamp-2 leading-relaxed">{product.description}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-indigo-600 font-bold text-xl">Rs. {Number(product.price).toLocaleString()}</span>
          <span className="text-gray-400 text-xs">{product.productStock} in stock</span>
        </div>
        <button disabled={product.productStock === 0} className="mt-3 w-full bg-gray-900 hover:bg-indigo-600 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-xl transition-colors duration-200 text-sm">
          {product.productStock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const categories = ["All", ...new Set(products.map((p) => p.category).filter(Boolean))];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/api/products");
        setProducts(res.data);
        setFiltered(res.data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = [...products];
    if (selectedCategory !== "All") result = result.filter((p) => p.category === selectedCategory);
    if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);
    setFiltered(result);
  }, [selectedCategory, sortBy, products]);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <header style={{ backgroundColor: "white", borderBottom: "1px solid #e5e7eb", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "24px" }}>🛒</span>
            <span style={{ fontWeight: "700", color: "#111827", fontSize: "20px" }}>ShopNepal</span>
          </div>
          {/* Button */}
          <button
            onClick={() => navigate("/dashboard/products")}
            style={{ backgroundColor: "#4f46e5", color: "white", fontSize: "14px", fontWeight: "600", padding: "8px 16px", borderRadius: "12px", border: "none", cursor: "pointer", whiteSpace: "nowrap" }}
            onMouseOver={(e) => e.target.style.backgroundColor = "#4338ca"}
            onMouseOut={(e) => e.target.style.backgroundColor = "#4f46e5"}
          >
            + Add Product
          </button>
        </div>
      </header>

      {/* Category pills + Sort */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", overflowX: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "nowrap" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: "6px 16px",
                borderRadius: "999px",
                fontSize: "14px",
                fontWeight: "500",
                whiteSpace: "nowrap",
                cursor: "pointer",
                border: selectedCategory === cat ? "none" : "1px solid #e5e7eb",
                backgroundColor: selectedCategory === cat ? "#4f46e5" : "white",
                color: selectedCategory === cat ? "white" : "#4b5563",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{ border: "1px solid #e5e7eb", color: "#4b5563", fontSize: "14px", borderRadius: "8px", padding: "6px 12px", backgroundColor: "white", flexShrink: 0, outline: "none" }}
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Products grid */}
      <main className="max-w-7xl mx-auto px-6 pb-16">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
                <div className="bg-gray-200 h-52 w-full" />
                <div className="p-4 space-y-3">
                  <div className="bg-gray-200 h-4 rounded w-3/4" />
                  <div className="bg-gray-200 h-3 rounded w-1/2" />
                  <div className="bg-gray-200 h-8 rounded w-full mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
            <p className="text-gray-400">Add some products from the dashboard.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </main>

      <footer className="bg-gray-900 text-gray-400 text-center py-6 text-sm">
        © 2025 ShopNepal. All rights reserved.
      </footer>
    </div>
  );
}
