import './App.css';
import NavBar from './components/NavBar/NavBar';
import { Banner } from './components/Banner/Banner';
import { Skills } from './components/Skills/Skills';
import { Projects } from './components/Projects/Projects';
import './components/Projects/Projects.css';
import Contact from "./components/Contact/Contact";
import Newsletter from './components/Newsletter/Newsletter';
import Footer from "./components/Footer/Footer";


function App() {
  return (
    <div className="App">
      <NavBar />
      <Banner />
      <Skills />
      <Projects />
      <Contact />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
