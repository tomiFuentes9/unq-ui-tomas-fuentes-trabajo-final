import { useEffect, useState } from "react";
import TimerIcon from "../../assets/icons/TimerIcon";
import "./Timer.css";

interface TimerProps {
  duration: number;
  running: boolean;
  checking: boolean;
  onFinish: () => void;
}

const formatTime = (seconds: number) => String(seconds).padStart(2, "0");

export default function Timer({
  duration,
  running,
  checking,
  onFinish,
}: TimerProps) {
  const [remaining, setRemaining] = useState(duration);
  const paused = !running || checking;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setRemaining((prev) => Math.max(prev - 1, 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused]);

  useEffect(() => {
    if (running && remaining === 0) onFinish();
  }, [running, remaining, onFinish]);

  return (
    <div className="container">
      <span className="timer">
        <TimerIcon /> {formatTime(remaining)}
      </span>
    </div>
  );
}
