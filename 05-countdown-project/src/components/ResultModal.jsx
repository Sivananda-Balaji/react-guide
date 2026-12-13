import { useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

const ResultModal = ({ targetTime, dialogRef, timeRemaining, onReset }) => {
  const actionRef = useRef();
  const userLost = timeRemaining <= 0;
  const formattedTime = (timeRemaining / 1000).toFixed(2);
  const score = Math.round((1 - timeRemaining / (targetTime * 1000)) * 100);
  useImperativeHandle(dialogRef, () => {
    return {
      dialogOpen() {
        actionRef.current.showModal();
      },
    };
  });
  return createPortal(
    <dialog className="result-modal" ref={actionRef}>
      {userLost && <h2>You Lost</h2>}
      {!userLost && <h2>Your Score: {score}</h2>}
      <p>
        The Target time was{" "}
        <strong>
          {targetTime} second{targetTime > 1 ? "s" : ""}.
        </strong>
      </p>
      <p>
        You stopped the timer with{" "}
        <strong>{formattedTime} seconds left.</strong>
      </p>
      <form method="dialog" onSubmit={onReset}>
        <button>Close</button>
      </form>
    </dialog>,
    document.getElementById("modal"),
  );
};

export default ResultModal;
