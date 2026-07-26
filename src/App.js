import './App.css';
import Header from './components/Header';
import SelectOfMap from './components/SelectOfMap';
import ParcelDetail from "./pages/ParcelDetail";
// import Footer from "./components/Footer.jsx";
import ChunkedMapExample from './components/ChunkedMapExample';
import EnhancedMapDemo from './components/EnhancedMapDemo';
import LoadingOverlayDemo from './components/LoadingOverlayDemo';
import LiveLoadingDemo from './components/LiveLoadingDemo';
import SmartLoadingDemo from './components/SmartLoadingDemo';
import FeedbackTest from './components/FeedbackTest';
// import tailwindcss from '@tailwindcss/vite';
// import RzaHeader from './components/HF/Header.tsx';
// import RzaHeaderDrop from './components/HF/DropdownMenu.js';
// import RzaHeaderSocials from './components/HF/Socials.js';
// import RezaFooter from './components/HF/Footer.js';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';

// window.addEventListener("resize", () => {
//   window.location.reload();
// });

// window.addEventListener("orientationchange", () => {
//   window.location.reload();
// });


function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        {/* <RzaHeader /> */}
        <Routes>
          <Route path="/" element={
            <>
              <SelectOfMap />
            </>
          } />

          <Route path="/parcel/:id" element={<ParcelDetail />} />
          <Route path="/chunked-map" element={<ChunkedMapExample />} />
          <Route path="/enhanced-map" element={<EnhancedMapDemo />} />
          <Route path="/loading-demo" element={<LoadingOverlayDemo />} />
          <Route path="/live-loading" element={<LiveLoadingDemo />} />
          <Route path="/smart-loading" element={<SmartLoadingDemo />} />
          <Route path="/feedback-test" element={<FeedbackTest />} />

        </Routes>

      </div>
    </Router>
  );
}

export default App;