import { useState } from "react";
import { IoMdAdd } from "react-icons/io";

function AddTodo({ onNewItem }) {

  const [todoName, setTodoName] = useState("");
  const [todoDate, setTodoDate] = useState("");

  // Handle input changes
  const handleNameChange = (event) => {
    setTodoName(event.target.value);
  };

  const handleDateChange = (event) => {
    setTodoDate(event.target.value);
  };

  // Handle button click
  const handleAddButtonClicked = () => {

    // Validation
    if (todoName.trim() === "" || todoDate === "") {
      alert("Please enter task and date");
      return;
    }

    // Send data to parent
    onNewItem(todoName, todoDate);

    // Clear inputs
    setTodoName("");
    setTodoDate("");
  };

  return (
    <div className="container text-center">
      <div className="row kg-row align-items-center">

        <div className="col-6">
          <input
            type="text"
            placeholder="Enter Todo Task"
            value={todoName}
            onChange={handleNameChange}
          />
        </div>

        <div className="col-4">
          <input
            type="date"
            value={todoDate}
            onChange={handleDateChange}
          />
        </div>

        <div className="col-2">
          <button
            type="button"
            className="btn btn-success kg-button"
            onClick={handleAddButtonClicked}
          >
            <IoMdAdd />
          </button>
        </div>

      </div>
    </div>
  );
}

export default AddTodo;