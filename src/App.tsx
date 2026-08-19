import "./App.css";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import { Box } from "@chakra-ui/react";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <Box
      minH="100vh"
      bg={`
  radial-gradient(circle at 80% 10%, rgba(30, 64, 175, 0.20) 0%, transparent 25%),
 radial-gradient(circle at 5% 65%, rgba(30, 64, 175, 0.12) 0%, transparent 22%),
  radial-gradient(circle at 85% 90%, rgba(30, 64, 175, 0.10) 0%, transparent 20%),
  #030303
`}
    >
      <NavBar />
      <Hero />

      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </Box>
  );
}

export default App;
