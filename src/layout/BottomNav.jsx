import { FaHome, FaTrophy } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function BottomNav() {
  const navigate = useNavigate();

  return (
    <div className="bottom-nav">
      <div className="nav-item" onClick={() => navigate("/")}>
        <FaHome />
        <span>Home</span>
      </div>

      <div className="nav-item">
        <FaTrophy />
        <span>Leagues</span>
      </div>
    </div>
  );
}