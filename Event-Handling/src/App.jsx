import "./App.css";

function App() {
  function handleClick() {
    alert("I am clicked");
  }
  function handleMouseOver() {
    alert("para graph hai..");
  }

  function handleInputChange(e) {
    console.log("value till now ...",e.target.value);
  }
  function handleSubmit(e){
   e.preventDefault();
   alert("submit....");
  }

  return (
    <>
      <div>

     <button onClick={()=>alert("button clik huaa")}>click me</button>

        {/* <form onSubmit={handleSubmit}>
          <input type="text" onChange={(e)=>handleInputChange(e)} />
          <button type="submit">Submit</button>
        </form> */}

        {/* <p onMouseOver={handleMouseOver} style={{border:"1px solid black"}}>i am paragraph...</p>
        <button onClick={handleClick}>
          click me..
        </button> */}
      </div>
    </>
  );
}

export default App;
