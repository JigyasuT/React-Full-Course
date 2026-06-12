// import { useEffect, useState } from "react";
import "./App.css";
import DataFetcher from "./components/DataFetcher";
import TimerComponents from "./components/TimerComponents";

function App() {
  // const [count, setCount] = useState(0);
  // const [total, setTotal] = useState(10);

  // first -> side-effect function
  // second -> clean-up function
  // third -> comma separated  dep list

  // variation:1
  // runs on every render
  // useEffect(()=>{
  //   alert("i will run on each render");
  // })

  // variation:2
  // that runs on only first render

  // useEffect(() => {
  //   alert("i will run on ony 1st render");
  // }, []);

  // variation :3
  // useEffect(() => {
  //   alert("i will run every time when count is updated");
  // }, [count]);

  // variation :4
  // useEffect(() => {
  //   alert("i will run every time when count/toatl is updated");
  // }, [count, total]);



    // variation :5
  // useEffect(()=>{
  //   alert("count is updated..");
  //   return ()=>{
  //     alert("count is unmounted from uii");
  //   }
  // },[count])

  // function handleCount() {
  //   setCount(count + 1);
  // }
  // function handleCountTotal() {
  //   setTotal(total + 1);
  // }






  return (
    <>
      <div>

   {/* <TimerComponents/> */}
   <DataFetcher></DataFetcher>

        {/* <p>count is : {count}</p>
        <button onClick={handleCount}>click me</button>
        <br /> <br />
        <p>total is : {total}</p>
        <button onClick={handleCountTotal}>Total</button> */}
      </div>
    </>
  );
}

export default App;
