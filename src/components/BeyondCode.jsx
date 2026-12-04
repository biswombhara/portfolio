import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  Clapperboard,
  Film,
  Tv,
  Disc3,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Sparkles,
  ExternalLink,
  Music,
  BookOpen,
  Palette,
  Cpu,
  Compass,
  MessageSquare
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import '../styles/beyondCode.css';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Entertainment', icon: <Sparkles size={15} /> },
  { id: 'cinema', label: 'Movies & Series', icon: <Film size={15} /> },
  { id: 'music', label: 'Music Playlist', icon: <Music size={15} /> },
  { id: 'hobbies', label: 'Off-Duty Picks', icon: <Compass size={15} /> }
];

// Gentle chord progressions (Hz) for built-in Web Audio ambient preview mode
const SYNTH_PROGRESSIONS = [
  // Track 0: Warm Synthwave (Am - F - C - G)
  [
    [220.0, 261.63, 329.63],
    [174.61, 220.0, 261.63],
    [261.63, 329.63, 392.0],
    [196.0, 246.94, 293.66]
  ],
  // Track 1: Cinematic Arpeggio Feel (Dm - Bb - F - C)
  [
    [293.66, 349.23, 440.0],
    [233.08, 293.66, 349.23],
    [174.61, 261.63, 349.23],
    [261.63, 329.63, 392.0]
  ],
  // Track 2: Upbeat Synth-Pop (Fm - C# - G# - Eb)
  [
    [174.61, 207.65, 261.63],
    [277.18, 349.23, 415.3],
    [207.65, 261.63, 311.13],
    [311.13, 392.0, 466.16]
  ],
  // Track 3: Acoustic / Soulful Pad (Em - C - G - D)
  [
    [164.81, 246.94, 329.63],
    [261.63, 329.63, 392.0],
    [196.0, 293.66, 392.0],
    [293.66, 369.99, 440.0]
  ]
];

function getInterestIcon(category = '') {
  const normalized = category.toLowerCase();
  if (normalized.includes('creative') || normalized.includes('design')) return <Palette size={18} />;
  if (normalized.includes('read') || normalized.includes('book')) return <BookOpen size={18} />;
  if (normalized.includes('tech') || normalized.includes('ai')) return <Cpu size={18} />;
  return <Compass size={18} />;
}

