import { useEffect, useState } from "react";
import API from "../services/api";
// import Navbar from "../layout/Navbar";
import { useNavigate } from "react-router-dom";
import Skeleton from "../components/Skeleton";
import MatchCard from "../components/MatchCard";

export default function Home() {
  const [matches, setMatches] = useState([]);
  const [leagues, setLeagues] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);



  const fetchData = async () => {
    try {
      const [m, l] = await Promise.all([
        API.get("/matches"),
        API.get("/tournaments"),
      ]);

      setMatches(m.data);
      setLeagues(l.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 Recent = LIVE first + COMPLETED
  const recentMatches = [
    ...matches.filter((m) => m.status === "live"),
    ...matches.filter((m) => m.status === "completed"),
  ];

  // 🔥 Upcoming matches
  const upcomingMatches = matches.filter(
    (m) => m.status === "upcoming"
  );
  const dateObj = new Date(upcomingMatches[0]?.matchDate?.$date || upcomingMatches[0]?.matchDate);
  const formattedDateTime = dateObj.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
  return (
    <div className="container">
      {/* <Navbar /> */}

      {/* 🔥 RECENT MATCHES */}
      <h3>Recent Matches</h3>
      <div className="scroll-row">
        {loading
          ? Array(3).fill(0).map((_, i) => (
            <Skeleton key={i} type="match" />
          ))
          : recentMatches.length === 0 ? (
            <p className="empty">No recent matches</p>
          ) : (
            recentMatches.map((m) => (
              <div key={m._id} className="scroll-card">
                <MatchCard match={m} />
              </div>
            ))
          )}
      </div>

      {/* 🔥 UPCOMING MATCHES */}
      <h3>Upcoming Matches</h3>
      <div className="scroll-row">
        {loading
          ? Array(3).fill(0).map((_, i) => (
            <Skeleton key={i} type="match" />
          ))
          : upcomingMatches.length === 0 ? (
            <p className="empty">No upcoming matches</p>
          ) : (
            upcomingMatches.map((m) => (
              <div key={m._id} className="scroll-card upcoming-card">
                <p>
                  {m.teamA.name} vs {m.teamB.name}
                </p>

                <small><span className="match-date">{formattedDateTime}</span>
                </small>
              </div>
            ))
          )}
      </div>

      {/* 🏆 TOURNAMENTS */}
      <h3>Tournaments</h3>

      {loading
        ? Array(4).fill(0).map((_, i) => (
          <Skeleton key={i} type="league" />
        ))
        : leagues.map((l) => (
          <div
            key={l._id}
            className="league-item"
            onClick={() => navigate(`/league/${l._id}`)}
          >
            {l.name}
            <span>➜</span>
          </div>
        ))}
    </div>
  );
}