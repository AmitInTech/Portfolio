import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";

// Home sections
import Hero from "./Components/hero/Hero";
import Headline from "./Components/Headline/Headline";
import Services from "./Components/Services/Services";
import AboutMe from "./Components/AboutMe/AboutMe";
import Projects from "./Components/Projects/Projects";
import Education from "./Components/Education/Education";
import Plans from "./Components/Plans/Plans";
import ContactMe from "./Components/ContactMe/ContactMe";
import ScrollToTop from "./Components/ScrollToTop";

// Pages
const HomePage = () => (
  <>
    <Hero />
    <Headline />
    <Services />
    <AboutMe />
    <Projects />
    <Education />
    <Plans />
    <ContactMe />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ScrollToTop/>

      <Routes>
        <Route path="/" element={<HomePage />} />
 
        <Route path="/about" element={<AboutMe />} />
        <Route path="/service" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<ContactMe />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;