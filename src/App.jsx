import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage';
import PetPage from './pages/PetPage/PetPage';
import PetSelection from './pages/PetSelection/PetSelection';
import { PetProvider } from './context/PetContext';

function App() {
  return (
    <PetProvider>

      {/* 🌿 Floating forest leaves */}
      <span className="leaf" style={{ left: '8%', animationDuration: '18s' }}>🍃</span>
      <span className="leaf" style={{ left: '22%', animationDuration: '24s' }}>🍂</span>
      <span className="leaf" style={{ left: '45%', animationDuration: '20s' }}>🍃</span>
      <span className="leaf" style={{ left: '68%', animationDuration: '26s' }}>🍂</span>
      <span className="leaf" style={{ left: '85%', animationDuration: '22s' }}>🍃</span>

      {/* 🌲 App routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/select" element={<PetSelection />} />
        <Route path="/pet" element={<PetPage />} />
      </Routes>

    </PetProvider>
  );
}

export default App;
