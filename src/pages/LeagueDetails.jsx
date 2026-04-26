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

                      const isCompleted = !!m.resultText;

                      return (
                        <div key={m._id} className="matches-container">

                          {/* LEFT TEAM */}
                          <div className="team-logo-big">
                            <img src={"/teamA.png"} alt={m.teamA.name} />
                          </div>

                          {/* MATCH CARD */}
                          <div
                            className="scroll-card upcoming-card matches-card"
                            style={{ cursor: "pointer" }}
                            onClick={() => {
                              if (!isCompleted) {
                                navigate(`/match/${m._id}/score`);
                              }
                            }}
                          >
                            <p>
                              {m.teamA.name} vs {m.teamB.name}
                            </p>

                            <small>
                              <span className="match-date">
                                {formattedDateTime}
                              </span>
                            </small>

                            {isCompleted ? (
                              <small>
                                <p className="result">{m.resultText}</p>
                              </small>
                            ) : (
                              <small>
                                <p className="result">upcoming</p>
                              </small>
                            )}

                            {/* 🔥 BUTTON */}
                            {!isCompleted && (
                              <button
                                style={{
                                  marginTop: "10px",
                                  padding: "8px 12px",
                                  borderRadius: "8px",
                                  background: "#111",
                                  color: "#fff",
                                  border: "none",
                                  width: "100%",
                                }}
                                onClick={(e) => {
                                  e.stopPropagation(); // ❗ prevents card click double trigger
                                  navigate(`/match/${m._id}/score`);
                                }}
                              >
                                Start Scoring
                              </button>
                            )}
                          </div>

                          {/* RIGHT TEAM */}
                          <div className="team-logo-big">
                            <img src={"/teamB.png"} alt={m.teamB.name} />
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
                        onClick={() => navigate(`/team/${t._id}/players`)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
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