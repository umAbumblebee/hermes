// Add the file extension explicitly to see if it forces Vite to resolve it:
import CtaButton from "./components/Buttons/mainButton.jsx";
import './App.css';
import MidCard from "./components/product-cards/main-card/card1.jsx";

export default function LandingPage(){

  return(
    <section className="hero">
       
       <div className="overlay"></div>

         <nav>

            <div className="logo">
              <h3>Hermes</h3>
            </div>
            
           <div className="links">
            <a href="/">Features</a>
            <a href="/">Benefits</a>
            <a href="/">services</a>
            <a href="/">About</a>
            </div> 
            
            <button className="secondary">Pricing</button>
         </nav>


       <div className="hero-content">

            <span>Real time alignment,zero confusions.</span>

            <h1>synchronize Your<span>Team's Flow</span></h1>

            <p>Centralize All Communications,Files,and Feedbacks In One
              Transparent Hub.Eliminate Endless Email Chains And Working Towards The Same Goal.
            </p>

            <CtaButton/>
       </div>

      
    </section>
  )
}