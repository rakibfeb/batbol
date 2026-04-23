export default function PlayerCard({ player, isTop }) {
  return (
    <div className="tp-card">

      {/* 🔥 Top Row */}
      <div className="tp-row">
        <h3 className="tp-name">
          {player.name}
          {isTop && <span className="tp-badge">TOP</span>}
        </h3>
        <span className="tp-role">{player.role}</span>
      </div>

      {/* 📍 City */}
      <p className="tp-city">{player.city}</p>

      {/* 📊 Stats */}
      <div className="tp-stats">

        {player.role === "batsman" && (
          <>
            <div>
              <span>Runs</span>
              <strong>{player.stats.batting.runs}</strong>
            </div>
            <div>
              <span>Balls</span>
              <strong>{player.stats.batting.balls}</strong>
            </div>
            <div>
              <span>4s</span>
              <strong>{player.stats.batting.fours}</strong>
            </div>
          </>
        )}

        {player.role === "bowler" && (
          <>
            <div>
              <span>Wkts</span>
              <strong>{player.stats.bowling.wickets}</strong>
            </div>
            <div>
              <span>Runs</span>
              <strong>{player.stats.bowling.runs}</strong>
            </div>
            <div>
              <span>Balls</span>
              <strong>{player.stats.bowling.balls}</strong>
            </div>
          </>
        )}

        {/* Common */}
        <div>
          <span>Catches</span>
          <strong>{player.stats.fielding.catches}</strong>
        </div>

      </div>
    </div>
  );
}