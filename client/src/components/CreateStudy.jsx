import { useState } from 'react';
import axios from 'axios';
import './CreateStudy.css';

export default function CreateStudy({ userId, onCreated, onCancel }) {
  const [name, setName] = useState('');
  const [consentText, setConsentText] = useState('');
  const [typeformUrl, setTypeformUrl] = useState('');
  const [shortsLinks, setShortsLinks] = useState('');
  const [adLinks, setAdLinks] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Create study
      const studyRes = await axios.post('/api/studies', {
        userId,
        name,
        consentText,
        typeformUrl
      });

      const studyId = studyRes.data.id;

      // Parse and add shorts videos
      if (shortsLinks.trim()) {
        const links = shortsLinks
          .split('\n')
          .map(l => l.trim())
          .filter(l => l.length > 0);

        if (links.length > 0) {
          await axios.post(`/api/studies/${studyId}/videos`, {
            links,
            type: 'organic'
          });
        }
      }

      // Parse and add ad videos
      if (adLinks.trim()) {
        const links = adLinks
          .split('\n')
          .map(l => l.trim())
          .filter(l => l.length > 0);

        if (links.length > 0) {
          await axios.post(`/api/studies/${studyId}/videos`, {
            links,
            type: 'ad'
          });
        }
      }

      onCreated(studyRes.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create study');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-study-container">
      <div className="create-study-card">
        <h2>Create New Study</h2>
        
        <form onSubmit={handleSubmit}>
          {/* Study info section */}
          <div className="form-section">
            <h4>Study Information</h4>

            <div className="form-group">
              <label>Study Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ad Attention Test - July 2026"
                required
              />
            </div>

            <div className="form-group">
              <label>Consent Text (Optional)</label>
              <textarea
                value={consentText}
                onChange={(e) => setConsentText(e.target.value)}
                placeholder="Custom consent message... leave blank for default"
              ></textarea>
            </div>

            <div className="form-group">
              <label>Typeform Survey URL (Optional)</label>
              <input
                type="url"
                value={typeformUrl}
                onChange={(e) => setTypeformUrl(e.target.value)}
                placeholder="https://form.typeform.com/to/..."
              />
            </div>
          </div>

          {/* Videos section */}
          <div className="form-section">
            <h4>Video Content</h4>

            {/* Organic Shorts */}
            <div className="form-group">
              <label>YouTube Shorts Links (Organic Content)</label>
              <textarea
                value={shortsLinks}
                onChange={(e) => setShortsLinks(e.target.value)}
                placeholder={
                  'Paste YouTube Shorts links, one per line:\n\n' +
                  'https://youtube.com/shorts/dQw4w9WgXcQ\n' +
                  'https://youtu.be/jNQXAC9IVRw\n' +
                  'dQw4w9WgXcQ'
                }
              ></textarea>
              <div className="form-hint">
                <span className="hint-badge organic">Organic</span>
                <span>YouTube Shorts, regular content, one URL per line</span>
              </div>
            </div>

            {/* Ad Links */}
            <div className="form-group">
              <label>YouTube Ad Links</label>
              <textarea
                value={adLinks}
                onChange={(e) => setAdLinks(e.target.value)}
                placeholder={
                  'Paste YouTube ad links, one per line:\n\n' +
                  'https://youtube.com/shorts/xyzABC123\n' +
                  'https://youtu.be/defGHI456\n' +
                  'jklMNO789'
                }
              ></textarea>
              <div className="form-hint">
                <span className="hint-badge ad">Ad</span>
                <span>Advertisement content, one URL per line</span>
              </div>
            </div>
          </div>

          {error && <div className="error">{error}</div>}

          <div className="form-actions">
            <button type="submit" className="primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Study'}
            </button>
            <button type="button" className="secondary" onClick={onCancel} disabled={loading}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
