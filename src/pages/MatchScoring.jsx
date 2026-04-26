import { useParams, useNavigate } from "react-router-dom";
import ScorerPanel from "../components/ScorerPanel";

export default function MatchScoring() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div>

      {/* 🔙 Back */}
      <div style={{ padding: "10px" }}>
        <button onClick={() => navigate(-1)}>⬅ Back</button>
      </div>

      <h2 style={{ textAlign: "center" }}>Live Scoring</h2>

      <ScorerPanel matchId={id} />
    </div>
  );
}