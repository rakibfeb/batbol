import { useNavigate } from "react-router-dom";

export default function MatchCard({ match }) {
  const navigate = useNavigate();

  const isCompleted = match.status === "completed";
  const isLive = match.status === "live";
  const isUpcoming = match.status === "upcoming";

  const dateObj = new Date(match.matchDate?.$date || match.matchDate);

  const formattedDateTime = dateObj.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });

  const isTeamAWinner =
    isCompleted && match.winner === match.teamA?._id;

  const isTeamBWinner =
    isCompleted && match.winner === match.teamB?._id;

  const formatOvers = (balls) => {
    if (!balls && balls !== 0) return "";
    const overs = Math.floor(balls / 6);
    const remainingBalls = balls % 6;
    return `${overs}.${remainingBalls}`;
  };

  // ✅ Navigation handler
  const handleClick = () => {
    if (isLive) {
      navigate(`/match/${match._id}/live`);
    } else {
      navigate(`/match/${match._id}`);
    }
  };

  return (
    <div className="match-card" onClick={handleClick}>
      
      {/* Header */}
      <div className="match-header">
        <span className="match-date">{formattedDateTime}</span>
        {isLive && <span className="live-badge">LIVE</span>}
      </div>

      {/* Team A */}
      <div className={`team-row ${isTeamAWinner ? "winner" : ""}`}>
        <div className="team-left">
          <img
            src={match.teamA?.logo || "/teamA.png"}
            alt="logo"
            className="team-logo"
          />
          <span className="team-name">
            {match.teamA?.name || "Team A"}
          </span>
        </div>

        <div className="team-score">
          {isUpcoming ? (
            <span className="vs-text">vs</span>
          ) : (
            <>
              {match.score?.teamA?.runs ?? "-"}-
              {match.score?.teamA?.wickets ?? "-"}
              <span className="overs">
                ({formatOvers(match.score?.teamA?.balls)})
              </span>
            </>
          )}
        </div>
      </div>

      {/* Team B */}
      <div className={`team-row ${isTeamBWinner ? "winner" : ""}`}>
        <div className="team-left">
          <img
            src={match.teamB?.logo || "/teamB.png"}
            alt="logo"
            className="team-logo"
          />
          <span className="team-name">
            {match.teamB?.name || "Team B"}
          </span>
        </div>

        <div className="team-score">
          {isUpcoming ? null : (
            <>
              {match.score?.teamB?.runs ?? "-"}-
              {match.score?.teamB?.wickets ?? "-"}
              <span className="overs">
                ({formatOvers(match.score?.teamB?.balls)})
              </span>
            </>
          )}
        </div>
      </div>

      {/* Result */}
      <p className="result">
        {isCompleted && match.resultText}
        {isLive && "Match in progress"}
        {isUpcoming && "Match yet to start"}
      </p>

    </div>
  );
}