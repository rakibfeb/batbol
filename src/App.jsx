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




export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* 🏠 Home */}
        <Route path="/" element={<Home />} />

        {/* 🏆 Leagues List */}
        <Route path="/leagues" element={<Leagues />} />

        {/* 📄 League Details */}
        <Route path="/league/:id" element={<LeagueDetails />} />

        {/* 📊 Standings */}
        <Route path="/standings/:id" element={<Standings />} />

        {/* 👥 Team Players */}
        <Route path="/team/:id/players" element={<TeamPlayers />} />        {/* Coming Soon page */}
        
        <Route path="/coming-soon" element={<ComingSoon />} />

        <Route path="/match/:id/score" element={<MatchScoring />} />


      </Routes>

      {/* 📱 Bottom Navigation (always visible) */}
      <BottomNav />

    </BrowserRouter>
  );
}