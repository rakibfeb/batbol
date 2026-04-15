import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../layout/Navbar";
import MatchCard from "../components/MatchCard";
import LeagueCard from "../components/LeagueCard";
import Skeleton from "../components/Skeleton";

export default function Home() {
  const [matches, setMatches] = useState([]);
  const [leagues, setLeagues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const m = await API.get("/matches");
      const l = await API.get("/tournaments");

      setMatches(m.data);
      setLeagues(l.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <Navbar />

      <h3>Completed Matches</h3>

      {loading ? (
        <>
          <Skeleton />
          <Skeleton />
        </>
      ) : (
        matches
          .filter((m) => m.status === "completed")
          .map((m) => <MatchCard key={m._id} match={m} />)
      )}

      <h3>Leagues</h3>

      {leagues.map((l) => (
        <LeagueCard key={l._id} league={l} />
      ))}
    </div>
  );
}