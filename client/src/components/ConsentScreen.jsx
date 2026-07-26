import './ConsentScreen.css';

export default function ConsentScreen({ study, onConsent }) {
  return (
    <div className="consent-container">
      <div className="consent-card">
        <h1>Informed Consent</h1>
        
        <div className="consent-body">
          {study?.consentText ? (
            <div>{study.consentText}</div>
          ) : (
            <>
              <h3>Study Information</h3>
              <p>
                You are being asked to participate in a research study on attention and content engagement.
              </p>

              <h3>What You Will Do</h3>
              <p>
                You will watch a series of short videos in a feed format. Your viewing behavior will be recorded,
                including how long you watch each video, whether you pause/resume, and when you skip.
              </p>

              <h3>Data Collection</h3>
              <p>
                We will collect behavioral data about your viewing patterns. No personal identifying information
                (name, email, etc.) is collected unless you provide it in the optional survey.
              </p>

              <h3>Privacy</h3>
              <p>
                Your data is anonymous and identified only by a session ID. All data will be securely stored and
                used only for research purposes.
              </p>

              <h3>Your Rights</h3>
              <p>
                Participation is completely voluntary. You can stop at any time by closing this page or skipping videos.
              </p>

              <h3>Questions?</h3>
              <p>
                Contact the research team if you have any concerns about this study.
              </p>
            </>
          )}
        </div>

        <div className="consent-actions">
          <button className="primary" onClick={onConsent}>
            I Consent & Wish to Participate
          </button>
          <p className="text-sm">By clicking above, you confirm you understand and agree to participate.</p>
        </div>
      </div>
    </div>
  );
}
