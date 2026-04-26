import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Leagues from "./pages/Leagues"; // ✅ IMPORTANT
import LeagueDetails from "./pages/LeagueDetails";
import Standings from "./pages/Standings";
import TeamPlayers from "./pages/TeamPlayers";
import Navbar from "./layout/Navbar";
import BottomNav from "./layout/BottomNav";
import "./styles.css";
import ComingSoon from "./pages/ComingSoon";
import MatchScoring from "./pages/MatchScoring";
import MatchLayout from "./pages/MatchLayout";
import Overview from "./pages/Overview";
import Live from "./pages/Live";
import Scorecard from "./pages/Scorecard";
import Squad from "./pages/Squad";



export default function App() {
  return (
    <BrowserRouter>
  <Navbar />

  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/leagues" element={<Leagues />} />
    <Route path="/league/:id" element={<LeagueDetails />} />
    <Route path="/standings/:id" element={<Standings />} />
    <Route path="/team/:id/players" element={<TeamPlayers />} />
    <Route path="/coming-soon" element={<ComingSoon />} />

    {/* 🔥 MATCH SYSTEM */}
    <Route path="/match/:id" element={<MatchLayout />}>
      <Route index element={<Overview />} />
      <Route path="live" element={<Live />} />
      <Route path="scorecard" element={<Scorecard />} />
      <Route path="squad" element={<Squad />} />
    </Route>

    {/* 🎯 ADMIN / SCORING */}
    <Route path="/match/:id/score" element={<MatchScoring />} />
  </Routes>

  <BottomNav />
</BrowserRouter>
  );
}