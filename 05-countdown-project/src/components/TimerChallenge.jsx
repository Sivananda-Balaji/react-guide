import { useRef, useState } from "react";
import ResultModal from "./ResultModal";

const TimerChallenge = ({ title, targetTime }) => {
  const timerRef = useRef();
  const dialogRef = useRef();
  const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);
  const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;

  const handleStart = () => {
    timerRef.current = setInterval(() => {
      setTimeRemaining((prevTime) => prevTime - 10);
    }, 10);
  };
  const handleStop = () => {
    clearInterval(timerRef.current);
    dialogRef.current.dialogOpen();
  };
  if (timeRemaining <= 0) {
    handleStop();
  }
  const handleReset = () => {
    setTimeRemaining(targetTime * 1000);
  };
  return (
    <>
      <ResultModal
        targetTime={targetTime}
        dialogRef={dialogRef}
        timeRemaining={timeRemaining}
        onReset={handleReset}
      />
      <section className="challenge">
        <h2>{title}</h2>
        <p className="challenge-time">
          {targetTime} second{targetTime > 1 ? "s" : ""}
        </p>
        <p>
          <button onClick={timerIsActive ? handleStop : handleStart}>
            {timerIsActive ? "Stop" : "Start"} Challenge
          </button>
        </p>
        <p className={timerIsActive ? "active" : ""}>
          {timerIsActive ? "Timer is running" : "Timer is inactive"}
        </p>
      </section>
    </>
  );
};

export default TimerChallenge;
