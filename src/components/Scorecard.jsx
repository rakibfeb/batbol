export default function Scorecard({ batsmen }) {
  return (
    <div className="scorecard">
      <h3>Scorecard</h3>
      <div className="scorecard-header">
        <span>Player</span>
        <span>Runs</span>
        <span>Balls</span>
        <span>SR</span>
        <span>4s</span>
        <span>6s</span>
      </div>
      {batsmen.map((player, index) => (
        <div key={index} className="scorecard-row">
          <span>{player.name}</span>
          <span>{player.runs}</span>
          <span>{player.balls}</span>
          <span>{player.balls > 0 ? ((player.runs / player.balls) * 100).toFixed(1) : 0}</span>
          <span>{player.fours}</span>
          <span>{player.sixes}</span>
        </div>
      ))}
    </div>
  );
}