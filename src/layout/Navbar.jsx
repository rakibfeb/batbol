import { FaBars, FaSearch, FaBell } from "react-icons/fa";

export default function Navbar() {
  return (
    <div className="navbar-new">
      {/* LEFT */}
      <div className="nav-left">
        <FaBars />
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <h2>KirKit</h2>
        <p>Home of Local Cricket</p>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <FaSearch />
        <div className="notif">
          <FaBell />
          <span className="badge">3</span>
        </div>
      </div>
    </div>
  );
}