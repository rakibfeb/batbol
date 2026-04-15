import { useNavigate } from "react-router-dom";

export default function LeagueCard({ league }) {
  const navigate = useNavigate();

  return (
    <div
      className="league-item"
      onClick={() => navigate(`/league/${league._id}`)}
    >
      {league.name}
    </div>
  );
}