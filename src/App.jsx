
import { useEffect, useState } from 'react';
import Navbar from './component/Navbar';
import Home from './component/Home';
import About from './component/About';
import Skills from './component/Skills';
import Projects from "./component/projects";
import Education from "./component/Education";
import Contact from "./component/Contact";
function App() {
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
  ));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((currentTheme) => (
          currentTheme === 'dark' ? 'light' : 'dark'
        ))}
      />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </>
  );

}

export default App;
