import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
// import "./live.css";

export default function Live() {
  const { id } = useParams();
  const [match, setMatch] = useState(null);

  const TOTAL_OVERS = 20; // 🔥 change if needed

  const fetchMatch = async () => {
    try {
      const res = await API.get(`/matches/${id}/live`);
      setMatch(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMatch();
    const interval = setInterval(fetchMatch, 3000);
    return () => clearInterval(interval);
  }, [id]);

  if (!match || !match.score) {
    return <p style={{ color: "white" }}>Loading...</p>;
  }

  const isSecondInnings = match.currentInnings === 2;

  const teamA = match.score.teamA;
  const teamB = match.score.teamB;

  const batting = isSecondInnings ? teamB : teamA;
  const bowling = isSecondInnings ? teamA : teamB;

  const overs = `${Math.floor(batting.balls / 6)}.${batting.balls % 6}`;
  const oversNum = batting.balls / 6;

  const crr = oversNum > 0
    ? (batting.runs / oversNum).toFixed(2)
    : "0.00";

  // 🔴 RRR CALCULATION
  let rrr = null;
  let matchText = "";

  if (isSecondInnings) {
    const target = teamA.runs + 1;
    const runsNeeded = target - teamB.runs;

    const ballsRemaining = TOTAL_OVERS * 6 - teamB.balls;
    const oversRemaining = ballsRemaining / 6;

    rrr =
      oversRemaining > 0
        ? (runsNeeded / oversRemaining).toFixed(2)
        : "0.00";

    matchText = `${runsNeeded} runs needed in ${ballsRemaining} balls`;
  }

  return (
    <div className="live-page">

      {/* 🏏 TEAMS SCORE */}
      <div className="card">
        <div className="team-score">
          <span>{match.teams?.teamA?.name}</span>
          <strong>
            {teamA.runs}/{teamA.wickets}
          </strong>
        </div>

        <div className="team-score">
          <span>{match.teams?.teamB?.name}</span>
          <strong>
            {teamB.runs}/{teamB.wickets}
          </strong>
        </div>
      </div>

      {/* 🔴 MAIN SCORE */}
      <div className="live-header">
        <h1>
          {batting.runs}/{batting.wickets}
        </h1>
        <p>{overs} Overs</p>
        <span className="live-dot">● LIVE</span>
      </div>

      {/* ⚡ CRR + RRR */}
      <div className="card summary">
        <div>
          <p className="label">CRR</p>
          <h3>{crr}</h3>
        </div>

        {isSecondInnings && (
          <div>
            <p className="label">RRR</p>
            <h3>{rrr}</h3>
          </div>
        )}
      </div>

      {/* 🎯 MATCH SITUATION */}
      {isSecondInnings && (
        <div className="match-text">
          {matchText}
        </div>
      )}

      {/* ⚡ LAST BALLS */}
      <div className="card balls-row">
        {match.lastBalls?.map((b, i) => (
          <span
            key={i}
            className={`ball ${
              b === "6" ? "six" :
              b === "4" ? "four" :
              b === "W" ? "wicket" : ""
            }`}
          >
            {b}
          </span>
        ))}
      </div>

      {/* 🏏 BATTERS */}
      <div className="card">
        <h3>Batters</h3>

        <div className="player">
          <p>{match.striker?.name} ●</p>
        </div>

        <div className="player">
          <p>{match.nonStriker?.name}</p>
        </div>
      </div>

      {/* 🎯 BOWLER */}
      <div className="card">
        <h3>Bowler</h3>
        <p>{match.bowler?.name}</p>
      </div>

      {/* 💬 COMMENTARY */}
      <div className="commentary">
        {match.lastDelivery ? (
          <>
            <p>{match.lastDelivery.over}</p>
            <span>{match.lastDelivery.commentary}</span>
          </>
        ) : (
          <span>No commentary yet</span>
        )}
      </div>

    </div>
  );
}