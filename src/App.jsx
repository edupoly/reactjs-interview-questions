import { useState } from "react";
import "./App.css";

function App() {
  var [students, setStudents] = useState(["rani", "vani", "sai"]);
  function addStudent(){
    var nst = document.getElementById("d1").value;
    // students.push(nst)
    setStudents([...students,nst])
  }
  return (
    <div>
      <h1>Edupoly ReactJS Training!!!</h1>
      <h2>Students:</h2>
      <input type="text" id='d1'/>
      <button onClick>={()=>{addStudent()}}Add Student</button>
      <ul>
        {students.map((stu) => {
          return <li>{stu}</li>;
        })}
      </ul>
    </div>
  );
}

export default App;
