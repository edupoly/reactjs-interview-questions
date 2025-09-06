import { useEffect, useState } from "react";
import "./App.css";

function App() {
  var [count, setCount] = useState(0);
  useEffect(() => {
    setInterval(() => {
      console.log("setInterval called", count);
      setCount((oldcount) => {
        return oldcount + 1;
      });
    }, 1000);
  }, []);
  return (
    <div>
      <h1>Edupoly ReactJS Training!!!</h1>
      <h2>Count:{count}</h2>
    </div>
  );
}

export default App;
