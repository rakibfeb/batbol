export default function Innings({ title, data }) {
  return (
    <div className="innings">

      <h2>{title}</h2>

      {/* 🏏 BATTING */}
      <table className="table">
        <thead>
          <tr>
            <th>Batter</th>
            <th>R</th>
            <th>B</th>
            <th>4s</th>
            <th>6s</th>
            <th>SR</th>
          </tr>
        </thead>

        <tbody>
          {data.batting.map((p, i) => (
            <tr key={i}>
              <td>{p.name}</td>
              <td>{p.runs}</td>
              <td>{p.balls}</td>
              <td>{p.fours}</td>
              <td>{p.sixes}</td>
              <td>{p.strikeRate}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 🎯 BOWLING */}
      <table className="table">
        <thead>
          <tr>
            <th>Bowler</th>
            <th>O</th>
            <th>R</th>
            <th>W</th>
            <th>Eco</th>
          </tr>
        </thead>

        <tbody>
          {data.bowling.map((p, i) => (
            <tr key={i}>
              <td>{p.name}</td>
              <td>{p.overs}</td>
              <td>{p.runs}</td>
              <td>{p.wickets}</td>
              <td>{p.economy}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}