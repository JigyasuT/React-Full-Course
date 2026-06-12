import React, { useEffect, useState } from "react";

const TimerComponents = () => {
  const [second, setSecond] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSecond((prevSecond) => prevSecond + 1);
    }, 1000);
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return <div>
    <h1>Seconds : {second}</h1>
  </div>;
};

export default TimerComponents;
