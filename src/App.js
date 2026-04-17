import './App.css';
import NavBar from './components/NavBar';
import News from './components/News';
import About from './components/About';
import Contact from './components/Contact';
import { useState } from 'react';
import LoadingBar from 'react-top-loading-bar';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [mode, setMode] = useState('light');
  const [progress, setProgress] = useState(0);

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#121212';
      document.body.style.color = 'white';
    } else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      document.body.style.color = 'black';
    }
  };

  return (
    <Router>
      <LoadingBar
        color="#f11946"
        progress={progress}
        onLoaderFinished={() => setProgress(0)}
      />
      <NavBar mode={mode} toggleMode={toggleMode} />

      <Routes>
        <Route path="/" element={<News mode={mode} setProgress={setProgress} />} />
        <Route path="/about" element={<About mode={mode} />} />
        <Route path="/contact" element={<Contact mode={mode} />} />
      </Routes>
    </Router>
  );
}

export default App;