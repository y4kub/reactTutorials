import { useState } from "react";

export default function Counter() {
  //let count = 0; //DOM variable
  const [count, setCount] = useState(0);

  ///using DOM
  //   function increment(value = 0) {
  //     count += value;
  //     document.getElementById("counter").innerText = `Counter=${count}`;
  //   }
  function increment(value) {
    //setCount(count + value);
    setCount((prevValue) => prevValue + value);
  }
  return (
    <div>
      <h1>Welcome to basic of state management</h1>
      <h1>The number is {count % 2 === 0 ? "Even" : "Odd"}</h1>
      <div id="counter" style={{ marginTop: "20px", fontSize: "20px" }}>
        Counter = {count}
      </div>
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => increment(5)}>Increment</button>
      </div>
    </div>
  );
}
