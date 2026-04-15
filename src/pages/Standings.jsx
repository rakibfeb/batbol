import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";

export default function Standings() {
  const { id } = useParams();
  const [table, setTable] = useState([]);

  useEffect(() => {
    API.get(`/standings/${id}`).then(res =>
      setTable(res.data)
    );
  }, [id]);

  return (
    <div className="container">
      <h2>Points Table</h2>

      {table.map((t, i) => (
        <div key={i} className="league-item">
          {t.teamName} - {t.points} pts
        </div>
      ))}
    </div>
  );
}