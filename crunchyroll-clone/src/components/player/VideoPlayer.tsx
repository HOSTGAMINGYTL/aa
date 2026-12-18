'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Hls from 'hls.js';
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize, SkipBack, SkipForward, Settings, Subtitles, Languages, Pip } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Slider } from '@/components/ui/Slider';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { cn, formatDuration } from '@/lib/utils';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  subtitles?: { label: string; language: string; src: string; default?: boolean }[];
  audioTracks?: { label: string; language: string; src: string; default?: boolean }[];
  skipTimes?: { intro?: [number, number]; credits?: [number, number] };
  autoPlay?: boolean;
  onTimeUpdate?: (time: number) => void;
  onEnded?: () => void;
  onError?: (error: Error) => void;
  className?: string;
}

export function VideoPlayer({
  src,
  poster,
  subtitles = [],
  audioTracks = [],
  skipTimes,
  autoPlay = false,
  onTimeUpdate,
  onEnded,
  onError,
  className,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedSubtitle, setSelectedSubtitle] = useState<string | null>(null);
  const [selectedAudio, setSelectedAudio] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [quality, setQuality] = useState<'auto' | '1080p' | '720p' | '480p' | '360p'>('auto');

  const controlsTimeoutRef = useRef<NodeJS.Timeout>();

  // Initialize HLS
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
      });
      hlsRef.current = hls;

      hls.loadSource(src);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        const levels = hls.levels.map((l) => l.height).filter((h) => h > 0);
        // Quality levels available
      });

      hls.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError();
              break;
            default:
              hls.destroy();
              if (onError) onError(new Error(data.details));
          }
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src;
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [src, onError]);

  // Video event handlers
  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video) setDuration(video.duration);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video) {
      const time = video.currentTime;
      setCurrentTime(time);
      onTimeUpdate?.(time);

      // Skip intro/credits logic
      if (skipTimes) {
        if (skipTimes.intro && time >= skipTimes.intro[0] && time < skipTimes.intro[1]) {
          video.currentTime = skipTimes.intro[1];
        }
        if (skipTimes.credits && time >= skipTimes.credits[0] && time < skipTimes.credits[1]) {
          video.currentTime = skipTimes.credits[1];
        }
      }
    }
  };

  const handleEnded = () => {
    setPlaying(false);
    onEnded?.();
  };

  const handleProgress = () => {
    const video = videoRef.current;
    if (video && video.buffered.length > 0) {
      // Could show buffered amount
    }
  };

  // Controls
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (playing) {
      video.pause();
    } else {
      video.play().catch(console.error);
    }
    setPlaying(!playing);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !muted;
    setMuted(!muted);
  };

  const handleVolumeChange = (value: number[]) => {
    const video = videoRef.current;
    const newVolume = value[0];
    if (video) {
      video.volume = newVolume;
      video.muted = newVolume === 0;
    }
    setVolume(newVolume);
    setMuted(newVolume === 0);
  };

  const handleSeek = (value: number[]) => {
    const video = videoRef.current;
    if (video) {
      video.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };

  const toggleFullscreen = () => {
    const container = containerRef.current;
    if (!container) return;

    if (!fullscreen) {
      container.requestFullscreen().catch(console.error);
    } else {
      document.exitFullscreen().catch(console.error);
    }
    setFullscreen(!fullscreen);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    const video = videoRef.current;
    if (!video) return;

    switch (e.key) {
      case ' ':
      case 'k':
        e.preventDefault();
        togglePlay();
        break;
      case 'ArrowLeft':
        e.preventDefault();
        video.currentTime = Math.max(0, video.currentTime - 10);
        break;
      case 'ArrowRight':
        e.preventDefault();
        video.currentTime = Math.min(duration, video.currentTime + 10);
        break;
      case 'ArrowUp':
        e.preventDefault();
        handleVolumeChange([Math.min(1, volume + 0.1)]);
        break;
      case 'ArrowDown':
        e.preventDefault();
        handleVolumeChange([Math.max(0, volume - 0.1)]);
        break;
      case 'm':
        e.preventDefault();
        toggleMute();
        break;
      case 'f':
        e.preventDefault();
        toggleFullscreen();
        break;
      case '0':
        e.preventDefault();
        video.currentTime = 0;
        break;
      default:
        if (e.key >= '1' && e.key <= '9') {
          e.preventDefault();
          video.currentTime = (duration * parseInt(e.key)) / 10;
        }
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (playing) setShowControls(false);
    }, 3000);
  };

  const handleSubtitleChange = (lang: string | null) => {
    const video = videoRef.current;
    if (!video) return;

    const tracks = video.textTracks;
    for (let i = 0; i < tracks.length; i++) {
      tracks[i].mode = tracks[i].language === lang ? 'showing' : 'disabled';
    }
    setSelectedSubtitle(lang);
  };

  const handleAudioChange = (lang: string | null) => {
    // For HLS, audio track switching is handled differently
    // This would require hls.audioTracks and hls.audioTrack
    setSelectedAudio(lang);
  };

  const handleQualityChange = (q: typeof quality) => {
    if (hlsRef.current) {
      if (q === 'auto') {
        hlsRef.current.currentLevel = -1;
      } else {
        const height = parseInt(q);
        const level = hlsRef.current.levels.findIndex((l) => l.height === height);
        if (level !== -1) hlsRef.current.currentLevel = level;
      }
    }
    setQuality(q);
  };

  const handleRateChange = (rate: number) => {
    const video = videoRef.current;
    if (video) video.playbackRate = rate;
    setPlaybackRate(rate);
  };

  const skipIntro = () => {
    const video = videoRef.current;
    if (video && skipTimes?.intro) {
      video.currentTime = skipTimes.intro[1];
    }
  };

  const skipCredits = () => {
    const video = videoRef.current;
    if (video && skipTimes?.credits) {
      video.currentTime = skipTimes.credits[1];
    }
  };

  const enterPiP = async () => {
    const video = videoRef.current;
    if (video && document.pictureInPictureEnabled) {
      try {
        await video.requestPictureInPicture();
      } catch (e) {
        console.error('PiP failed:', e);
      }
    }
  };

  // Subtitle tracks setup
  useEffect(() => {
    const video = videoRef.current;
    if (!video || subtitles.length === 0) return;

    // Remove existing tracks
    for (let i = video.textTracks.length - 1; i >= 0; i--) {
      video.removeTextTrack(video.textTracks[i]);
    }

    // Add new tracks
    subtitles.forEach((sub) => {
      const track = video.addTextTrack('subtitles', sub.label, sub.language);
      track.mode = sub.default ? 'showing' : 'disabled';
      // For VTT, we need to load the file
      // This is simplified - in practice you'd fetch and parse the VTT
    });

    const defaultSub = subtitles.find((s) => s.default);
    if (defaultSub) setSelectedSubtitle(defaultSub.language);
  }, [subtitles]);

  return (
    <div
      ref={containerRef}
      className={cn('relative bg-black', className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => playing && setShowControls(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      <video
        ref={videoRef}
        src={!Hls.isSupported() ? src : undefined}
        poster={poster}
        className="w-full h-full object-contain"
        playsInline
        autoPlay={autoPlay}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onProgress={handleProgress}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onWaiting={() => setPlaying(false)}
        onCanPlay={() => setPlaying(true)}
      />

      {/* Loading indicator */}
      {playing && currentTime === 0 && duration === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent" />
        </div>
      )}

      {/* Controls Overlay */}
      {showControls && (
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none">
          {/* Top Bar */}
          <div className="absolute top-0 left-0 right-0 p-4 pointer-events-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-white font-medium truncate max-w-xs">Video Title</h3>
              <div className="flex items-center gap-2">
                {skipTimes?.intro && (
                  <Button variant="ghost" size="sm" onClick={skipIntro} className="text-white">
                    Skip Intro
                  </Button>
                )}
                <Button variant="ghost" size="icon" onClick={enterPiP} className="text-white">
                  <Pip className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={toggleFullscreen} className="text-white">
                  {fullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-auto">
            {/* Progress Bar */}
            <div className="mb-4">
              <Slider
                value={[currentTime]}
                max={duration}
                step={1}
                onValueChange={handleSeek}
                className="h-1 bg-white/30 rounded-full"
                thumbClassName="h-4 w-4 bg-primary-500 hover:bg-primary-400"
                trackClassName="bg-primary-500"
              />
              <div className="flex justify-between text-xs text-white/70 mt-1">
                <span>{formatDuration(currentTime)}</span>
                <span>{formatDuration(duration)}</span>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={togglePlay} className="text-white h-10 w-10">
                  {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                </Button>
                <Button variant="ghost" size="icon" onClick={() => { const v = videoRef.current; if (v) v.currentTime = Math.max(0, v.currentTime - 10); }} className="text-white">
                  <SkipBack className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => { const v = videoRef.current; if (v) v.currentTime = Math.min(duration, v.currentTime + 10); }} className="text-white">
                  <SkipForward className="h-5 w-5" />
                </Button>
                {skipTimes?.credits && (
                  <Button variant="ghost" size="sm" onClick={skipCredits} className="text-white text-xs">
                    Skip Credits
                  </Button>
                )}
              </div>

              <div className="flex-1 max-w-md mx-4" />

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={toggleMute} className="text-white">
                  {muted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </Button>
                <Slider
                  value={[volume]}
                  max={1}
                  step={0.1}
                  onValueChange={handleVolumeChange}
                  className="h-1 bg-white/30 rounded-full w-24"
                  thumbClassName="h-4 w-4 bg-white hover:bg-primary-400"
                  trackClassName="bg-white"
                />

                {/* Settings Dropdown */}
                <Dropdown
                  trigger={
                    <Button variant="ghost" size="icon" className="text-white">
                      <Settings className="h-5 w-5" />
                    </Button>
                  }
                  items={[
                    {
                      label: `Playback Speed: ${playbackRate}x`,
                      onClick: () => {},
                    },
                    ...[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => ({
                      label: `${rate}x`,
                      onClick: () => handleRateChange(rate),
                      selected: playbackRate === rate,
                    })),
                    { label: '—', disabled: true, onClick: () => {} },
                    {
                      label: `Quality: ${quality}`,
                      onClick: () => {},
                    },
                    ...(['auto', '1080p', '720p', '480p', '360p'] as const).map((q) => ({
                      label: q,
                      onClick: () => handleQualityChange(q),
                      selected: quality === q,
                    })),
                    { label: '—', disabled: true, onClick: () => {} },
                    ...subtitles.map((sub) => ({
                      label: `${sub.label} ${sub.default ? '(Default)' : ''}`,
                      onClick: () => handleSubtitleChange(sub.language),
                      selected: selectedSubtitle === sub.language,
                      icon: <Subtitles className="h-4 w-4" />,
                    })),
                    { label: 'Off', onClick: () => handleSubtitleChange(null), selected: !selectedSubtitle },
                    { label: '—', disabled: true, onClick: () => {} },
                    ...audioTracks.map((track) => ({
                      label: `${track.label} ${track.default ? '(Default)' : ''}`,
                      onClick: () => handleAudioChange(track.language),
                      selected: selectedAudio === track.language,
                      icon: <Languages className="h-4 w-4" />,
                    })),
                  ]}
                  align="right"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
