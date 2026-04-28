import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/navBar";

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    }
  }, []);

  return (
    <div>
      <NavBar />
    </div>
  );
}