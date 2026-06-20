import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import "./App.css";
import TodoItems from "./components/TodoItems";
import { useState } from "react";
import WelcomeMessage from "./components/WelcomeMessage";


function App() {
  const initialTodoItems = [
    {
      name: "Buy Egg",
      dueDate: "18/05/2026",
    },
    {
      name: "Buy Milk",
      dueDate: "18/05/2026",
    },
  ];

  const [todoItems,setTodoItems]=useState(initialTodoItems)

   const handleNewItem = (itemName, itemDuedate) => {
    // const newTodoItem = [
    //   ...todoItems,
    //   { name: itemName, dueDate: itemDuedate }
    // ];

    // setTodoItems((currValue)=>{
    //   const newTodoItem = [
    //   ...currValue,
    //   { name: itemName, dueDate: itemDuedate }
    // ];
    // return newTodoItem;
    // });

    setTodoItems((currValue)=>
      [
      ...currValue,
      { name: itemName, dueDate: itemDuedate }
    ]);


  };

  const handleDeleteItem=(todoItemName)=>{
    const newTodoItems=todoItems.filter(item=>item.name!==todoItemName);
    setTodoItems(newTodoItems);
  }

  return (
    <center className="todo-container">
      <AppName />
      <AddTodo onNewItem={handleNewItem} />
      {<WelcomeMessage todoItems={todoItems}/>}
      <TodoItems todoItems={todoItems} onDeleteClick={handleDeleteItem}/>
    </center>
  );
}

export default App;