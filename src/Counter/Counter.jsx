import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div data-testid="counter">
      <h1>Counter: {count}</h1>

      <button
        data-testid="increment-btn"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>

      <button
        data-testid="decrement-btn"
        onClick={() => setCount(count - 1)}
        disabled={count===0}
        style={{ marginLeft: "10px" }}
      >
        Decrement
      </button>
    </div>
  );
}