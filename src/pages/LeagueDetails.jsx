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
    try {
      // ✅ Fetch matches
      const m = await API.get(`/matches/tournament/${id}`);

      // 🔥 Fetch all teams (not tournament/teams)
      const t = await API.get(`/teams`);

      // ✅ Filter teams by tournament
      const filteredTeams = t.data.filter(
        (team) => team.tournament === id
      );

      setMatches(m.data);
      setTeams(filteredTeams);

    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  return (
    <div className="container">
      <h2>League</h2>

      <Tabs
        tabs={[
          // 🏏 MATCHES TAB
          {
            label: "Matches",
            content: (
              <div>
                {matches.length === 0 ? (
                  <p>No matches</p>
                ) : (
                  matches.map((m) => (
                    <div key={m._id} className="match-card">
                      <div className="team">
                        {m.teamA?.name} vs {m.teamB?.name}
                      </div>

                      {m.resultText && (
                        <p className="result">{m.resultText}</p>
                      )}
                    </div>
                  ))
                )}
              </div>
            ),
          },

          // 🏆 TEAMS TAB
          {
            label: "Teams",
            content: (
              <div>
                {teams.length === 0 ? (
                  <p>No teams</p>
                ) : (
                  teams.map((t) => (
                    <div
                      key={t._id}
                      className="league-item"
                      onClick={() => navigate(`/team/${t._id}`)}
                    >
                      {t.name}
                    </div>
                  ))
                )}
              </div>
            ),
          },

          // 📊 TABLE TAB
          {
            label: "Table",
            content: (
              <div>
                <button
                  className="table-btn"
                  onClick={() => navigate(`/standings/${id}`)}
                >
                  View Points Table
                </button>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}