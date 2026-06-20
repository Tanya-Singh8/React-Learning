import styles from "./ButtonsContainer.module.css";
const ButtonsContainer = ({onClickButton}) => {
    const ButtonsName=['C','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.']
  return (
    <div className={styles.buttonsCcontainer}>
        { ButtonsName.map((buttonName) => 
        <button className={styles.button} onClick={()=>onClickButton(buttonName)}>{buttonName}</button>
    )}
    </div>
  );
};
export default ButtonsContainer;
