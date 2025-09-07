// src/Counter.tsx
"use client"; // This line makes the component a Client Component
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, incrementAsync, decrementAsync, incrementByAmount } from '../../features/counter/counterSlice';
import { RootState } from '../../app/store'; // Import RootState type
import { AppDispatch } from '../../app/store'; // Import AppDispatch type

const Counter: React.FC = () => {
  const dispatch: AppDispatch = useDispatch(); // Type the dispatch function
  
  // Use RootState to type the state
  const count = useSelector((state: RootState) => state.counter.value);
  const [incrementAmount, setIncrementAmount] = useState(0);

  const handleIncrementByAmount = () => {
    dispatch(incrementByAmount(Number(incrementAmount) || 0));
    setIncrementAmount(0); // Reset the input field after dispatching
  };

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(incrementAsync(5))}>
        Increment Async
      </button>
      <button onClick={() => dispatch(decrementAsync(5))}>
        Decrement Async
      </button>
            <input
        type="number"
        value={incrementAmount}
        onChange={(e) => setIncrementAmount(Number(e.target.value))}
      />
      <button onClick={handleIncrementByAmount}>Increment by Amount</button>
    </div>
  );
};

export default Counter;