import { useState } from "react";
import styles from './button.module.css'

export default function Toggle(){
       const [active,setActive]=useState(true)
       //it would have original place ,when toggeles the bg rectangle will translateX

       const handleToggle=(e=>{
        setActive(!active)
       })
       return(
        <div className={styles.type}>
            
            <button  className={active ? styles.active : styles.dormant} onClick={handleToggle}>
                Monthly</button>
            <button  className={!active ? styles.active : styles.dormant} onClick={handleToggle}>
                Yearly</button>

        </div>
       )
}