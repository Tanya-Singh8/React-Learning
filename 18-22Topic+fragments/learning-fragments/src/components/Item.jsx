// function Item(props){
//     // let {foodItem}=props
//   return(
//     <>
//     <li className="list-group-item kg-item">
//         <span className="kg-span">{props.foodItem}</span></li>
//     </>
//   )
// }
import styles from "./Item.module.css";

function Item({ foodItem ,bought,handleBuyButtonClicked}) {

 
  return (
    <li className={`list-group-item  ${styles["kg-item"]} ${bought&&'active'}`}>
      <span className={styles["kg-span"]}>{foodItem}</span>
      <button type="button" className={`${styles.button} btn btn-info`}
      onClick={handleBuyButtonClicked}>Buy</button>
    </li>
  );
}

export default Item;