import { useState } from "react";

import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  incrementByAmount,
  reset,
} from "./features/counter/counterSlice";

function App() {
  const [amount, setAmount] = useState(0);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  function handleIncrementClick() {
    dispatch(increment());
  }

  function handleDecrementClick() {
    dispatch(decrement());
  }

  function handleResetClick() {
    dispatch(reset());
  }
  function handleIncAmountClick() {
    dispatch(incrementByAmount(amount));
  }

  return (
    <>
      <div className="container">
        <button onClick={handleIncrementClick}>+</button>
        <p>Count:{count}</p>
        <button onClick={handleDecrementClick}>-</button>
        <br /> <br />
        <input
          type="number"
          value={amount}
          placeholder="enter amount..."
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={handleIncAmountClick}>Increment By Amount</button>
        <br /> <br />
        <button onClick={handleResetClick}>Reset</button>
      </div>
    </>
  );
}

export default App;
