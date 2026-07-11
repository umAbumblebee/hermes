import Toggle from "../../components/Buttons/toggleBtn"; // Imported as Toggle
import BaseCard from "../../components/product-cards/base-card/baseCard";
import EnterpCard from "../../components/product-cards/enterprise-card/card";
import MidCard from "../../components/product-cards/main-card/card1";
import styles from './pricing.module.css';

export default function PricePage(){
    return(
        // Flex container with row direction
        <div className={styles.pageWrapper}>
          
          <div className={styles.headline}>
            <h1>Simple, transparent pricing</h1>
            <p>No contracts. No surprise fees.</p>
            
            {/* 1. FIXED: Changed <Period/> to <Toggle/> */}
            <Toggle/> 
          </div>
  
        <div className={styles.cardsRow}>
          <BaseCard/>          
          <MidCard className={styles.card}/>
          <EnterpCard/>
        </div>

        </div>
    )
}