import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

export default function LeagueDetails() {
  const { id } = useParams();
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    API.get(`/matches/tournament/${id}`).then((res) =>
      setMatches(res.data)
    );
  }, []);

  return (
    <div className="container">
      <h2>League Matches</h2>

      {matches.map((m) => (
        <div key={m._id} className="match-card">
          {m.teamA.name} vs {m.teamB.name}
        </div>
      ))}
    </div>
  );
}