import { useRef, useState } from "react";

export default function Player() {
  const inputRef = useRef();
  const [playerName, setPlayerName] = useState(null);
  return (
    <section id="player">
      <h2>Welcome {playerName ? playerName : "unknown entity"}</h2>
      <p>
        <input type="text" ref={inputRef} />
        <button onClick={() => setPlayerName(inputRef.current.value)}>
          Set Name
        </button>
      </p>
    </section>
  );
}
