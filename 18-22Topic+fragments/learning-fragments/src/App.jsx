import React, { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import FoodItems from "./components/FoodItems";
import ErrorMessage from "./components/ErrorMessage";
import Container from "./components/Container";
import FoodInput from "./components/FoodInput";

//Fragments=>returns multiple element without a wrapping parent
//cleaner Dom consisting styling
/*Im short=>fragments can be written 
    <React.Fragment></React.Fragment> === <></> without need of import React from "react";
    */

function App() {
  // let foodItems = ["Dal", "Roti", "Green vegetables", "Salad", "Fruits"];

  // let textStateArr=useState("Food item Entered by User")
  // let textToShow=textStateArr[0];
  // let setTextState=textStateArr[1];

  let [foodItems, setFoodItems] = useState([
    "Dal",
    "Roti",
    "Green vegetables",
    "Salad",
    "Fruits",
  ]);

  let [textToShow, setTextState] = useState("Food item Entered by User");
  const onKeyDown = (event) => {
    if (event.key === 'Enter') {
      let newFoodItem = event.target.value;
      event.target.value="";
      let newItem=[...foodItems,newFoodItem]
      setFoodItems(newItem);
    }
  };
  //let foodItems=[];
  // if(foodItems.length===0){   ==>if-else =>conditional rendering
  //     return <h3>still hungry</h3>
  // }

  return (
    <>
      <Container>
        <h1 className="food-heading">Healthy Food</h1>
        <p>{textToShow}</p>
        <FoodInput handleKeyDown={onKeyDown} />
        <FoodItems items={foodItems} />
        <ErrorMessage items={foodItems} />
      </Container>
      {/* <Container>
        <p>
          Above is the list of healthy foods that are good for health and well
          being
        </p>
      </Container> */}
    </>
  );
}

export default App;
