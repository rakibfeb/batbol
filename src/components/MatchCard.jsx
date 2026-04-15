export default function MatchCard({ match }) {
  return (
    <div className="match-card">
      <div className="team">
        {match.teamA.name} - {match.score.teamA.runs}/
        {match.score.teamA.wickets}
      </div>

      <div className="team">
        {match.teamB.name} - {match.score.teamB.runs}/
        {match.score.teamB.wickets}
      </div>

      <p className="result">{match.resultText}</p>
    </div>
  );
}