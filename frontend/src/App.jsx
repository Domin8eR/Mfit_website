import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBand from "./components/sections/TrustBand";
import Serve from "./components/sections/Serve";
import Testimonials from "./components/sections/Testimonials";
import Services from "./components/sections/Services";
import DeveloperApi from "./components/sections/DeveloperApi";
import Formats from "./components/sections/Formats";
import About from "./components/sections/About";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <TrustBand />
      <Serve />
      <Testimonials />
      <Services />
      <DeveloperApi />
      <Formats />
      <About />
      <Footer />
    </div>
  );
}
