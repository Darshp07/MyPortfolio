import "./css/Global.css";

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Certificates from "./components/Certificates";
import ScrollTop from "./components/ScrollTop";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import './App.css'
import { useEffect, useState } from "react";
import Loader from "./components/Loader";
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {

      setLoading(false);

    }, 2500);

    return () => clearTimeout(timer);

  }, []);

  if (loading) {

    return <Loader />;

  }
  return (

    <div className="app">

      <div className="background"></div>

      <Navbar />

      <Hero />

      <About />

      <Skills />

      <Experience />

      <Projects />

      <Education />

      <Certificates />

      <Contact />

      <Footer />

      <ScrollTop />

    </div>

  );
}

export default App