function getEmbedInfo(url = '') {
  if (!url) return null;

  const spotifyMatch = url.match(/open\.spotify\.com\/(track|album|playlist|episode)\/([a-zA-Z0-9]+)/);
  if (spotifyMatch) {
    return {
      type: 'spotify',
      embedUrl: `https://open.spotify.com/embed/${spotifyMatch[1]}/${spotifyMatch[2]}?utm_source=generator&theme=0`
    };
  }

  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|music\.youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
  if (ytMatch) {
    return {
      type: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`
    };
  }

  return null;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function BeyondCode({ onBack, onOpenContact }) {
  const { beyondCode } = portfolioData;
  const [filter, setFilter] = useState('all');
  const [selectedTrackIdx, setSelectedTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(32);
  const [audioError, setAudioError] = useState('');

  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const masterGainRef = useRef(null);
  const synthTimerRef = useRef(null);
  const progressTimerRef = useRef(null);

  const watchlist = beyondCode?.watchlist || [];
  const playlist = beyondCode?.playlist || [];
  const interests = beyondCode?.interests || [];
  const activeTrack = playlist[selectedTrackIdx] || playlist[0];

  const embedInfo = activeTrack ? getEmbedInfo(activeTrack.url) : null;
  const hasDirectAudio = Boolean(activeTrack?.audioUrl);
  const isSynthMode = Boolean(activeTrack && !hasDirectAudio && !embedInfo);

  const stopSynth = useCallback(() => {
    if (synthTimerRef.current) {
      clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
    if (progressTimerRef.current) {
      clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend().catch(() => {});
    }
  }, []);

  const playChord = useCallback((freqs) => {
    const ctx = audioCtxRef.current;
    const masterGain = masterGainRef.current;
    if (!ctx || !masterGain || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const filterNode = ctx.createBiquadFilter();
      const noteGain = ctx.createGain();

      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);

      filterNode.type = 'lowpass';
      filterNode.frequency.setValueAtTime(950, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.28, now + 0.35);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

      osc.connect(filterNode);
      filterNode.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(now);
      osc.stop(now + 1.9);
    });
  }, []);

  // Cleanup everything on unmount
  useEffect(() => {
    return () => {
      stopSynth();
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, [stopSynth]);

  // Sync mute state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(isMuted ? 0 : 0.14, audioCtxRef.current.currentTime, 0.05);
    }
  }, [isMuted]);

  // Drive playback for HTML5 <audio> OR Web Audio ambient synth
  useEffect(() => {
    setAudioError('');

    if (!activeTrack || embedInfo) {
      stopSynth();
      if (audioRef.current) audioRef.current.pause();
      return;
    }

    if (hasDirectAudio) {
      stopSynth();
      const el = audioRef.current;
      if (!el) return;

      if (isPlaying) {
        el.play().catch(() => {
          setIsPlaying(false);
          setAudioError('Could not start audio file. Check the audioUrl path in portfolioData.js.');
        });
      } else {
        el.pause();
      }
      return;
    }

    // Ambient synth mode
    if (!isPlaying) {
      stopSynth();
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      setAudioError('Web Audio API is not supported in this browser.');
      setIsPlaying(false);
      return;
    }

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
      masterGainRef.current = audioCtxRef.current.createGain();
      masterGainRef.current.gain.value = isMuted ? 0 : 0.14;
      masterGainRef.current.connect(audioCtxRef.current.destination);
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }

    const progression = SYNTH_PROGRESSIONS[selectedTrackIdx % SYNTH_PROGRESSIONS.length];
    let step = 0;

    setDuration(32);
    playChord(progression[0]);
    step = 1;

    synthTimerRef.current = setInterval(() => {
      playChord(progression[step % progression.length]);
      step += 1;
    }, 1800);

    progressTimerRef.current = setInterval(() => {
      setCurrentTime((prev) => (prev + 1 >= 32 ? 0 : prev + 1));
    }, 1000);

    return () => {
      stopSynth();
    };
  }, [activeTrack, selectedTrackIdx, isPlaying, hasDirectAudio, embedInfo, isMuted, playChord, stopSynth]);

  if (!beyondCode) return null;

  const showCinema = filter === 'all' || filter === 'cinema';
  const showMusic = filter === 'all' || filter === 'music';
  const showHobbies = filter === 'all' || filter === 'hobbies';

  const handleSelectTrack = (idx) => {
    setSelectedTrackIdx(idx);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handlePrevTrack = () => {
    if (playlist.length === 0) return;
    const prevIdx = (selectedTrackIdx - 1 + playlist.length) % playlist.length;
    handleSelectTrack(prevIdx);
  };

  const handleNextTrack = () => {
    if (playlist.length === 0) return;
    const nextIdx = (selectedTrackIdx + 1) % playlist.length;
    handleSelectTrack(nextIdx);
  };

  const handleSeek = (e) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (hasDirectAudio && audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  return (
    <main id="main-content" className="bc-page">
      <div className="container">

        {/* Top Breadcrumb / Back Action */}
        <div className="bc-top-bar">
          <button type="button" className="bc-back-btn" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </button>

          <div className="bc-status-pill">
            <span>🍿</span>
            <span>Entertainment &amp; Off-Duty Lounge</span>
          </div>
        </div>

        {/* Theatrical Entertainment Hero Stage */}
        <section className="bc-hero-stage" aria-label="Beyond Code Introduction">
          <div className="bc-stage-inner">
            <div className="bc-marquee-badge">
              <Clapperboard size={14} />
              <span>Cinema • Soundtrack • Personal Vibes</span>
            </div>

            <h1 className="bc-stage-title">{beyondCode.heading}</h1>
            <p className="bc-stage-subtitle">{beyondCode.subheading}</p>

            <div className="bc-filter-bar" role="tablist" aria-label="Filter entertainment categories">
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === opt.id}
                  className={`bc-filter-pill ${filter === opt.id ? 'active' : ''}`}
                  onClick={() => setFilter(opt.id)}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Zone 1: Movies & Web Series Marquee */}
        {showCinema && (
          <section className="bc-zone animate-fade-in-up" aria-labelledby="cinema-heading">
            <div className="bc-zone-header">
              <div className="bc-zone-title-wrap">
                <div className="bc-zone-icon cinema">
                  <Clapperboard size={20} />
                </div>
                <div>
                  <h2 id="cinema-heading" className="bc-zone-title">Now Showing • Movies &amp; Web Series</h2>
                  <p className="bc-zone-caption">Stories, cinematography, and series worth every minute.</p>
                </div>
              </div>
              <span className="badge">{watchlist.length} Picks</span>
            </div>

            <div className="bc-cinema-grid">
              {watchlist.map((item, idx) => {
                const isSeries = item.type === 'Web Series';
                return (
                  <article
                    key={idx}
                    className={`bc-cinema-card ${isSeries ? 'is-series' : ''}`}
                  >
                    <div>
                      <div className="bc-ticket-meta" style={{ marginBottom: '0.9rem' }}>
                        <span className="bc-ticket-tag">
                          {isSeries ? <Tv size={12} /> : <Film size={12} />}
                          <span>{isSeries ? 'Binge Series' : 'Feature Film'}</span>
                        </span>
                        {item.year && <span className="bc-cinema-year">{item.year}</span>}
                      </div>

                      <h3 className="bc-cinema-title">{item.title}</h3>
                      {item.genre && <div className="bc-cinema-genre">{item.genre}</div>}
                      <p className="bc-cinema-note">{item.note}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Zone 2: Soundtrack & Vinyl Playlist Lounge */}
        {showMusic && (
          <section className="bc-zone animate-fade-in-up" aria-labelledby="music-heading">
            <div className="bc-zone-header">
              <div className="bc-zone-title-wrap">
                <div className="bc-zone-icon music">
                  <Disc3 size={20} />
                </div>
                <div>
                  <h2 id="music-heading" className="bc-zone-title">Soundwave Lounge • Current Playlist</h2>
                  <p className="bc-zone-caption">Click Play or choose any track below to listen.</p>
                </div>
              </div>
              <span className="badge">{playlist.length} Tracks</span>
            </div>

            {/* Hidden Native Audio Player when audioUrl is provided */}
            {hasDirectAudio && (
              <audio
                key={activeTrack.audioUrl}
                ref={audioRef}
                src={activeTrack.audioUrl}
                muted={isMuted}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                onEnded={handleNextTrack}
                onError={() => {
                  setIsPlaying(false);
                  setAudioError(`Unable to load "${activeTrack.audioUrl}". Ensure the audio file exists in public/.`);
                }}
              />
            )}

            {/* Featured Now-Playing Deck */}
            {activeTrack && (
              <div className="bc-player-deck">
                <div className="bc-deck-left">
                  <div className={`bc-vinyl ${!isPlaying ? 'paused' : ''}`} aria-hidden="true">
                    <div className="bc-vinyl-center" />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
                      <div className={`bc-eq-bars ${!isPlaying ? 'paused' : ''}`} aria-hidden="true">
                        <span className="bc-eq-bar" />
                        <span className="bc-eq-bar" />
                        <span className="bc-eq-bar" />
                        <span className="bc-eq-bar" />
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6EE7B7' }}>
                        {embedInfo
                          ? 'Embedded Player Ready'
                          : isPlaying
                            ? (hasDirectAudio ? 'Now Playing' : 'Ambient Synth Playing')
                            : 'Ready to Play'}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '0.2rem' }}>
                      {activeTrack.title}
                    </h3>
                    <div style={{ fontSize: '0.92rem', color: 'rgba(226, 232, 240, 0.85)' }}>
                      {activeTrack.artist} {activeTrack.vibe ? `• ${activeTrack.vibe}` : ''}
                    </div>
                  </div>
                </div>

                {/* Deck Transport Controls */}
                <div className="bc-deck-actions">
                  <button
                    type="button"
                    className="bc-deck-icon-btn"
                    onClick={handlePrevTrack}
                    aria-label="Previous track"
                    title="Previous track"
                  >
                    <SkipBack size={16} />
                  </button>

                  {!embedInfo && (
                    <button
                      type="button"
                      className="bc-deck-btn"
                      onClick={() => setIsPlaying((prev) => !prev)}
                    >
                      {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                      <span>{isPlaying ? 'Pause' : 'Play'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    className="bc-deck-icon-btn"
                    onClick={handleNextTrack}
                    aria-label="Next track"
                    title="Next track"
                  >
                    <SkipForward size={16} />
                  </button>

                  {!embedInfo && (
                    <button
                      type="button"
                      className="bc-deck-icon-btn"
                      onClick={() => setIsMuted((prev) => !prev)}
                      aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                      title={isMuted ? 'Unmute' : 'Mute'}
                    >
                      {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                  )}

                  {activeTrack.url && (
                    <a
                      href={activeTrack.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ borderRadius: 'var(--radius-full)', padding: '0.52rem 1rem', fontSize: '0.85rem' }}
                    >
                      <span>Open Link</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>

                {/* Progress / Seek Bar for Direct Audio or Synth Preview */}
                {!embedInfo && (
                  <div className="bc-progress-wrap">
                    <span className="bc-time-label">{formatTime(currentTime)}</span>
                    <input
                      type="range"
                      min={0}
                      max={duration || 1}
                      value={Math.min(currentTime, duration || 1)}
                      onChange={handleSeek}
                      className="bc-seek-slider"
                      aria-label="Seek track position"
                    />
                    <span className="bc-time-label">{formatTime(duration)}</span>
                  </div>
                )}

                {/* Inline Spotify / YouTube Embed Player when URL is configured */}
                {embedInfo && (
                  <div className="bc-embed-box">
                    <iframe
                      title={`${activeTrack.title} player`}
                      src={embedInfo.embedUrl}
                      width="100%"
                      height={embedInfo.type === 'spotify' ? '152' : '210'}
                      frameBorder="0"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                      style={{ borderRadius: '12px', display: 'block' }}
                    />
                  </div>
                )}

                {audioError && (
                  <div style={{ width: '100%', fontSize: '0.82rem', color: '#FCA5A5' }}>
                    {audioError}
                  </div>
                )}

                {isSynthMode && (
                  <div style={{ width: '100%', fontSize: '0.8rem', color: 'rgba(167, 243, 208, 0.85)' }}>
                    Tip: Plays a built-in ambient synth vibe right now. Add an MP3 path in <code>audioUrl</code> (e.g. <code>/music/song.mp3</code>) or a Spotify/YouTube link in <code>url</code> inside <code>portfolioData.js</code> to play the original track.
                  </div>
                )}
              </div>
            )}

            {/* Tracklist Cards */}
            <div className="bc-playlist-grid">
              {playlist.map((track, idx) => {
                const isSelected = idx === selectedTrackIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`bc-track-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleSelectTrack(idx)}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 700, color: isSelected ? '#10B981' : 'var(--text-muted)' }}>
                          #{String(idx + 1).padStart(2, '0')} {isSelected && isPlaying ? '• Playing' : ''}
                        </span>
                        {track.vibe && (
                          <span className="badge" style={{ fontSize: '0.72rem' }}>
                            {track.vibe}
                          </span>
                        )}
                      </div>

                      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                        {track.title}
                      </div>
                      <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--accent)', marginBottom: '0.6rem' }}>
                        {track.artist}
                      </div>
                      {track.note && (
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                          {track.note}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Zone 3: Off-Duty Interests & Favourites */}
        {showHobbies && (
          <section className="bc-zone animate-fade-in-up" aria-labelledby="hobbies-heading">
            <div className="bc-zone-header">
              <div className="bc-zone-title-wrap">
                <div className="bc-zone-icon hobbies">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h2 id="hobbies-heading" className="bc-zone-title">Off-Duty Picks &amp; Creative Sparks</h2>
                  <p className="bc-zone-caption">Books, creative hobbies, and things I explore for fun.</p>
                </div>
              </div>
              <span className="badge">{interests.length} Highlights</span>
            </div>

            <div className="bc-hobbies-grid">
              {interests.map((item, idx) => (
                <article key={idx} className="bc-hobby-card">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.9rem' }}>
                      <span className="badge badge-accent" style={{ fontSize: '0.75rem' }}>
                        {item.category}
                      </span>
                      <span style={{ color: 'var(--accent)' }}>
                        {getInterestIcon(item.category)}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.55rem' }}>
                      {item.title}
                    </h3>

                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {item.description}
                    </p>
                  </div>

                  {item.tags && item.tags.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {item.tags.map((tag) => (
                        <span key={tag} className="badge" style={{ fontSize: '0.72rem' }}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Entertainment CTA */}
        <div className="bc-footer-cta">
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
              Got a movie, series, or song recommendation?
            </h3>
            <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)' }}>
              Drop your favourites or head back to explore my engineering work.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" onClick={onBack}>
              <ArrowLeft size={16} />
              <span>Back to Portfolio</span>
            </button>
            <button type="button" className="btn btn-primary" onClick={onOpenContact}>
              <MessageSquare size={16} />
              <span>Share a Recommendation</span>
            </button>
          </div>
        </div>

      </div>
    </main>
  );
}
