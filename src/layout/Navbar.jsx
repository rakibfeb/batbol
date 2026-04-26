import { FaBars, FaSearch, FaBell, FaArrowLeft } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === "/";

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <div className="navbar-new">

      {/* 🔥 LEFT */}
      <div className="nav-left">
        {isHome ? (
          <FaBars
            onClick={() => navigate("/coming-soon")}
            style={{ cursor: "pointer" }}
          />
        ) : (
          <FaArrowLeft
            onClick={handleBack}
            style={{ cursor: "pointer" }}
          />
        )}
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <h2>KirKit</h2>
        <p>Home of Local Cricket</p>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <ThemeToggle />
        <FaSearch
          onClick={() => navigate("/coming-soon")}
          style={{ cursor: "pointer" }}
        />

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