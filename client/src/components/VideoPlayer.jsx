import { useRef, useEffect, useState } from 'react';
import './VideoPlayer.css';

export default function VideoPlayer({ video, videoNumber, totalVideos, onComplete, onSkip }) {
  const playerRef = useRef(null);
  const [playerReady, setPlayerReady] = useState(false);
  const [tracking, setTracking] = useState({
    enteredAt: new Date().toISOString(),
    playCount: 0,
    pauseCount: 0,
    replayCount: 0,
    muteToggleCount: 0,
    watchedMs: 0,
    maxPctWatched: 0,
    lastPlayTime: 0
  });
  const [touchStart, setTouchStart] = useState(null);

  useEffect(() => {
    // Load YouTube IFrame API
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(tag);

      window.onYouTubeIframeAPIReady = initPlayer;
    } else {
      initPlayer();
    }

    return () => {
      if (window.player) {
        try {
          window.player.destroy();
        } catch (e) {}
      }
    };
  }, []);

  const initPlayer = () => {
    if (playerRef.current && !window.player) {
      window.player = new window.YT.Player(playerRef.current, {
        height: '100%',
        width: '100%',
        videoId: video.youtubeVideoId,
        playerVars: {
          autoplay: 0,
          controls: 1,
          modestbranding: 1,
          rel: 0
        },
        events: {
          onReady: onPlayerReady,
          onStateChange: onPlayerStateChange,
          onError: onPlayerError
        }
      });
    }
  };

  const onPlayerReady = () => {
    setPlayerReady(true);
  };

  const onPlayerStateChange = (event) => {
    const { data } = event;
    // 0 = ended, 1 = playing, 2 = paused, 3 = buffering, 5 = cued
    
    if (data === window.YT.PlayerState.PLAYING) {
      setTracking(t => ({ ...t, playCount: t.playCount + 1 }));
    } else if (data === window.YT.PlayerState.PAUSED) {
      setTracking(t => ({ ...t, pauseCount: t.pauseCount + 1 }));
    } else if (data === window.YT.PlayerState.ENDED) {
      handleVideoEnd('completed');
    }
  };

  const onPlayerError = (event) => {
    console.error('YouTube player error:', event);
  };

  const handleVideoEnd = (reason = 'completed') => {
    const duration = window.player?.getDuration?.() || 0;
    const pctWatched = duration > 0 ? Math.min(100, (tracking.watchedMs / (duration * 1000)) * 100) : 0;

    onComplete({
      dwellMs: new Date().getTime() - new Date(tracking.enteredAt).getTime(),
      watchedMs: tracking.watchedMs,
      maxPctWatched: pctWatched,
      playCount: tracking.playCount,
      pauseCount: tracking.pauseCount,
      replayCount: tracking.replayCount,
      muteToggleCount: tracking.muteToggleCount,
      exitReason: reason
    });
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientY);
  };

  const handleTouchEnd = (e) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientY;
    const diff = touchStart - touchEnd;

    // Swipe up = skip
    if (diff > 50) {
      handleVideoEnd('skipped');
      onSkip();
    }
    setTouchStart(null);
  };

  return (
    <div
      className="player-container"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div ref={playerRef} className="youtube-player"></div>
      
      <div className="player-overlay">
        <div className="video-label">
          <span className="badge" style={{ background: video.type === 'ad' ? '#fca5a5' : '#a7f3d0' }}>
            {video.type.toUpperCase()}
          </span>
          <span className="counter">{videoNumber} / {totalVideos}</span>
        </div>

        <div className="player-actions">
          <button onClick={() => handleVideoEnd('skipped')} className="skip-btn">
            ⬆ Swipe up to skip
          </button>
        </div>
      </div>
    </div>
  );
}
