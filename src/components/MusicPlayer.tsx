import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Loader2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { prefersReducedMotion } from '../utils/animationConfig';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

const BAR_COUNT = 28;
const VIDEO_VOLUME = 0.25;

export function MusicPlayer() {
  const tracks = PORTFOLIO.music.tracks;
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: BAR_COUNT }, (_, i) => 16 + ((i * 7) % 24))
  );

  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceConnectedRef = useRef<boolean>(false);
  const rafRef = useRef<number | null>(null);

  const currentTrack = tracks[trackIndex];

  // Keep F1 track video muted on initial load and capped at lower volume when unmuted
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = VIDEO_VOLUME;
    video.muted = isVideoMuted;
  }, [isVideoMuted]);

  const toggleVideoMute = () => {
    setIsVideoMuted((prev) => {
      const nextMuted = !prev;
      const video = videoRef.current;
      if (video) {
        video.volume = VIDEO_VOLUME;
        video.muted = nextMuted;
        if (!nextMuted && video.paused) {
          video.play().catch(() => {});
        }
      }
      return nextMuted;
    });
  };

  // Sync volume & mute to audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = isMuted ? 0 : volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  // Real-time Web Audio visualizer loop when playing
  useEffect(() => {
    const stopLoop = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    if (!isPlaying) {
      stopLoop();
      setBars(Array.from({ length: BAR_COUNT }, (_, i) => 14 + ((i * 11) % 22)));
      return;
    }

    if (prefersReducedMotion()) {
      setBars(Array.from({ length: BAR_COUNT }, (_, i) => 38 + ((i * 13) % 34)));
      return;
    }

    const dataArray = analyserRef.current
      ? new Uint8Array(analyserRef.current.frequencyBinCount)
      : null;

    let phase = 0;
    const renderBars = () => {
      if (analyserRef.current && dataArray) {
        analyserRef.current.getByteFrequencyData(dataArray);
        const step = Math.max(1, Math.floor(dataArray.length / BAR_COUNT));
        const nextBars = Array.from({ length: BAR_COUNT }, (_, i) => {
          const val = dataArray[i * step] ?? 0;
          return Math.max(12, Math.min(100, Math.round((val / 255) * 100)));
        });
        setBars(nextBars);
      } else {
        phase += 0.14;
        setBars(
          Array.from({ length: BAR_COUNT }, (_, i) => {
            const wave = Math.sin(phase + i * 0.45) * 0.5 + 0.5;
            return Math.round(18 + wave * 68);
          })
        );
      }
      rafRef.current = window.requestAnimationFrame(renderBars);
    };

    rafRef.current = window.requestAnimationFrame(renderBars);
    return stopLoop;
  }, [isPlaying]);

  // Clean up AudioContext on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const ensureAnalyser = () => {
    const audio = audioRef.current;
    if (!audio || sourceConnectedRef.current) return;
    try {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      const src = ctx.createMediaElementSource(audio);
      src.connect(analyser);
      analyser.connect(ctx.destination);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      sourceConnectedRef.current = true;
    } catch {
      // Fallback visualizer runs cleanly without Web Audio API
    }
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    setErrorMsg(null);
    ensureAnalyser();
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      await audioCtxRef.current.resume().catch(() => {});
    }

    try {
      setIsLoading(true);
      await audio.play();
      setIsPlaying(true);
    } catch {
      setErrorMsg('Unable to start audio playback. Verify the audio file is accessible.');
      setIsPlaying(false);
    } finally {
      setIsLoading(false);
    }
  };

  const selectTrack = (nextIdx: number, autoStart = false) => {
    const normalized = (nextIdx + tracks.length) % tracks.length;
    setTrackIndex(normalized);
    setCurrentTime(0);
    setDuration(0);
    setErrorMsg(null);
    setIsPlaying(false);

    if (autoStart) {
      window.setTimeout(async () => {
        const audio = audioRef.current;
        if (!audio) return;
        ensureAnalyser();
        if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
          await audioCtxRef.current.resume().catch(() => {});
        }
        try {
          setIsLoading(true);
          await audio.play();
          setIsPlaying(true);
        } catch {
          setErrorMsg('Unable to play selected track.');
        } finally {
          setIsLoading(false);
        }
      }, 60);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section id="music" className="portfolio-section portfolio-section--music">
      <div className="section-shell">
        <div className="section-header" data-reveal="header">
          <div className="section-header__meta">
            <span className="section-eyebrow">03 / BEYOND THE TRACK</span>
            <span className="section-telemetry-pill">NIGHT STINT AUDIO COCKPIT</span>
          </div>
          <h2 className="section-title">EVERY DRIVER HAS A RHYTHM.</h2>
          <p className="section-desc">
            Off the engineering grid, late-night focus runs on synthwave tempo and night-circuit energy.
          </p>
        </div>

        <div className="music-stage">
          {/* Left Side: F1 Night Track Video */}
          <div className="music-video-panel" data-reveal="card">
            <video
              ref={videoRef}
              src="/public_items/f1car.mp4"
              autoPlay
              loop
              muted={isVideoMuted}
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => {
                e.currentTarget.volume = VIDEO_VOLUME;
                e.currentTarget.muted = isVideoMuted;
              }}
              aria-label="Formula 1 car track video"
              className="music-video-panel__video"
            />
            <div className="music-video-panel__scrim" aria-hidden="true" />
            <div className="music-video-panel__hud">
              <span className="music-video-panel__badge">
                <span className="music-live-dot is-playing" />
                TRACK FEED // F1 MOTION
              </span>
              <div className="music-video-panel__actions">
                <button
                  type="button"
                  className={`music-video-panel__mute-btn ${!isVideoMuted ? 'is-unmuted' : ''}`}
                  onClick={toggleVideoMute}
                  aria-label={isVideoMuted ? 'Unmute track video' : 'Mute track video'}
                  aria-pressed={!isVideoMuted}
                >
                  {isVideoMuted ? (
                    <VolumeX size={14} aria-hidden="true" />
                  ) : (
                    <Volume2 size={14} aria-hidden="true" />
                  )}
                  <span>{isVideoMuted ? 'UNMUTE' : 'MUTE'}</span>
                </button>
                <span className="music-video-panel__num">#{PORTFOLIO.identity.raceNumber}</span>
              </div>
            </div>
            <div className="music-video-panel__caption">
              <span>NIGHT CIRCUIT VISUALS</span>
              <small>03 // BEYOND THE TRACK</small>
            </div>
          </div>

          {/* Right Side: Compact Night Stint Audio Cockpit */}
          <div className="music-cockpit" data-reveal="card">
            <audio
              ref={audioRef}
              src={encodeURI(currentTrack.src)}
              preload="metadata"
              onLoadStart={() => setIsLoading(true)}
              onLoadedMetadata={(e) => {
                setDuration(e.currentTarget.duration || 0);
                setIsLoading(false);
              }}
              onCanPlay={() => setIsLoading(false)}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onEnded={() => selectTrack(trackIndex + 1, true)}
              onError={() => {
                setIsLoading(false);
                setIsPlaying(false);
                setErrorMsg(`Audio asset failed to load: ${currentTrack.src}`);
              }}
            />

            {/* Top Compact Row: Album Cover + Track Header */}
            <div className="music-cockpit__top">
              <div className="music-artwork">
                <div className={`music-cover-frame ${isPlaying ? 'is-playing' : ''}`}>
                  <img
                    src={encodeURI(currentTrack.cover)}
                    alt={`${currentTrack.title} by ${currentTrack.artist} album cover`}
                    loading="lazy"
                    className={`music-cover-img ${
                      currentTrack.id === 'starboy' ? 'music-cover-img--starboy' : ''
                    }`}
                  />
                  <span className="music-cover-badge" aria-hidden="true">
                    #{PORTFOLIO.identity.raceNumber}
                  </span>
                </div>
              </div>

              <div className="music-console__header">
                <div className="music-console__identity">
                  <span className="music-console__label">NOW SELECTED</span>
                  <h3 className="music-console__title">{currentTrack.title}</h3>
                  <p className="music-console__artist">{currentTrack.artist}</p>
                  <div className="music-artwork__meta">
                    <span>{currentTrack.tag}</span>
                    <span>{currentTrack.bpmLabel}</span>
                  </div>
                </div>

                <div className="music-console__state">
                  <span className={`music-live-dot ${isPlaying ? 'is-playing' : ''}`} />
                  <span>{isLoading ? 'BUFFERING' : isPlaying ? 'ACTIVE' : 'STANDBY'}</span>
                </div>
              </div>
            </div>

            {/* Controls & Telemetry Visualizer */}
            <div className="music-console">

            {errorMsg && (
              <div className="music-error" role="alert">
                <AlertCircle size={16} aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Audio Spectrum Visualizer */}
            <div className="music-visualizer" aria-hidden="true">
              {bars.map((height, idx) => (
                <span
                  key={idx}
                  className={`music-visualizer__bar ${idx % 2 === 0 ? 'is-red' : 'is-blue'}`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>

            {/* Scrubber */}
            <div className="music-scrubber">
              <span className="music-time">{formatTime(currentTime)}</span>
              <div className="music-range-wrap">
                <div className="music-range-fill" style={{ width: `${progressPct}%` }} />
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={currentTime}
                  onChange={handleSeek}
                  aria-label="Seek playback position"
                  disabled={duration <= 0}
                  className="music-range"
                />
              </div>
              <span className="music-time">{formatTime(duration)}</span>
            </div>

            {/* Playback & Volume Controls */}
            <div className="music-controls-row">
              <div className="music-transport">
                <button
                  type="button"
                  className="music-icon-btn"
                  onClick={() => selectTrack(trackIndex - 1, isPlaying)}
                  aria-label="Previous track"
                >
                  <SkipBack size={18} />
                </button>

                <button
                  type="button"
                  className="music-play-btn"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause track' : 'Play track'}
                >
                  {isLoading ? (
                    <Loader2 size={20} className="spin" />
                  ) : isPlaying ? (
                    <Pause size={20} />
                  ) : (
                    <Play size={20} />
                  )}
                  <span>{isPlaying ? 'PAUSE' : 'PLAY TRACK'}</span>
                </button>

                <button
                  type="button"
                  className="music-icon-btn"
                  onClick={() => selectTrack(trackIndex + 1, isPlaying)}
                  aria-label="Next track"
                >
                  <SkipForward size={18} />
                </button>
              </div>

              <div className="music-volume">
                <button
                  type="button"
                  className="music-icon-btn"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                >
                  {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  aria-label="Volume level"
                  className="music-volume__slider"
                />
              </div>
            </div>

            {/* Supplied Track Selector */}
            <div className="music-tracklist" role="list" aria-label="Available tracks">
              {tracks.map((track, idx) => {
                const active = idx === trackIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    role="listitem"
                    className={`music-track-pill ${active ? 'is-active' : ''}`}
                    onClick={() => selectTrack(idx, isPlaying)}
                  >
                    <span className="music-track-pill__thumb-wrap" aria-hidden="true">
                      <img
                        src={encodeURI(track.cover)}
                        alt=""
                        loading="lazy"
                        className={`music-track-pill__thumb ${
                          track.id === 'starboy' ? 'music-cover-img--starboy' : ''
                        }`}
                      />
                    </span>
                    <span className="music-track-pill__idx">0{idx + 1}</span>
                    <span className="music-track-pill__info">
                      <strong>{track.title}</strong>
                      <small>{track.artist}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}

