import InputComp from "./input_comp";
import AddElm from "./compt2";
import { useState } from "react";
function App() {
  const [List, setList] = useState([]);

  let onNewitems = (todolist, tododate) => {
    let newlist = [...List, { todolist, tododate }];
    setList(newlist);
  };

  return (
    <center className="mt-5 container">
      <h1 className="fw-bolder">Todo App</h1>
      <InputComp onNewitem={onNewitems}></InputComp>
      <AddElm items={List}></AddElm>
    </center>
  );
}

export default App;
