import { useRef, useEffect, useState } from 'react';
import './ShortsPlayer.css';

export default function ShortsPlayer({
  video,
  videoNumber,
  totalVideos,
  isActive,
  onComplete,
  onNext,
  onPrev
}) {
  const containerRef = useRef(null);
  const playerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [tracking, setTracking] = useState({
    enteredAt: new Date().toISOString(),
    playCount: 0,
    pauseCount: 0,
    replayCount: 0,
    muteToggleCount: 0,
    seekCount: 0,
    fullscreenCount: 0,
    watchedMs: 0,
    maxPctWatched: 0,
    minPctWatched: 100,
    avgPlaybackSpeed: 1,
    bufferingEvents: 0,
    interactionCount: 0,
    firstPlayTime: null,
    lastInteractionTime: Date.now(),
    startTime: Date.now()
  });
  const trackingIntervalRef = useRef(null);
  const lastTimeRef = useRef(0);
  const touchStartRef = useRef(null);

  // Initialize YouTube player
  useEffect(() => {
    let mounted = true;

    const initPlayerWithRetry = () => {
      if (!mounted) return;
      
      // Load YouTube API if not already loaded
      if (!window.YT) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

        window.onYouTubeIframeAPIReady = () => {
          if (mounted) {
            setTimeout(() => initPlayer(), 100);
          }
        };
      } else if (window.YT && window.YT.Player) {
        setTimeout(() => initPlayer(), 100);
      } else {
        // API loading but not ready, retry
        setTimeout(initPlayerWithRetry, 200);
      }
    };

    initPlayerWithRetry();

    return () => {
      mounted = false;
      // Destroy old player when component unmounts or video changes
      if (playerRef.current && playerRef.current.destroy) {
        try {
          playerRef.current.destroy();
        } catch (e) {
          // Ignore destroy errors
        }
        playerRef.current = null;
      }
      
      if (trackingIntervalRef.current) {
        clearInterval(trackingIntervalRef.current);
        trackingIntervalRef.current = null;
      }
    };
  }, [video.youtubeVideoId]);

  const initPlayer = () => {
    // Don't reinitialize if player already exists for same video
    if (playerRef.current && playerRef.current.getVideoData) {
      try {
        const currentVideoId = playerRef.current.getVideoData().video_id;
        if (currentVideoId === video.youtubeVideoId) {
          return; // Already showing correct video
        }
        playerRef.current.loadVideoById(video.youtubeVideoId);
        return;
      } catch (e) {
        // If loadVideoById fails, destroy and recreate
        try {
          playerRef.current.destroy();
        } catch (de) {
          // Ignore
        }
        playerRef.current = null;
      }
    }

    if (!containerRef.current || !window.YT || !window.YT.Player) return;

    try {
      const playerElement = document.createElement('div');
      containerRef.current.innerHTML = '';
      containerRef.current.appendChild(playerElement);

      playerRef.current = new window.YT.Player(playerElement, {
        height: '100%',
        width: '100%',
        videoId: video.youtubeVideoId,
        playerVars: {
          autoplay: 0,
          controls: 1,
          modestbranding: 1,
          rel: 0,
          fs: 1,
          iv_load_policy: 3,
          playsinline: 1,
          showinfo: 0,
          disablekb: 0
        },
        events: {
          onReady: onPlayerReady,
          onStateChange: onPlayerStateChange,
          onError: onPlayerError
        }
      });
    } catch (e) {
      console.error('Failed to init player:', e);
    }
  };

  const onPlayerReady = () => {
    if (isActive && playerRef.current) {
      try {
        playerRef.current.playVideo();
        setIsPlaying(true);
        startTrackingWatch();
      } catch (e) {
        console.error('Auto-play failed:', e);
      }
    }
  };

  const onPlayerStateChange = (event) => {
    const { data } = event;
    const now = Date.now();

    if (data === window.YT.PlayerState.PLAYING) {
      setTracking(t => {
        const firstPlay = t.firstPlayTime === null ? now : t.firstPlayTime;
        return {
          ...t,
          playCount: t.playCount + 1,
          firstPlayTime: firstPlay,
          lastInteractionTime: now,
          interactionCount: t.interactionCount + 1
        };
      });
      setIsPlaying(true);
      startTrackingWatch();
    } else if (data === window.YT.PlayerState.PAUSED) {
      setTracking(t => ({
        ...t,
        pauseCount: t.pauseCount + 1,
        lastInteractionTime: now,
        interactionCount: t.interactionCount + 1
      }));
      setIsPlaying(false);
      stopTrackingWatch();
    } else if (data === window.YT.PlayerState.ENDED) {
      stopTrackingWatch();
      handleVideoEnd('completed');
    } else if (data === window.YT.PlayerState.BUFFERING) {
      setTracking(t => ({
        ...t,
        bufferingEvents: t.bufferingEvents + 1
      }));
    }

    // Check for seeking
    if (playerRef.current) {
      try {
        const currentTime = playerRef.current.getCurrentTime();
        if (Math.abs(currentTime - lastTimeRef.current) > 2) {
          setTracking(t => ({
            ...t,
            seekCount: t.seekCount + 1,
            lastInteractionTime: now,
            interactionCount: t.interactionCount + 1
          }));
        }
        lastTimeRef.current = currentTime;
      } catch (e) {
        // Ignore
      }
    }
  };

  const onPlayerError = (event) => {
    console.error('YouTube player error:', event.data);
    if (event.data === 2) {
      console.warn('Invalid video ID');
    } else if (event.data === 5) {
      console.warn('HTML5 player error');
    } else if (event.data === 100) {
      console.warn('Video not found');
    } else if (event.data === 101 || event.data === 150) {
      console.warn('Video is blocked');
    }
  };

  const startTrackingWatch = () => {
    if (trackingIntervalRef.current) return;

    trackingIntervalRef.current = setInterval(() => {
      if (playerRef.current) {
        try {
          const time = playerRef.current.getCurrentTime();
          const duration = playerRef.current.getDuration();

          if (duration > 0) {
            const pctWatched = (time / duration) * 100;
            setTracking(t => ({
              ...t,
              watchedMs: t.watchedMs + 100,
              maxPctWatched: Math.max(t.maxPctWatched, pctWatched),
              minPctWatched: Math.min(t.minPctWatched, pctWatched)
            }));
            lastTimeRef.current = time;
          }
        } catch (e) {
          // Ignore tracking errors
        }
      }
    }, 100);
  };

  const stopTrackingWatch = () => {
    if (trackingIntervalRef.current) {
      clearInterval(trackingIntervalRef.current);
      trackingIntervalRef.current = null;
    }
  };

  const handleVideoEnd = (reason = 'completed') => {
    try {
      const duration = playerRef.current?.getDuration?.() || 0;
      const currentTime = playerRef.current?.getCurrentTime?.() || 0;
      const pctWatched = duration > 0 ? Math.min(100, (tracking.watchedMs / (duration * 1000)) * 100) : 0;
      const dwellMs = Date.now() - tracking.startTime;
      const completionRate = duration > 0 ? (currentTime / duration) * 100 : 0;
      const timeToFirstPlay = tracking.firstPlayTime ? tracking.firstPlayTime - tracking.startTime : null;
      const engagementScore = tracking.interactionCount / Math.max(1, dwellMs / 1000); // interactions per second

      onComplete({
        dwellMs,
        watchedMs: tracking.watchedMs,
        maxPctWatched: pctWatched,
        minPctWatched: tracking.minPctWatched === 100 ? 0 : tracking.minPctWatched,
        completionRate,
        playCount: tracking.playCount,
        pauseCount: tracking.pauseCount,
        replayCount: tracking.replayCount,
        seekCount: tracking.seekCount,
        muteToggleCount: tracking.muteToggleCount,
        fullscreenCount: tracking.fullscreenCount,
        bufferingEvents: tracking.bufferingEvents,
        interactionCount: tracking.interactionCount,
        timeToFirstPlay,
        engagementScore,
        avgPlaybackSpeed: tracking.avgPlaybackSpeed,
        exitReason: reason,
        videoDuration: duration,
        finalPosition: currentTime
      });
    } catch (e) {
      console.error('Error on video end:', e);
      onComplete({
        dwellMs: Date.now() - tracking.startTime,
        watchedMs: tracking.watchedMs,
        maxPctWatched: tracking.maxPctWatched,
        minPctWatched: tracking.minPctWatched === 100 ? 0 : tracking.minPctWatched,
        playCount: tracking.playCount,
        pauseCount: tracking.pauseCount,
        replayCount: tracking.replayCount,
        seekCount: tracking.seekCount,
        muteToggleCount: tracking.muteToggleCount,
        fullscreenCount: tracking.fullscreenCount,
        bufferingEvents: tracking.bufferingEvents,
        interactionCount: tracking.interactionCount,
        exitReason: reason
      });
    }
  };

  // Auto-play when activated
  useEffect(() => {
    if (!playerRef.current) return;

    try {
      if (isActive) {
        playerRef.current.playVideo();
        setIsPlaying(true);
        startTrackingWatch();
      } else {
        playerRef.current.pauseVideo();
        setIsPlaying(false);
        stopTrackingWatch();
      }
    } catch (e) {
      console.error('Error toggling play state:', e);
    }
  }, [isActive]);

  // Touch swipe handling
  const handleTouchStart = (e) => {
    touchStartRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current) return;
    const touchEnd = e.changedTouches[0].clientY;
    const diff = touchStartRef.current - touchEnd;

    // Swipe up = next (diff > 0)
    // Swipe down = prev (diff < 0)
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        onNext();
      } else {
        onPrev();
      }
    }
    touchStartRef.current = null;
  };

  // Track mute toggles
  const handleMuteToggle = () => {
    if (!playerRef.current) return;
    try {
      if (isMuted) {
        playerRef.current.unMute();
      } else {
        playerRef.current.mute();
      }
      setIsMuted(!isMuted);
      setTracking(t => ({
        ...t,
        muteToggleCount: t.muteToggleCount + 1,
        interactionCount: t.interactionCount + 1,
        lastInteractionTime: Date.now()
      }));
    } catch (e) {
      console.error('Error toggling mute:', e);
    }
  };

  return (
    <div
      className="shorts-player"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* YouTube Player Container */}
      <div ref={containerRef} className="yt-player-container"></div>

      {/* Overlay for navigation and info */}
      <div className="shorts-overlay">
        {/* Top left: Video info */}
        <div className="shorts-top-left">
          <span className={`type-badge ${video.type}`}>
            {video.type.toUpperCase()}
          </span>
          <span className="video-counter">{videoNumber} / {totalVideos}</span>
        </div>

        {/* Bottom: Instructions */}
        <div className="shorts-bottom-info">
          <p>↕ Scroll or swipe to navigate • {isMuted ? '🔇' : '🔊'}</p>
        </div>

        {/* Navigation buttons */}
        <div className="nav-buttons">
          {videoNumber > 1 && (
            <button className="nav-btn prev-btn" onClick={onPrev} title="Previous (↑)">
              ▲ Prev
            </button>
          )}

          <button className="nav-btn next-btn" onClick={onNext} title="Next (↓)">
            Next ▼
          </button>

          <button className="nav-btn mute-btn" onClick={handleMuteToggle} title="Toggle Mute">
            {isMuted ? '🔇' : '🔊'}
          </button>
        </div>
      </div>
    </div>
  );
}
