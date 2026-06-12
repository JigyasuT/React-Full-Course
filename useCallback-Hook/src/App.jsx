import { useCallback, useRef, useState } from "react";
import "./App.css";
import ChildComponent from "./components/ChildComponent";
import ExpensiveComponent from "./components/ExpensiveComponent";

function App() {
  // const [count, setCount] = useState(0);

  // const handleClick = useCallback(() => {
  //   setCount(count + 1);
  // },[count]);




  return (
    <>
      {/* <div>Count : {count}</div>
      <div>
        <button onClick={handleClick}>Increment</button>
      </div>
      <div>
        <ChildComponent buttonName="Click me" handleClick={handleClick} />
      </div> */}
      <ExpensiveComponent/>
    </>
  );
}

export default App;
