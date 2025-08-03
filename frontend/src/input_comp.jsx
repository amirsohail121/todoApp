import { useRef } from "react";

function InputComp({ onNewitem }) {
  const todoName = useRef();
  const dueDate = useRef();
  let clicked = () => {
    let todolist = todoName.current.value;
    let tododate = dueDate.current.value;
    dueDate.current.value = "";
    todoName.current.value = "";
    onNewitem(todolist, tododate);
  };

  return (
    <div className="inpt mt-5">
      <div className="row justify-content-md-center">
        <div className="col-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter Todo Here"
            aria-label="First name"
            ref={todoName}
          />
        </div>
        <div className="col-3">
          <input type="date" className="form-control" ref={dueDate} />
        </div>
        <div className="col col-lg-2">
          <button
            type="button"
            className="btn btn-success px-5 w-100"
            onClick={clicked}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
export default InputComp;
