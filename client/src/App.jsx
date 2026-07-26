import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import ResearcherDashboard from './pages/ResearcherDashboard';
import ParticipantFeed from './pages/ParticipantFeed';
import SurveyRedirect from './pages/SurveyRedirect';
import './App.css';

function App() {
  const [userId, setUserId] = useState(localStorage.getItem('userId'));

  useEffect(() => {
    if (userId) {
      localStorage.setItem('userId', userId);
    }
  }, [userId]);

  const handleLogout = () => {
    setUserId(null);
    localStorage.removeItem('userId');
  };

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={setUserId} />} />
      <Route path="/study/:studyId" element={<ParticipantFeed />} />
      <Route path="/survey-done/:sessionId" element={<SurveyRedirect />} />
      
      {userId ? (
        <Route path="/admin/*" element={<ResearcherDashboard userId={userId} onLogout={handleLogout} />} />
      ) : (
        <Route path="/admin/*" element={<Navigate to="/login" />} />
      )}
      
      <Route path="/" element={userId ? <Navigate to="/admin" /> : <Navigate to="/login" />} />
    </Routes>
  );
}

export default App;
