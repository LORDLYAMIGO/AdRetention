import { useState } from 'react';
import axios from 'axios';
import './StudyList.css';

export default function StudyList({ studies, userId, onRefresh }) {
  const [expandedId, setExpandedId] = useState(null);
  const [exporting, setExporting] = useState(null);

  const handleExport = async (studyId) => {
    setExporting(studyId);
    try {
      const { data } = await axios.get(`/api/studies/${studyId}/export`);
      const json = JSON.stringify(data, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `study-${studyId}-data.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert('Failed to export data');
    } finally {
      setExporting(null);
    }
  };

  return (
    <div className="study-list">
      {studies.map((study) => (
        <div key={study.id} className="study-card">
          <div className="study-header" onClick={() => setExpandedId(expandedId === study.id ? null : study.id)}>
            <div>
              <h3>{study.name}</h3>
              <p className="text-sm">Created {new Date(study.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="study-meta">
              <span className="badge-count">{study.videos?.length || 0} videos</span>
              <span>{expandedId === study.id ? '▼' : '▶'}</span>
            </div>
          </div>

          {expandedId === study.id && (
            <div className="study-details">
              <div className="study-actions">
                <div>
                  <label>Participant Link:</label>
                  <div className="link-box">
                    <code>{window.location.origin}/study/{study.id}</code>
                    <button
                      type="button"
                      className="copy-btn"
                      onClick={() => {
                        navigator.clipboard.writeText(`${window.location.origin}/study/${study.id}`);
                        alert('Link copied!');
                      }}
                    >
                      📋 Copy
                    </button>
                  </div>
                </div>
              </div>

              {study.typeformUrl && (
                <div className="study-section">
                  <label>Typeform URL:</label>
                  <code>{study.typeformUrl}</code>
                </div>
              )}

              <div className="study-section">
                <label>Videos ({study.videos?.length || 0}):</label>
                <div className="video-list">
                  {study.videos?.map((video, idx) => (
                    <div key={video.id} className="video-item">
                      <span className="video-number">{idx + 1}</span>
                      <span className={`video-badge ${video.type}`}>{video.type}</span>
                      <code>{video.youtubeVideoId}</code>
                    </div>
                  ))}
                </div>
              </div>

              <div className="study-footer">
                <button
                  className="primary"
                  onClick={() => handleExport(study.id)}
                  disabled={exporting === study.id}
                >
                  {exporting === study.id ? 'Exporting...' : '⬇️ Export Data'}
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
