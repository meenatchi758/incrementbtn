import React, { useState, useCallback } from 'react';
import IncrementButton from './components/IncrementButton';

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  // useCallback ensures the same function instance unless `setCount` changes
  const handleIncrement = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  // Updating unrelated state to show how button doesn't re-render
  const updateMessage = () => {
    setMessage(`Updated at ${new Date().toLocaleTimeString()}`);
  };

  return (
    <div className="App">
      <h1>Memoized Counter</h1>
      <h2>Count: {count}</h2>

      <IncrementButton onIncrement={handleIncrement} />

      <br /><br />
      <button onClick={updateMessage}>Update Message</button>
      <p>{message}</p>
    </div>
  );
}

export default App;
