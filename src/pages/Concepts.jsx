import { useState } from "react";

function Concepts() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>useState Demo</h1>

      <div className="counter-container">
        <h2>Counter: {count}</h2>

        <button onClick={() => setCount(count + 1)}>
          Increase
        </button>

        <button onClick={() => setCount(count - 1)}>
          Decrease
        </button>

        <button onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default Concepts;