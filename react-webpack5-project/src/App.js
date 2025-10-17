import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <h1>React with Webpack 5</h1>
      <div className="counter">
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
      <p className="info">
        This is a React application bundled with Webpack 5
      </p>
      <div className="features">
        <h3>Webpack 5 Features:</h3>
        <ul>
          <li>✓ Built-in Asset Modules</li>
          <li>✓ Persistent Caching</li>
          <li>✓ Tree Shaking Improvements</li>
          <li>✓ Module Federation</li>
          <li>✓ Better Performance</li>
        </ul>
      </div>
    </div>
  );
}

export default App;
