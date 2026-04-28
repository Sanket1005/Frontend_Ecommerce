import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";

export default function Signup() {

    const navigation = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",   
    number:""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

try {
  await API.post("/users/signup", form);

    navigation("/")
} catch (error) {
    console.error("eerro",error.response)
    alert(error.response?.data?.message);

}

  };


  return (
    <div className="container">
      <h2>Signup</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="number" placeholder="Phone" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} />

        <button>Signup</button>
        <h2> Already have an Account
            <Link to="/">
            <span className=" text-red-600 m-1.5">
            Login
            </span>
            </Link>

        </h2>
      </form>
    </div>
  );
}