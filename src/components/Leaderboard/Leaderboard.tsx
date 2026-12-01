import { useLeaderboard } from "../../context/LeaderboardContext";
import "./Leaderboard.css";

export default function Leaderboard() {
  const { entries } = useLeaderboard();

  if (entries.length === 0) return null;

  return (
    <ol className="leaderboard">
      {entries.map(({ id, name, score, wordCount }, i) => (
        <li key={id} className="leaderboardRow">
          <span className="leaderboardPosition">{i + 1}</span>
          <span className="leaderboardName">{name}</span>
          <span className="leaderboardScore">
            {score} pts · {wordCount}p
          </span>
        </li>
      ))}
    </ol>
  );
}
