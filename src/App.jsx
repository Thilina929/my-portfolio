// import React from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { useState, useEffect } from "react";
// import Navbar from "./assets/components/Navbar";
// import Hero from "./assets/components/Hero";
// import About from "./assets/components/About";
// import Skills from "./assets/components/Skills";
// import Certificates from "./assets/components/Certificates";
// import Projects from "./assets/components/Projects";
// import Contact from "./assets/components/Contact";
// import Footer from "./assets/components/Footer";

// const App = () => {
//   const [darkMode, setDarkMode] = useState(true);

//   useEffect(() => {
//     AOS.init({
//       duration: 1000,
//       once: false,
//       offset: 100,
//     });
//     document.documentElement.classList.add("dark");
//   }, []);

//   useEffect(() => {
//     AOS.refresh();
//   }, [darkMode]);

//   const toggleDarkMode = () => {
//     const newMode = !darkMode;
//     setDarkMode(newMode);
//     if (newMode) {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//   };

//   return (
//     <div
//       className={
//         darkMode
//           ? "bg-linear-to-br from-gray-900 via-[#2e0d10] to-red-900 min-h-screen"
//           : "bg-linear-to-br from-gray-50 to-red-50 min-h-screen"
//       }
//     >
//       <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
//       <Hero />
//       <About />
//       <Skills />
//       <Certificates />
//       <Projects />
//       <Contact />
//       <Footer />
//     </div>
//   );
// };

// export default App;


import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./assets/components/Navbar";
import Hero from "./assets/components/Hero";
import About from "./assets/components/About";
import Skills from "./assets/components/Skills";
import Certificates from "./assets/components/Certificates";
import Projects from "./assets/components/Projects";
import Contact from "./assets/components/Contact";
import Footer from "./assets/components/Footer";

const App = () => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,
    });
    document.documentElement.classList.add("dark");
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [darkMode]);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div
      className={
        darkMode
          ? "bg-linear-to-br from-gray-900 via-[#2e0d10] to-red-900 min-h-screen"
          : "bg-linear-to-br from-gray-50 to-red-50 min-h-screen"
      }
    >
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main id="main-sections">
        <Hero />
        <About />
        <Skills />
        <Certificates />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;