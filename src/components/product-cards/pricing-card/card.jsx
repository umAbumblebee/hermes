import Toggle from "../../Buttons/toggleBtn"; // Imported as Toggle
import MidCard from "../main-card/card1";
import styles from './pricing.module.css';

export default function Card(){
    return(
        // Flex container with row direction
        <div className={styles.options}>
          
          <div className={styles.headline}>
            <h1>Simple, transparent pricing</h1>
            <p>No contracts. No surprise fees.</p>
            
            {/* 1. FIXED: Changed <Period/> to <Toggle/> */}
            <Toggle/> 
          </div>

          {/* --- Base Card --- */}
          <article className={styles.card}>
               <header className={styles.header}>
                {/* 2. FIXED: Changed 'pricie' to 'price' to match your CSS */}
                <h2 className={styles.price}>
                    $80<span className={styles.period}>/month</span>
                </h2>
                 
                <h3 className={styles.planName}>Base</h3>
                <p className={styles.description}>
                    For most businesses that want to optimize web queries
                </p>
               </header>

               <ul className={styles.features}>
                 <li>All limited links</li>
                 <li>Own analytics platform</li>
                 <li>Char support</li>
               </ul>

               <footer className={styles.footer}>
                     <button className={styles.button}>Downgrade</button>
               </footer>
          </article>
            
          <MidCard/>
             
          {/* --- Enterprise Card --- */}
          <article className={styles.card}>
               <header className={styles.header}>
                {/* 2. FIXED: Changed 'pricie' to 'price' here too */}
                <h2 className={styles.price}>
                    $80<span className={styles.period}>/month</span>
                </h2>
                 
                <h3 className={styles.planName}>Enterprise</h3>
                <p className={styles.description}>
                    For most businesses that want to optimize web queries
                </p>
               </header>

               <ul className={styles.features}>
                 <li>All limited links</li>
                 <li>Own analytics platform</li>
                 <li>Char support</li>
                 <li>Unlimited users</li>
               </ul>

               <footer className={styles.footer}>
                     <button className={styles.button}>Downgrade</button>
               </footer>
          </article>
                
        </div>
    )
}