import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import StudyList from '../components/StudyList';
import CreateStudy from '../components/CreateStudy';
import './ResearcherDashboard.css';

export default function ResearcherDashboard({ userId, onLogout }) {
  const [studies, setStudies] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudies();
  }, []);

  const fetchStudies = async () => {
    try {
      const { data } = await axios.get('/api/studies', { params: { userId } });
      setStudies(data);
    } catch (err) {
      console.error('Failed to fetch studies', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStudyCreated = (study) => {
    setStudies([study, ...studies]);
    setShowCreate(false);
  };

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h1>REELPULSE</h1>
          <p>Research Platform</p>
        </div>
        <div className="dashboard-toolbar">
          <button onClick={onLogout} className="danger">Logout</button>
        </div>
      </div>

      <div className="dashboard-content">
        {!showCreate ? (
          <>
            <div className="dashboard-top">
              <h2>Studies</h2>
              <button className="primary" onClick={() => setShowCreate(true)}>
                + New Study
              </button>
            </div>
            {loading ? (
              <p className="text-secondary">Loading...</p>
            ) : studies.length === 0 ? (
              <div className="card text-center">
                <p>No studies yet. Create one to get started.</p>
              </div>
            ) : (
              <StudyList studies={studies} userId={userId} onRefresh={fetchStudies} />
            )}
          </>
        ) : (
          <CreateStudy userId={userId} onCreated={handleStudyCreated} onCancel={() => setShowCreate(false)} />
        )}
      </div>
    </div>
  );
}
