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
  const dateObj = new Date(matches[0]?.matchDate?.$date || matches[0]?.matchDate);
  const formattedDateTime = dateObj.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
  return (
    <div className="container">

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
                    <div className="matches-container">
                      <div className="team-logo-big">

                        <img className="team-logo-big" src={`/public/teamA.png`} alt={m.teamA.name} />
                      </div>
                    <div key={m._id} className="scroll-card upcoming-card matches-card">
                      <p>
                        {m.teamA.name} vs {m.teamB.name}
                      </p>

                      <small><span className="match-date">{formattedDateTime}</span>
                      </small>
                      {m.resultText ? (
                       <small> <p className="result">{m.resultText}</p></small>
                      ) : (
                       <small> <p className="result">upcoming</p></small>
                      )}
                    </div>
                    <div className="team-logo-big">
                      <img className="team-logo-big" src={`/public/teamB.png`} alt={m.teamB.name} />
                    </div>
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
              <TableView tournamentId={id} />
            ),
          },
        ]}
      />
    </div>
  );
}