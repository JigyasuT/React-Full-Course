import { useState } from "react";

import "./App.css";
import { useEffect } from "react";
import { useRef } from "react";

function App() {
  // const [count, setCount] = useState(0);
  // let btnRef=useRef();

  // let val=1;
  // let val = useRef(0);

  // const handleIncrement = () => {
  //   val.current = val.current + 1;
  //   console.log("value of :", val.current);
  //   setCount(count + 1);
  // };

  // useEffect(() => {
  //   console.log("main fhir se render hu gya hu...");
  // });

  // const changeColor=()=>{
  //     btnRef.current.style.backgroundColor="red"
  // }

  const [time, setTime] = useState(0);
  let timerRef = useRef(null);

  function startTimer() {
    timerRef.current = setInterval(() => {
      setTime(time=>time + 1);
    }, 1000);
  }

  function stopTimer() {
    clearInterval(timerRef.current);
    timerRef.current = null;
  }

  function resetTimer() {
    stopTimer();
    setTime(0);
  }

  return (
    <>
      {/* <div>
        <button onClick={handleIncrement} ref={btnRef}>Increment</button>
      </div>
      <br />
      <div>Count:{count}</div>

      <br /> <br />

      <button onClick={changeColor} >Change color button </button> */}

  <h1>StopWatch : {time}</h1>
  <button onClick={startTimer}>Start</button>
   <br /> <br /> <br />
   <button onClick={stopTimer}>Stop</button>
   <br /> <br />
   <button onClick={resetTimer}>Reset</button>
    </>
  );
}

export default App;
