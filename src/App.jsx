// src/App.jsx

// --- 1. Imports ---
import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
// Ensure AuthProvider is imported BEFORE Navbar, as Navbar might use AuthContext
import { AuthProvider } from "./context/AuthContext"; 
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Drivers from './pages/Drivers';
import Constructors from './pages/Constructors';
import Circuits from './pages/Circuits';
import Fixtures from './pages/Fixtures';
import Standings from './pages/Standings';
import History from './pages/History';
import RaceDetails from './pages/RaceDetails';
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";     
import Dashboard from './components/Dashboard';


// --- 2. CSS Imports ---
import './App.css';
import './components/Navbar.css';

// --- 3. Main App Component ---
function App() {
  return (
    <Router>
      <AuthProvider>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/constructors" element={<Constructors />} />
            <Route path="/circuits" element={<Circuits />} />
            <Route path="/fixtures" element={<Fixtures />} />
            <Route path="/standings" element={<Standings />} />
            <Route path="/history" element={<History />} />
            <Route path="/race/:year/:round" element={<RaceDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} /> 
          </Routes>
        </main>
        <Footer />
      </AuthProvider>
    </Router>
  );
}

export default App;