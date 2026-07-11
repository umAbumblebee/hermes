import styles from './card.module.css'

export default function EnterpCard(){
       return(
     
             <article className={styles.card}>
                           <header className={styles.header}>
                            {/* 2. FIXED: Changed 'pricie' to 'price' here too */}
                            <h2 className={styles.price}>
                                $280<span className={styles.period}>/month</span>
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
                            
       )
}