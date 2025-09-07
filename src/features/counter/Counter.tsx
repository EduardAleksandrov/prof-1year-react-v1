// src/Counter.tsx
"use client"; // This line makes the component a Client Component
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, incrementAsync, decrementAsync, incrementByAmount } from '../../features/counter/counterSlice';
import { RootState } from '../../app/store'; // Import RootState type
import { AppDispatch } from '../../app/store'; // Import AppDispatch type
import styles from "./Counter.module.css";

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
      <button className={`${styles.btn} ${styles.increment}`} onClick={() => dispatch(increment())}>Increment</button>
      <button className={`${styles.btn} ${styles.decrement}`} onClick={() => dispatch(decrement())}>Decrement</button>
      <button className={`${styles.btn} ${styles.incrementAsync}`} onClick={() => dispatch(incrementAsync(5))}>
        Increment Async
      </button>
      <button className={`${styles.btn} ${styles.decrementAsync}`} onClick={() => dispatch(decrementAsync(5))}>
        Decrement Async
      </button>
      <input
        className={`${styles.input}`}
        type="number"
        value={incrementAmount}
        onChange={(e) => setIncrementAmount(Number(e.target.value))}
      />
      <button className={`${styles.btn} ${styles.incrementAmount}`} onClick={handleIncrementByAmount}>Increment by Amount</button>
    </div>
  );
};

export default Counter;