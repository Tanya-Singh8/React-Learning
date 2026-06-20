function TodoItem2() {
  return (
    <div className="container">
      <div className="row kg-row align-items-center">
        <div className="col-6">Buy Milk</div>
        <div className="col-4">18/05/2026</div>
        <div className="col-2">
          <button type="button" className="btn btn-danger kg-button">
            DELETE
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem2;
