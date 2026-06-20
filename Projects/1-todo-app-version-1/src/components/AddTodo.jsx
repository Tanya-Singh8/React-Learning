function AddTodo() {
  return (
    <div className="container text-center">
    <div className="row kg-row align-items-center">
      <div className="col-6">
        <input type="text" placeholder="Enter Todo Task"></input>
      </div>
      <div className="col-4">
        <input type="Date"></input>
      </div>
      <div className="col-2">
        <button type="button" className="btn btn-success kg-button" >
          ADD
        </button>
      </div>
    </div>
    </div>
  );
}

export default AddTodo;
