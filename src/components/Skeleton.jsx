export default function Skeleton({ type = "match" }) {
  // 🔴 MATCH CARD SKELETON
  if (type === "match") {
    return (
      <div className="scroll-card">
        <div className="skeleton-box" style={{ height: "14px", marginBottom: "8px" }} />
        <div className="skeleton-box" style={{ height: "10px", width: "60%" }} />
      </div>
    );
  }

  // 🏆 LEAGUE ITEM SKELETON
  if (type === "league") {
    return (
      <div className="league-item">
        <div className="skeleton-box" style={{ height: "14px", width: "70%" }} />
      </div>
    );
  }

  return null;
}