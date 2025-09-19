import React from 'react';

// React.memo prevents re-renders unless props change
const IncrementButton = React.memo(({ onIncrement }) => {
  console.log('🔁 Rendered <IncrementButton />');

  return (
    <button onClick={onIncrement}>
      Increment
    </button>
  );
});

export default IncrementButton;
