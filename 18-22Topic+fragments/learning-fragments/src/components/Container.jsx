import styles from "./Container.module.css"
const Container=(props)=>{
    // passing children
    return <div className={styles.container}>{props.children}</div>
}
export default Container;