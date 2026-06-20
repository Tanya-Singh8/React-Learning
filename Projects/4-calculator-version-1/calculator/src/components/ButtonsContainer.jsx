import styles from "./ButtonsContainer.module.css";
const ButtonsContainer = () => {
    const ButtonsName=['C','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.']
  return (
    <div className={styles.buttonsCcontainer}>
        { ButtonsName.map((buttonName) => 
        <button className={styles.button}>{buttonName}</button>
    )}
    </div>
  );
};
export default ButtonsContainer;
