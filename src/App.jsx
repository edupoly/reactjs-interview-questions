import { useEffect, useState } from "react";
import "./App.css";

function App() {
  var [count, setCount] = useState(0);
  function inc() {
    for (var i = 1; i <= 4; i++) {
      setCount(count + 1);
    }
  }
  return (
    <div>
      <h1>Edupoly ReactJS Training!!!</h1>
      <h2>Count:{count}</h2>
      <button
        onClick={() => {
          inc();
        }}
      >
        Inc
      </button>
    </div>
  );
}

export default App;
