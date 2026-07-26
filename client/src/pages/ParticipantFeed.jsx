import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ShortsPlayer from '../components/ShortsPlayer';
import ConsentScreen from '../components/ConsentScreen';
import './ParticipantFeed.css';

export default function ParticipantFeed() {
  const { studyId } = useParams();
  const navigate = useNavigate();
  const [study, setStudy] = useState(null);
  const [videos, setVideos] = useState([]);
  const [sessionId, setSessionId] = useState(null);
  const [consented, setConsented] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const heartbeatRef = useRef(null);
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
    fetchStudy();
  }, [studyId]);

  const fetchStudy = async () => {
    try {
      const { data } = await axios.get(`/api/studies/${studyId}`);
      setStudy(data);
      
      // Shuffle videos
      const shuffled = [...data.videos].sort(() => Math.random() - 0.5);
      setVideos(shuffled);
    } catch (err) {
      console.error('Failed to fetch study', err);
      alert('Study not found');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleConsent = async () => {
    try {
      const { data } = await axios.post(`/api/studies/${studyId}/sessions`);
      setSessionId(data.sessionId);
      setConsented(true);

      // Start heartbeat
      heartbeatRef.current = setInterval(async () => {
        if (data.sessionId) {
          await axios.post(`/api/sessions/${data.sessionId}/heartbeat`);
        }
      }, 15000);
    } catch (err) {
      console.error('Failed to create session', err);
    }
  };

  const handleVideoComplete = async (eventData) => {
    try {
      await axios.post(`/api/sessions/${sessionId}/events`, {
        videoId: videos[currentIndex].id,
        videoOrder: currentIndex,
        ...eventData
      });

      // Auto-advance to next video
      if (currentIndex < videos.length - 1) {
        advanceToNext();
      } else {
        // All videos completed, go to survey
        clearInterval(heartbeatRef.current);
        navigate(`/survey-done/${sessionId}?typeformUrl=${encodeURIComponent(study?.typeformUrl || '')}`);
      }
    } catch (err) {
      console.error('Failed to save event', err);
    }
  };

  const advanceToNext = () => {
    if (isTransitioning || currentIndex >= videos.length - 1) return;
    setIsTransitioning(true);
    setCurrentIndex(prev => prev + 1);
    setTimeout(() => setIsTransitioning(false), 400);
  };

  const advanceToPrev = () => {
    if (isTransitioning || currentIndex === 0) return;
    setIsTransitioning(true);
    setCurrentIndex(prev => prev - 1);
    setTimeout(() => setIsTransitioning(false), 400);
  };

  const jumpToVideo = (index) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 400);
  };

  // Scroll wheel handling (like YouTube Shorts)
  useEffect(() => {
    const handleWheel = (e) => {
      if (!consented || isTransitioning) return;
      
      // Debounce scroll
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      scrollTimeoutRef.current = setTimeout(() => {
        if (e.deltaY > 0 && currentIndex < videos.length - 1) {
          // Scroll down = next video
          advanceToNext();
        } else if (e.deltaY < 0 && currentIndex > 0) {
          // Scroll up = previous video
          advanceToPrev();
        }
      }, 100);
    };

    const handleKeyDown = (e) => {
      if (!consented || isTransitioning) return;
      if ((e.key === 'ArrowDown' || e.key === ' ') && currentIndex < videos.length - 1) {
        e.preventDefault();
        advanceToNext();
      } else if (e.key === 'ArrowUp' && currentIndex > 0) {
        e.preventDefault();
        advanceToPrev();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [consented, isTransitioning, currentIndex, videos.length]);

  useEffect(() => {
    return () => {
      if (heartbeatRef.current) clearInterval(heartbeatRef.current);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, []);

  if (loading) {
    return <div className="feed-container"><p>Loading study...</p></div>;
  }

  if (!consented) {
    return <ConsentScreen study={study} onConsent={handleConsent} />;
  }

  if (!videos.length) {
    return <div className="feed-container"><p>No videos in this study</p></div>;
  }

  return (
    <div className="shorts-feed-container">
      <div className="shorts-viewport">
        {videos.map((video, idx) => (
          <div
            key={video.id}
            className={`shorts-slide ${idx === currentIndex ? 'active' : ''} ${idx < currentIndex ? 'prev' : idx > currentIndex ? 'next' : ''}`}
          >
            <ShortsPlayer
              video={video}
              videoNumber={idx + 1}
              totalVideos={videos.length}
              isActive={idx === currentIndex}
              onComplete={handleVideoComplete}
              onNext={advanceToNext}
              onPrev={advanceToPrev}
            />
          </div>
        ))}
      </div>

      {/* Progress indicator */}
      <div className="shorts-progress">
        {videos.map((_, idx) => (
          <div
            key={idx}
            className={`progress-dot ${idx === currentIndex ? 'active' : ''} ${idx < currentIndex ? 'completed' : ''}`}
            onClick={() => jumpToVideo(idx)}
            title={`Go to video ${idx + 1}`}
          />
        ))}
      </div>

      {/* Scroll hint (first video only) */}
      {currentIndex === 0 && (
        <div className="scroll-hint">
          <div className="scroll-arrow">⬇</div>
          <span>Scroll or swipe up</span>
        </div>
      )}
    </div>
  );
}
