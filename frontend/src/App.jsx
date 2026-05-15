import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Login from './pages/Login';

function Register() {
  return <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50"><h1 className="text-4xl font-extrabold text-agro-green mb-4">Register</h1><p className="text-gray-500 text-lg">Full registration page coming soon.</p></div>;
}

function Products() {
  return <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50"><h1 className="text-4xl font-extrabold text-agro-green mb-4">All Products</h1><p className="text-gray-500 text-lg">Full products page coming soon.</p></div>;
}

function Farmers() {
  return <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50"><h1 className="text-4xl font-extrabold text-agro-green mb-4">Our Farmers</h1><p className="text-gray-500 text-lg">Full farmers directory coming soon.</p></div>;
}

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/farmers" element={<Farmers />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
