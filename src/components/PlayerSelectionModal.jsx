import { useEffect, useState } from "react";
import API from "../services/api";

export default function PlayerSelectionModal({ matchId, onClose }) {
  const [players, setPlayers] = useState([]);
  const [selected, setSelected] = useState({
    striker: "",
    nonStriker: "",
    bowler: ""
  });
  const [loading, setLoading] = useState(false);

  const fetchPlayers = async () => {
    try {
      // Fetch match details to get teams
      const matchRes = await API.get(`/matches/${matchId}`);
      const match = matchRes.data;
      const team1Id = match.teamA;
      const team2Id = match.teamB;

      // Fetch players for both teams
      const [team1Res, team2Res] = await Promise.all([
        API.get(`/players/team/${team1Id}`),
        API.get(`/players/team/${team2Id}`)
      ]);

      const team1Players = team1Res.data.data || [];
      const team2Players = team2Res.data.data || [];

      // Combine and add team info
      const allPlayers = [
        ...team1Players.map(p => ({ ...p, team: match.teamA.name })),
        ...team2Players.map(p => ({ ...p, team: match.teamB.name }))
      ];

      setPlayers(allPlayers);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, [matchId]);

  const handleSubmit = async () => {
    if (!selected.striker || !selected.nonStriker || !selected.bowler) {
      alert("Please select all players.");
      return;
    }
    setLoading(true);
    try {
      await API.post(`/matches/${matchId}/start`, selected);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Select Players</h3>
        <div>
          <label>Striker:</label>
          <select value={selected.striker} onChange={(e) => setSelected({...selected, striker: e.target.value})}>
            <option value="">Select</option>
            {players.map(p => <option key={p._id} value={p._id}>{p.name} ({p.team})</option>)}
          </select>
        </div>
        <div>
          <label>Non-Striker:</label>
          <select value={selected.nonStriker} onChange={(e) => setSelected({...selected, nonStriker: e.target.value})}>
            <option value="">Select</option>
            {players.map(p => <option key={p._id} value={p._id}>{p.name} ({p.team})</option>)}
          </select>
        </div>
        <div>
          <label>Bowler:</label>
          <select value={selected.bowler} onChange={(e) => setSelected({...selected, bowler: e.target.value})}>
            <option value="">Select</option>
            {players.map(p => <option key={p._id} value={p._id}>{p.name} ({p.team})</option>)}
          </select>
        </div>
        <button onClick={handleSubmit} disabled={loading}>Start Match</button>
      </div>
    </div>
  );
}