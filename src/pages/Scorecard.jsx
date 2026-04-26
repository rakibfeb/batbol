import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import Innings from "../components/Innings";
// import "./scorecard.css";

export default function Scorecard() {
    const { id } = useParams();
    const [data, setData] = useState(null);

    const fetchScorecard = async () => {
        try {
            const res = await API.get(`/matches/${id}/scorecard`);
            setData(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchScorecard();
    }, [id]);

    if (!data) return <p>Loading...</p>;

    return (
        <div className="scorecard-page">

            <Innings
                title={`${data?.teamA?.name || "Team A"} Innings`}
                data={data.teamA}
            />

            <Innings
                title={`${data?.teamB?.name || "Team B"} Innings`}
                data={data.teamB}
            />

        </div>
    );
}