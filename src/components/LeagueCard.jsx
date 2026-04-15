import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import Tabs from "../components/Tabs";

export default function LeagueDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [matches, setMatches] = useState([]);
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    const m = await API.get(`/matches/tournament/${id}`);
    const t = await API.get(`/tournaments/teams/${id}`);

    setMatches(m.data);
    setTeams(t.data);
  };

  return (
    <div className="container">
      <h2>League</h2>

      <Tabs
        tabs={[
          {
            label: "Matches",
            content: matches.map(m => (
              <div key={m._id} className="match-card">
                {m.teamA.name} vs {m.teamB.name}
              </div>
            )),
          },
          {
            label: "Teams",
            content: teams.map(t => (
              <div
                key={t._id}
                className="league-item"
                onClick={() => navigate(`/team/${t._id}`)}
              >
                {t.name}
              </div>
            )),
          },
          {
            label: "Table",
            content: (
              <button
                className="table-btn"
                onClick={() => navigate(`/standings/${id}`)}
              >
                View Table
              </button>
            ),
          },
        ]}
      />
    </div>
  );
}