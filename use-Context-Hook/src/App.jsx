import { createContext, useState } from "react";
// import { useState } from "react";
import "./App.css";
import ChildA from "./components/ChildA";
//1. create context
//2. wrap all the child inside a provider
//3. pass value
//4. consumer ke ander jaake consume karlo



// const UserContext = createContext();
const ThemeContext = createContext();


function App() {
  // const [user, setUser] = useState({ name: "Radha-Rani" });
  const [theme, setTheme] = useState("light");

  return (
    <>
      <ThemeContext.Provider value={{ theme, setTheme }}>
        {/* <UserContext.Provider value={user}> */}

        <div
          id="container"
          style={{ backgroundColor: theme === "light" ? "beige" : "black" }}
        >
          <ChildA />
        </div>
        {/* </UserContext.Provider> */}
      </ThemeContext.Provider>
    </>
  );
}

export default App;
// export { UserContext };
export { ThemeContext };
