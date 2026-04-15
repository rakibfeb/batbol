import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

export default function TeamPlayers() {
  const { id } = useParams();
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    API.get(`/players?teamId=${id}`).then(res =>
      setPlayers(res.data)
    );
  }, [id]);

  return (
    <div className="container">
      <h2>Players</h2>

      {players.map(p => (
        <div key={p._id} className="league-item">
          {p.name} ({p.role})
        </div>
      ))}
    </div>
  );
}