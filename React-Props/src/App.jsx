import "./App.css";
import UserCard from "./components/UserCard";
import first from "./assets/first.jpg"
import second from "./assets/second.jpg"
import third from "./assets/third.jpg"
function App() {
  return (
    <>
      <div className="container">
         <UserCard name="Happy" desc="hello from happy" image={first} />
        <UserCard name="Jigyasu" desc="hello from Jigyasu" image={second} />
        <UserCard name="Parshuram" desc="hello from Parshuram" image={third}/>
      </div>
    </>
  );
}

export default App;
