import { useRef } from "react";
import { IoMdAdd } from "react-icons/io";

function AddTodo({ onNewItem }) {

  // Creating refs
  const todoNameElement = useRef();
  const dueDateElement = useRef();

  // Form submit handler
  const handleAddButtonClicked = (event) => {
    event.preventDefault();

    const todoName = todoNameElement.current.value;
    const todoDate = dueDateElement.current.value;

    // Validation
    if (todoName.trim() === "" || todoDate === "") {
      alert("Please enter task and date");
      return;
    }

    // Send data to parent component
    onNewItem(todoName, todoDate);

    // Clear input fields
    todoNameElement.current.value = "";
    dueDateElement.current.value = "";
  };

  return (
    <div className="container text-center">

      <form
        className="row kg-row align-items-center"
        onSubmit={handleAddButtonClicked}
      >

        <div className="col-6">
          <input
            type="text"
            ref={todoNameElement}
            placeholder="Enter Todo Task"
          />
        </div>

        <div className="col-4">
          <input
            type="date"
            ref={dueDateElement}
          />
        </div>

        <div className="col-2">
          <button
            type="submit"
            className="btn btn-success kg-button"
          >
            <IoMdAdd />
          </button>
        </div>

      </form>
    </div>
  );
}

export default AddTodo;