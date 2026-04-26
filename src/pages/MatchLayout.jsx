import { NavLink, Outlet, useParams } from "react-router-dom";
// import "./matchLayout.css";

export default function MatchLayout() {
  const { id } = useParams();

  const tabs = [
    { name: "Overview", path: "" },
    { name: "Live", path: "live" },
    { name: "Scorecard", path: "scorecard" },
    { name: "Squad", path: "squad" },
  ];

  return (
    <div className="match-layout">

      {/* 🔥 TABS */}
      <div className="tabs">
        {tabs.map((tab, i) => (
          <NavLink
            key={i}
            to={`/match/${id}/${tab.path}`}
            end={tab.path === ""}
            className={({ isActive }) =>
              isActive ? "tab active" : "tab"
            }
          >
            {tab.name}
          </NavLink>
        ))}
      </div>

      {/* 🔽 PAGE CONTENT */}
      <div className="tab-content">
        <Outlet />
      </div>

    </div>
  );
}