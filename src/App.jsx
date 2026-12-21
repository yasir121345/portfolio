
import React from 'react';

import Navbar from './component/Navbar';
import Home from './component/Home';
import About from './component/About';
import Skills from './component/Skills';
import Projects from "./component/Projects";
import Education from "./component/Education";
import Certifications from "./component/Certifications";
import Contact from "./component/Contact";
function App() {

  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <Contact />
    </>
  );

}

export default App;
