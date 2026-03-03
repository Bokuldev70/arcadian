import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import PetWellness from './pages/PetWellness';
import HealthWellness from './pages/HealthWellness';
import Facilities from './pages/Facilities';
import Distributors from './pages/Distributors';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="pet-wellness" element={<PetWellness />} />
          <Route path="health-wellness" element={<HealthWellness />} />
          <Route path="facilities" element={<Facilities />} />
          <Route path="distributors" element={<Distributors />} />
          <Route path="contact" element={<Contact />} />
          {/* Footer pages can be simple placeholders for now */}
          <Route path="about" element={<div className="p-12 text-center">About Arcadian Secret</div>} />
          <Route path="about-alexpant" element={<div className="p-12 text-center">About Alexpant Ltd</div>} />
          <Route path="privacy" element={<div className="p-12 text-center">Privacy Policy</div>} />
          <Route path="terms" element={<div className="p-12 text-center">Terms & Cookies</div>} />
          <Route path="accessibility" element={<div className="p-12 text-center">Accessibility Statement</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
