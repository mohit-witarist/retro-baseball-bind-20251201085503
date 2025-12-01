import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MainMenu from './pages/MainMenu';
import GamePage from './pages/GamePage';
import ModeSelect from './pages/ModeSelect';
import Instructions from './pages/Instructions';

export default function App() {
  return (
    <>
      <div className="crt-overlay" />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<MainMenu />} />
          <Route path="/mode-select" element={<ModeSelect />} />
          <Route path="/game" element={<GamePage />} />
          <Route path="/instructions" element={<Instructions />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}
