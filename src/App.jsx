import "./App.css";
import "./Responsive.css";

import { LuPhoneCall } from "react-icons/lu";

import Navbar from "./component/Navbar";
import Hero from "./component/Hero";
import About from "./component/About";
import Services from "./component/Service";
import Portfolio from "./component/Portfolio";
import Reservation from "./component/Reservation";
import Contact from "./component/Contact";

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <About />

      <Services />

      <Portfolio />

      <Reservation />

      <Contact />


      {/* Floating phone button */}
      <a href="tel:+37125677156" className="call-button">
      <LuPhoneCall />
      </a>

    </>
  );
}

export default App;