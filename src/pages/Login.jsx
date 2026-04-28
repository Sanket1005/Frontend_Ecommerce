import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      const response = await API.post("/users/login", form);
      console.log("response", response);
      localStorage.setItem("token", response.data.token);

      navigate("/dashboard");
      
    } catch (error) {
        console.error("eerro",error.response)
        alert(error.response?.data?.message);
    
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} />

        <button>Login</button>
        <h2 className="text-[18px]"> Don't have an account? 
            <Link to="/signup">
            <span className=" text-red-600 m-1.5">

              Create one 
            </span>
            </Link>
        </h2>
      </form>
    </div>
  );
}

