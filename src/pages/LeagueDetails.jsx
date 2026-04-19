import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import Tabs from "../components/Tabs";
import TableView from "../components/TableView";

export default function LeagueDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [matches, setMatches] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const m = await API.get(`/matches/tournament/${id}`);
      const t = await API.get(`/teams`);

      const filteredTeams = t.data.filter(
        (team) => team.tournament === id
      );

      setMatches(m.data);
      setTeams(filteredTeams);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching data:", err);
      setLoading(false);
    }
  };

  return (
    <div className="container">

      {/* 🔥 Added wrapper for sticky */}
      <div className="tabs-wrapper">
        <Tabs
          tabs={[
            // 🏏 MATCHES TAB
            {
              label: "Matches",
              content: (
                <div className="content-area">
                  {loading ? (
                    <p>Loading matches...</p>
                  ) : matches.length === 0 ? (
                    <p>No matches</p>
                  ) : (
                    matches.map((m) => {
                      const dateObj = new Date(
                        m.matchDate?.$date || m.matchDate
                      );

                      const formattedDateTime = dateObj.toLocaleString(
                        "en-IN",
                        {
                          day: "numeric",
                          month: "short",
                          hour: "numeric",
                          minute: "2-digit",
                        }
                      );

                      return (
                        <div key={m._id} className="matches-container">
                          <div className="team-logo-big">
                            <img
                              className="team-logo-big"
                              src={"/teamA.png"}
                              alt={m.teamA.name}
                            />
                          </div>

                          <div className="scroll-card upcoming-card matches-card">
                            <p>
                              {m.teamA.name} vs {m.teamB.name}
                            </p>

                            <small>
                              <span className="match-date">
                                {formattedDateTime}
                              </span>
                            </small>

                            {m.resultText ? (
                              <small>
                                <p className="result">{m.resultText}</p>
                              </small>
                            ) : (
                              <small>
                                <p className="result">upcoming</p>
                              </small>
                            )}
                          </div>

                          <div className="team-logo-big">
                            <img
                              className="team-logo-big"
                              src={"/teamB.png"}
                              alt={m.teamB.name}
                            />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              ),
            },

            // 🏆 TEAMS TAB
            {
              label: "Teams",
              content: (
                <div className="content-area">
                  {loading ? (
                    <p>Loading teams...</p>
                  ) : teams.length === 0 ? (
                    <p>No teams</p>
                  ) : (
                    teams.map((t) => (
                      <div
                        key={t._id}
                        className="league-item"
                        onClick={() => navigate(`/team/${t._id}`)}
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                      >
                        <span>{t.name}</span>
                        <span>➜</span>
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
                <div className="content-area">
                  <TableView tournamentId={id} />
                </div>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
}