import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  reset,
  incrementByAmount,
} from "./slice/counterSlice";
function App() {
  const [value, setValue] = useState(0);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const handleIncrease = () => {
    dispatch(increment());
  };

  const handleDecrease = () => {
    dispatch(decrement());
  };

  const handleAmount = () => {
    dispatch(incrementByAmount(Number(value)));
  };

  const handleReset = () => {
    dispatch(reset());
  };

  return (
    <>
      <h1>counter :{count}</h1>
      <div>
        <button onClick={handleIncrease}>Increase +</button>
        <br /> <br />
        <button onClick={handleDecrease}>Decrease -</button>
        <br /> <br />
        <button onClick={handleReset}>Reset</button> <br /> <br />
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button onClick={handleAmount}>Increment By Amunt</button>
      </div>
    </>
  );
}

export default App;
