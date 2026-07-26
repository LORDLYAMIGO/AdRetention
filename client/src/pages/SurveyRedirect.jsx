import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import './SurveyRedirect.css';

export default function SurveyRedirect() {
  const [searchParams] = useSearchParams();
  const typeformUrl = searchParams.get('typeformUrl');

  useEffect(() => {
    if (typeformUrl) {
      // Redirect to Typeform with sessionId as query param
      const sessionId = window.location.pathname.split('/').pop();
      const url = new URL(typeformUrl);
      url.searchParams.set('session_id', sessionId);
      window.location.href = url.toString();
    }
  }, [typeformUrl]);

  return (
    <div className="survey-container">
      <div className="survey-card">
        <h1>Thank you!</h1>
        <p>We're redirecting you to a quick survey...</p>
        <div className="spinner"></div>
        
        {typeformUrl && (
          <p className="text-sm" style={{ marginTop: '20px' }}>
            If you're not redirected automatically, <a href="#">click here</a>.
          </p>
        )}
        
        {!typeformUrl && (
          <p>No survey configured for this study.</p>
        )}
      </div>
    </div>
  );
}
