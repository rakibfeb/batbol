export default function MatchCard({ match }) {
  const isTeamAWinner = match.resultText.includes(match.teamA.name);
  const isTeamBWinner = match.resultText.includes(match.teamB.name);
  const formattedDateTime = new Date(match.matchDate).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
  const formatOvers = (balls) => {
    if (!balls && balls !== 0) return "";

    const overs = Math.floor(balls / 6);
    const remainingBalls = balls % 6;

    return `${overs}.${remainingBalls}`;
  };
  return (
    <div className="match-card">
      {/* Header */}
      <div className="match-header">
        <span className="match-date">
          {formattedDateTime}
        </span>
        {/* <span className="match-type">T16</span> */}
      </div>

      {/* Team A */}
      <div className={`team-row ${isTeamAWinner ? "winner" : ""}`}>
        <div className="team-left">
          <img src={match.teamA.logo} alt="logo" className="team-logo" />
          <span className="team-name">{match.teamA.name}</span>
        </div>
        <div className="team-score">
          {match.score?.teamA?.runs ?? "-"}-
          {match.score?.teamA?.wickets ?? "-"}
          <span className="overs">
            {" "}
            ({formatOvers(match.score?.teamA?.balls)})
          </span>
        </div>
      </div>

      {/* Team B */}
      <div className={`team-row ${isTeamBWinner ? "winner" : ""}`}>
        <div className="team-left">
          <img src={match.teamB.logo} alt="logo" className="team-logo" />
          <span className="team-name">{match.teamB.name}</span>
        </div>
        <div className="team-score">
          {match.score?.teamB?.runs ?? "-"}-
          {match.score?.teamB?.wickets ?? "-"}
          <span className="overs">
            {" "}
            ({formatOvers(match.score?.teamB?.balls)})
          </span>
        </div>
      </div>

      {/* Result */}
      <p className="result">{match.resultText}</p>
    </div>
  );
}