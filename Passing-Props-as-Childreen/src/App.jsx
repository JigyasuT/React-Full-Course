import { useState } from "react";
import "./App.css";
import Button from "./components/Button";
// import Card from "./components/Card";

function App() {
  const [count, setCount] = useState(0);
  function handleClick() {
    setCount(count + 1);
  }

  return (
    <>
      <Button handleClick={handleClick} text="click me.." > 
        <h1>{count}</h1>
         </Button>
      {/* <Card name="love babber">
       <h1>Best Web Dev Course</h1>
       <p>Trying to be consistent in this</p>
       <p>Will complete soon</p>
       </Card>
       <Card children="Main ek children hu..">
        Hello jee , kaise ho app
       </Card> */}
    </>
  );
}

export default App;
