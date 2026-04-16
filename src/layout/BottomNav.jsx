import { FaHome, FaTrophy } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="bottom-nav">
      
      <div 
        className={`nav-item ${location.pathname === "/" ? "active" : ""}`}
        onClick={() => navigate("/")}
      >
        <FaHome />
        <span>Home</span>
      </div>

      <div 
        className={`nav-item ${location.pathname === "/leagues" ? "active" : ""}`}
        onClick={() => navigate("/leagues")}
      >
        <FaTrophy />
        <span>Tournaments</span>
      </div>

    </div>
  );
}