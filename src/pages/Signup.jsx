import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", number: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/api/users/signup", form);
      navigate("/login");
    } catch (error) {
      setError(error.response?.data?.message || "Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f9fafb", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ fontSize: "40px", marginBottom: "8px" }}>🛒</div>
          <h1 style={{ fontWeight: "700", fontSize: "26px", color: "#111827", margin: 0 }}>ShopNepal</h1>
          <p style={{ color: "#6b7280", fontSize: "14px", marginTop: "6px" }}>Create your account</p>
        </div>

        {/* Card */}
        <div style={{ backgroundColor: "white", borderRadius: "16px", padding: "32px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", border: "1px solid #f3f4f6" }}>

          {error && (
            <div style={{ backgroundColor: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626", padding: "12px 16px", borderRadius: "10px", fontSize: "14px", marginBottom: "20px" }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>Full Name</label>
              <input
                name="name"
                type="text"
                placeholder="John Doe"
                onChange={handleChange}
                required
                style={{ width: "100%", padding: "11px 14px", border: "1px solid #e5e7eb", borderRadius: "10px", fontSize: "14px", color: "#111827", outline: "none", boxSizing: "border-box", backgroundColor: "#fafafa" }}
                onFocus={(e) => e.target.style.borderColor = "#4f46e5"}
                onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              />
            </div>

            {/* Email */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>Email</label>
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                onChange={handleChange}
                required
                style={{ width: "100%", padding: "11px 14px", border: "1px solid #e5e7eb", borderRadius: "10px", fontSize: "14px", color: "#111827", outline: "none", boxSizing: "border-box", backgroundColor: "#fafafa" }}
                onFocus={(e) => e.target.style.borderColor = "#4f46e5"}
                onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              />
            </div>

            {/* Phone */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>Phone Number</label>
              <input
                name="number"
                type="tel"
                placeholder="98XXXXXXXX"
                onChange={handleChange}
                style={{ width: "100%", padding: "11px 14px", border: "1px solid #e5e7eb", borderRadius: "10px", fontSize: "14px", color: "#111827", outline: "none", boxSizing: "border-box", backgroundColor: "#fafafa" }}
                onFocus={(e) => e.target.style.borderColor = "#4f46e5"}
                onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>Password</label>
              <input
                name="password"
                type="password"
                placeholder="••••••••"
                onChange={handleChange}
                required
                style={{ width: "100%", padding: "11px 14px", border: "1px solid #e5e7eb", borderRadius: "10px", fontSize: "14px", color: "#111827", outline: "none", boxSizing: "border-box", backgroundColor: "#fafafa" }}
                onFocus={(e) => e.target.style.borderColor = "#4f46e5"}
                onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{ width: "100%", padding: "12px", backgroundColor: loading ? "#a5b4fc" : "#4f46e5", color: "white", border: "none", borderRadius: "10px", fontWeight: "600", fontSize: "15px", cursor: loading ? "not-allowed" : "pointer" }}
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>

          </form>

          {/* Link */}
          <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px", color: "#6b7280" }}>
            Already have an account?{" "}
            <Link to="/login" style={{ color: "#4f46e5", fontWeight: "600", textDecoration: "none" }}>
              Sign in
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
