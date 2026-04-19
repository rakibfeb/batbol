import { useEffect, useState } from "react";
import API from "../services/api";

export default function TableView({ tournamentId }) {
  const [table, setTable] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTable();
  }, [tournamentId]);

  const fetchTable = async () => {
    try {
      setLoading(true);
      // 🟢 Get standings
      const standingsRes = await API.get(
        `/standings/${tournamentId}`
      );

      // 🟢 Get all teams
      const teamsRes = await API.get(`/teams`);

      const teams = teamsRes.data;

      // 🔥 JOIN DATA
      const merged = standingsRes.data.map((row) => {
        const team = teams.find(
          (t) => t._id === row.teamId
        );

        return {
          teamName: team?.name || "Unknown",
          played: row.played,
          won: row.win,
          lost: row.loss,
          points: row.points,
          nrr: row.nrr,
        };
      });

      setTable(merged);
      setLoading(false);

    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className="points-table">
      <div className="table-header">
        <span>#</span>
        <span>Team</span>
        <span>P</span>
        <span>W</span>
        <span>L</span>
        <span>Pts</span>
        <span>NRR</span>
      </div>

      {loading ? (
        <p className="loading">Loading...</p>
      ) : table.length > 0 ? (
        table.map((team, index) => (
          <div key={index} className="table-row">
            <span>{index + 1}</span>
            <span className="team-name">{team.teamName}</span>
            <span>{team.played}</span>
            <span>{team.won}</span>
            <span>{team.lost}</span>
            <span className="points">{team.points}</span>
            <span className={`nrr ${team.nrr >= 0 ? "positive" : "negative"}`}>
              {team.nrr > 0 ? `+${team.nrr}` : team.nrr}
            </span>
          </div>
        ))
      ) : (
        <p className="empty">No standings available</p>
      )}
    </div>
  );
}