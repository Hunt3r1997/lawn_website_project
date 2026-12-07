// src/App.js
import './App.css';
import Header from './components/Header';
import Main from './components/Main';
import { Routes, Route } from 'react-router-dom';
import Schedule from './components/Schedule';
import About from './components/About';
import CO2 from './components/CO2';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<> <Header /> <Main />  <Footer /> </>} />
        <Route path="/schedule" element={ <Schedule /> } />
        <Route path="/about" element={<> <Header /> <About /> </>} />
        <Route path="/co2" element={<> <Header /> <CO2 /> </>} />
      </Routes>
    </div>
  );
}

export default App;
