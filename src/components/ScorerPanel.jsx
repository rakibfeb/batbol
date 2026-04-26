import { useEffect, useState } from "react";
import API from "../services/api";
import socket from "../socket";
import Scorecard from "./Scorecard";
import PlayerSelectionModal from "./PlayerSelectionModal";

export default function ScorerPanel({ matchId }) {
  const [score, setScore] = useState({
    runs: 0,
    wickets: 0,
    over: 0,
    ball: 0,
    striker: null,
    nonStriker: null,
    bowler: null,
    lastBall: "",
    batsmen: []
  });

  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    socket.emit("join_match", matchId);

    socket.on("score_update", (data) => {
      setScore((prev) => ({
        ...prev,
        ...data
      }));
      if (data.striker) {
        setShowModal(false);
      }
    });

    return () => socket.off("score_update");
  }, [matchId]);

  const sendBall = async (payload) => {
    try {
      setLoading(true);
      await API.post(`/matches/${matchId}/delivery`, payload);
      navigator.vibrate?.(40); // 🔥 mobile feedback
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const undoLast = async () => {
    try {
      await API.post(`/matches/${matchId}/undo`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="scorer-container">

      {!score.striker && (
        <div className="select-players-prompt">
          <p>Match not started. Select players to begin.</p>
          <button onClick={() => setShowModal(true)}>Select Players</button>
        </div>
      )}

      {/* 🔝 Scoreboard */}
      <div className="scoreboard">
        <h1>{score.runs} / {score.wickets}</h1>
        <p>{score.over}.{score.ball} overs</p>
      </div>

      {/* 🧑 Players */}
      <div className="players-info">
        <div>
          <strong>Striker:</strong> {score.striker?.name || "—"}
        </div>
        <div>
          <strong>Non-Striker:</strong> {score.nonStriker?.name || "—"}
        </div>
        <div>
          <strong>Bowler:</strong> {score.bowler?.name || "—"}
        </div>
      </div>

      {/* 🎯 Last Ball */}
      <div className="last-ball">
        Last Ball: {score.lastBall || "-"}
      </div>

      {/* 🔢 Runs */}
      <div className="runs-grid">
        {[0,1,2,3,4,6].map(r => (
          <button key={r} onClick={() => sendBall({ runs: r })}>
            {r}
          </button>
        ))}
      </div>

      {/* ⚡ Extras + Wicket */}
      <div className="extras-row">
        <button onClick={() => sendBall({ extraType: "wd" })}>WD</button>
        <button onClick={() => sendBall({ extraType: "nb" })}>NB</button>
        <button onClick={() => sendBall({ extraType: "lb", runs: 1 })}>LB</button>
        <button onClick={() => sendBall({ isWicket: true })}>W</button>
      </div>

      {/* 🔁 Controls */}
      <div className="controls">
        <button onClick={undoLast} disabled={loading}>
          ⏪ Undo
        </button>
      </div>

      <Scorecard batsmen={score.batsmen} />

      {showModal && <PlayerSelectionModal matchId={matchId} onClose={() => setShowModal(false)} />}

    </div>
  );
}