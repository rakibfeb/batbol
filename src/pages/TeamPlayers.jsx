import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import PlayerCard from "../components/PlayerCard";

export default function TeamPlayers() {
  const { id } = useParams();

  const [players, setPlayers] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        setLoading(true);

        const res = await API.get(`/players/team/${id}`);

        setPlayers(res.data.data || []);
        setCount(res.data.count || 0);

      } catch (err) {
        console.error("Error fetching players:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPlayers();
  }, [id]);

  // 🔥 Safe top scorer logic
  const topScorer =
    players.length > 0
      ? players.reduce((max, p) =>
          p?.stats?.batting?.runs > max?.stats?.batting?.runs ? p : max
        )
      : null;

  return (
    <div className="tp-container">
      <h2 className="tp-title">Players ({count})</h2>

      {loading ? (
        <p className="tp-empty">Loading...</p>
      ) : players.length === 0 ? (
        <p className="tp-empty">No players found</p>
      ) : (
        players.map((p) => (
          <PlayerCard
            key={p._id}
            player={p}
            isTop={topScorer?._id === p._id}
          />
        ))
      )}
    </div>
  );
}