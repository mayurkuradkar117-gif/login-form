import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        {/* Redirect to dashboard if logged in, otherwise show login */}
        <Route 
          path="/" 
          element={!isLoggedIn ? <Login setLoggedIn={setIsLoggedIn} /> : <Navigate to="/dashboard" />} 
        />
        
        {/* Protected Dashboard route */}
        <Route 
          path="/dashboard" 
          element={isLoggedIn ? <Dashboard setLoggedIn={setIsLoggedIn} /> : <Navigate to="/" />} 
        />

        {/* Catch all - redirect to login */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
