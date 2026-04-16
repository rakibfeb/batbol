import { useNavigate } from "react-router-dom";

export default function ComingSoon() {
  const navigate = useNavigate();

  return (
    <div className="container coming-soon">
      <div className="coming-card">
        <h2>🚀 Coming Soon</h2>
        <p>This feature is under development.</p>

        <button onClick={() => navigate("/")}>
          Go Back Home
        </button>
      </div>
    </div>
  );
}