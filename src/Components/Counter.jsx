import { useState } from "react";

function Counter({id, title, onDelete, integer }) {
  const [count, setCount] = useState(0);

  return (
    <>

      <h2>{title}</h2>
      <p>{count}</p>
      <button
        type="button"
        className="btn"
        onClick={() => setCount((count) => count + integer)}
      >
        Number go up by {integer}
      </button>

      <button
        type="button"
        className="btn"
        onClick={() => setCount((count) => count - integer)}
      >
        Number go down by {integer}
      </button>

      <button type="button" className="btn" onClick={() => setCount(0)}>
        Number go ZERO
      </button>

      <button
        type="button"
        className="btn"
        onClick={() => onDelete(id)} >
        Counter go deleted
      </button>
    </>
  );
}

export default Counter;
