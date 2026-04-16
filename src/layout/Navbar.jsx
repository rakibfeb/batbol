import { FaBars, FaSearch, FaBell } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="navbar-new">
      
      {/* LEFT */}
      <div 
        className="nav-left"
        onClick={() => navigate("/coming-soon")}
      >
        <FaBars />
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <h2>KirKit</h2>
        <p>Home of Local Cricket</p>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        
        {/* 🔍 Search */}
        <FaSearch 
          onClick={() => navigate("/coming-soon")}
          style={{ cursor: "pointer" }}
        />

        {/* 🔔 Notification */}
        <div 
          className="notif"
          onClick={() => navigate("/coming-soon")}
          style={{ cursor: "pointer" }}
        >
          <FaBell />
          <span className="badge">3</span>
        </div>

      </div>
    </div>
  );
}