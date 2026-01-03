import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ProjectProvider } from "./context/ProjectContext";
import Navbar from "./components/Navbar";
import Portfolio from "./pages/Portfolio";

function App() {
  return (
    <ProjectProvider>
      <Router>
        <Navbar />
        <div
          style={{
            paddingTop: "80px",
            minHeight: "100vh",
            paddingBottom: "2rem",
          }}
        >
          <Routes>
            <Route path="/" element={<Portfolio />} />
          </Routes>
        </div>
      </Router>
    </ProjectProvider>
  );
}

export default App;
