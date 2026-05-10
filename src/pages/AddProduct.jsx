// src/pages/AddProduct.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    productName: "",
    price: "",
    description: "",
    category: "",
    rating: "",
    productStock: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const categories = [
    "Electronics", "Rice", "Footwear", "Books",
    "Home & Kitchen", "Sports", "Beauty", "Toys", "Other",
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!imageFile) {
      setError("Please select a product image.");
      return;
    }

    const formData = new FormData();
    formData.append("productName", form.productName);
    formData.append("price", Number(form.price));
    formData.append("description", form.description);
    formData.append("category", form.category);
    formData.append("rating", Number(form.rating));
    formData.append("productStock", Number(form.productStock));
    formData.append("productImage", imageFile);

    try {
      setLoading(true);
      const res = await API.post("/api/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log("✅ Product created:", res.data);
      setSuccess(true);
      setForm({ productName: "", price: "", description: "", category: "", rating: "", productStock: "" });
      setImageFile(null);
      setPreview(null);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      // Shows the real backend error instead of a generic message
      const msg =
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Failed to add product.";
      console.error("❌ Error details:", err.response || err);
      setError(typeof msg === "string" ? msg : JSON.stringify(msg));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 min-h-screen flex flex-col">
        <div className="h-16 flex items-center justify-center bg-gray-950">
          <span className="text-white font-bold text-lg tracking-wide">🛒 AdminPanel</span>
        </div>
        <nav className="flex-1 px-3 py-6 space-y-1">
          <a href="/dashboard" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            Dashboard
          </a>
          <a href="/dashboard/products" className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-indigo-600 text-white font-medium">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Product
          </a>
          <a href="/" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            View Store
          </a>
        </nav>
        <div className="p-4 border-t border-gray-700">
          <button onClick={() => { localStorage.removeItem("token"); navigate("/login"); }} className="w-full flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-red-400 transition-colors text-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Add New Product</h1>
            <p className="text-gray-500 mt-1">Fill in the details below to add a product to your store.</p>
          </div>

          {success && (
            <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-5 py-4 rounded-xl flex items-center gap-3">
              <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              <span className="font-medium">Product added successfully! 🎉</span>
            </div>
          )}

          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-xl">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                <div>
                  <p className="font-semibold">Error</p>
                  <p className="text-sm mt-0.5">{error}</p>
                  <p className="text-xs mt-2 text-red-400">Open browser console (F12) for full details.</p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Product Image *</label>
                <div
                  onClick={() => document.getElementById("imgInput").click()}
                  className={`border-2 border-dashed rounded-xl cursor-pointer transition-all ${preview ? "border-indigo-300 bg-indigo-50" : "border-gray-300 hover:border-indigo-400 hover:bg-gray-50"} flex flex-col items-center justify-center p-6 min-h-40`}
                >
                  {preview ? (
                    <img src={preview} alt="Preview" className="max-h-48 rounded-lg object-contain" />
                  ) : (
                    <>
                      <svg className="w-10 h-10 text-gray-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                      <p className="text-gray-500 text-sm text-center"><span className="text-indigo-600 font-semibold">Click to upload</span> or drag & drop</p>
                      <p className="text-gray-400 text-xs mt-1">PNG, JPG, WEBP up to 10MB</p>
                    </>
                  )}
                </div>
                <input id="imgInput" type="file" accept="image/*" className="hidden" onChange={handleImage} />
                {preview && (
                  <button type="button" onClick={() => { setPreview(null); setImageFile(null); }} className="mt-2 text-xs text-red-500 hover:underline">Remove image</button>
                )}
              </div>

              {/* Product Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Product Name *</label>
                <input name="productName" value={form.productName} onChange={handleChange} placeholder="e.g. Nike Air Max 90" required className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" />
              </div>

              {/* Price & Stock */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Price (Rs.) *</label>
                  <input name="price" type="number" min="0" value={form.price} onChange={handleChange} placeholder="e.g. 2500" required className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Stock Quantity *</label>
                  <input name="productStock" type="number" min="0" value={form.productStock} onChange={handleChange} placeholder="e.g. 50" required className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" />
                </div>
              </div>

              {/* Category & Rating */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category *</label>
                  <select name="category" value={form.category} onChange={handleChange} required className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-white">
                    <option value="">Select category</option>
                    {categories.map((c) => (<option key={c} value={c}>{c}</option>))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Rating (1–5) *</label>
                  <input name="rating" type="number" min="1" max="5" step="0.1" value={form.rating} onChange={handleChange} placeholder="e.g. 4.5" required className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition" />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description *</label>
                <textarea name="description" value={form.description} onChange={handleChange} placeholder="Describe the product..." required rows={4} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none" />
              </div>

              {/* Submit */}
              <button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 text-base">
                {loading ? (
                  <><svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Adding Product...</>
                ) : (
                  <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>Add Product</>
                )}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
