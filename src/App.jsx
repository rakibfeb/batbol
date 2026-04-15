import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import LeagueDetails from "./pages/LeagueDetails";
import Standings from "./pages/Standings";
import BottomNav from "./layout/BottomNav";
import "./styles.css";
import TeamPlayers from "./pages/TeamPlayers";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/league/:id" element={<LeagueDetails />} />
        <Route path="/standings/:id" element={<Standings />} />
        <Route path="/team/:id" element={<TeamPlayers />} />
      </Routes>

      <BottomNav />
    </BrowserRouter>
  );
}