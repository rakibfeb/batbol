import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import Skeleton from "../components/Skeleton";

export default function Leagues() {
  const [leagues, setLeagues] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchLeagues();
  }, []);

  const fetchLeagues = async () => {
    try {
      const res = await API.get("/tournaments");

      console.log("Leagues API:", res.data); // 🔍 debug

      // ✅ SAFE FIX (important)
      const data = Array.isArray(res.data)
        ? res.data
        : res.data?.data || [];

      setLeagues(data);

    } catch (err) {
      console.error(err);
      setLeagues([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h3>Tournaments</h3>

      {loading
        ? Array(4).fill(0).map((_, i) => (
            <Skeleton key={i} type="league" />
          ))
        : leagues.length === 0 ? (
            <p className="empty">No tournaments found</p>
          ) : (
            leagues.map((l) => (
              <div
                key={l._id}
                className="league-item"
                onClick={() => navigate(`/league/${l._id}`)}
              >
                {l.name}
                <span>➜</span>
              </div>
            ))
          )}
    </div>
  );
}