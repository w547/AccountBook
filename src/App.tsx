import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';
import Stats from '@/pages/Stats';
import Categories from '@/pages/Categories';
import Navbar from '@/components/Navbar';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 pb-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/categories" element={<Categories />} />
        </Routes>
        <Navbar />
      </div>
    </Router>
  );
}
