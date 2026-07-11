import styles from './card.module.css'

export default function MidCard(){
       return(

        <article className={styles.card}>
            <span className={styles.badge}>
                Most Popular
            </span>

            <header className={styles.header}>
                <h2 className={styles.price}>
                    $120
                    <span className={styles.period}>/month</span>
                </h2>

                <h3 className={styles.planName}>
                    Pro
                </h3>

                <p className={styles.description}>
                    For most businesses that want to optimize web queries.
                </p>
            </header>

            <ul className={styles.features}>
                <li>Unlimited links</li>
                <li>Own analytics platform</li>
                <li>Chat support</li>
                <li>Optimize hashtags</li>
                <li>Unlimited users</li>
            </ul>

            <footer className={styles.footer}>
                <button className={styles.button}>
                    Upgrade
                </button>
            </footer>
        </article>
       )
}