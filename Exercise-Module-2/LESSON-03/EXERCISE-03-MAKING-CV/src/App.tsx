
import Education from "./components/Education";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

function App() {
  return (
    <main>
      <Sidebar/>
      <div className="main-content">
        <Header />
        <Education />
        <Experience />
        <Projects />
        <Certifications />
      </div>
    </main>
  );
}

export default App;
