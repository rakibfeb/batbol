import { useEffect, useState } from "react";
import API from "../services/api";
// import Navbar from "../layout/Navbar";
import { useNavigate } from "react-router-dom";
import Skeleton from "../components/Skeleton";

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

  const liveMatches = matches.filter(m => m.status === "live");
  const completedMatches = matches.filter(m => m.status === "completed");

  return (
    <div className="container">
      {/* <Navbar /> */}

      {/* 🔴 LIVE */}
      <h3>Live Matches</h3>
      <div className="scroll-row">
        {loading
          ? Array(3).fill(0).map((_, i) => <Skeleton key={i} type="match" />)
          : liveMatches.map(m => (
              <div key={m._id} className="scroll-card">
                <p>{m.teamA.name} vs {m.teamB.name}</p>
                <span className="live">LIVE</span>
              </div>
            ))}
      </div>

      {/* ✅ COMPLETED */}
      <h3>Completed Matches</h3>
      <div className="scroll-row">
        {loading
          ? Array(3).fill(0).map((_, i) => <Skeleton key={i} type="match" />)
          : completedMatches.map(m => (
              <div key={m._id} className="scroll-card">
                <p>{m.teamA.name} vs {m.teamB.name}</p>
                <small>{m.resultText}</small>
              </div>
            ))}
      </div>

      {/* 🏆 TOURNAMENTS */}
      <h3>Tournaments</h3>

      {loading
        ? Array(4).fill(0).map((_, i) => <Skeleton key={i} type="league" />)
        : leagues.map(l => (
            <div
              key={l._id}
              className="league-item"
              onClick={() => navigate(`/league/${l._id}`)}
            >
              {l.name}
            </div>
          ))}
    </div>
  );
}