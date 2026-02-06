"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme, themes } from "@/context/themeContext";
import useMusicPlayer from "@/hooks/useMusicPlayer";

export default function DynamicIsland({
  size,
  onSetSize,
  moves,
  isSolved,
  onShuffle,
  onNewGame,
  soundEnabled,
  onToggleSound,
  playClickSound,
  music,
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState("music");
  const [showContent, setShowContent] = useState(false);
  const islandRef = useRef(null);
  const { theme, setTheme, currentTheme } = useTheme();
  //   const music = useMusicPlayer();

  // Handle expand with delayed content reveal
  const handleExpand = () => {
    if (isExpanded) return;
    playClickSound?.();
    setIsExpanded(true);
    // Delay content appearance for smooth animation
    setTimeout(() => setShowContent(true), 150);
  };

  // Handle collapse with content hiding first
  const handleCollapse = () => {
    if (!isExpanded) return;
    playClickSound?.();
    setShowContent(false);
    // Delay collapse for content to fade out
    setTimeout(() => setIsExpanded(false), 100);
  };

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (islandRef.current && !islandRef.current.contains(e.target)) {
        handleCollapse();
      }
    };

    if (isExpanded) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isExpanded]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isExpanded) {
        handleCollapse();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isExpanded]);

  const handleTabChange = (tab) => {
    playClickSound?.();
    setActiveTab(tab);
  };

  return (
    <div
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
      ref={islandRef}
    >
      {/* Dynamic Island Container */}
      <div
        onClick={!isExpanded ? handleExpand : undefined}
        className={`
          island-wrapper
          ${isExpanded ? "island-expanded" : "island-collapsed"}
        `}
      >
        {/* Inner container for content */}
        <div className="island-inner">
          {/* ===== COLLAPSED STATE ===== */}
          <div
            className={`
              island-collapsed-content
              ${isExpanded ? "opacity-0 scale-90 pointer-events-none" : "opacity-100 scale-100"}
            `}
          >
            {/* Left: Music indicator */}
            <div className="flex items-center gap-2 min-w-0">
              {music.isPlaying ? (
                <div className="flex items-center gap-1.5">
                  <div className="flex gap-0.5 items-end h-3">
                    <span className="w-0.5 rounded-full animate-music-bar-1 bg-[var(--color-accent)]" />
                    <span className="w-0.5 rounded-full animate-music-bar-2 bg-[var(--color-accent)]" />
                    <span className="w-0.5 rounded-full animate-music-bar-3 bg-[var(--color-accent)]" />
                  </div>
                  <span className="text-[10px] text-muted truncate max-w-[60px]">
                    {music.currentTrack?.title}
                  </span>
                </div>
              ) : (
                <span className="text-sm opacity-50">🎵</span>
              )}
            </div>

            {/* Center dot */}
            <span className="w-1 h-1 rounded-full bg-[var(--color-border)] shrink-0" />

            {/* Right: Theme & moves */}
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] tabular-nums text-muted">
                {moves}
              </span>
              <span className="text-sm">{currentTheme.icon}</span>
            </div>
          </div>

          {/* ===== EXPANDED STATE ===== */}
          <div
            className={`
              island-expanded-content
              ${isExpanded ? "opacity-100" : "opacity-0 pointer-events-none"}
            `}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="text-base">{currentTheme.icon}</span>
                <span className="text-xs font-medium">Control Center</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCollapse();
                }}
                className="island-close-btn"
                aria-label="Close"
              >
                <svg
                  className="w-3 h-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 px-4 pb-3">
              {[
                { id: "music", label: "Music", icon: "🎵" },
                { id: "themes", label: "Themes", icon: "🎨" },
                { id: "settings", label: "Settings", icon: "⚙️" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`island-tab ${activeTab === tab.id ? "active" : ""}`}
                >
                  <span className="mr-1">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Divider */}
            <div className="h-px bg-[var(--color-border-soft)] mx-4" />

            {/* Tab Content - Only render when showContent is true */}
            <div
              className={`
                p-4 transition-opacity duration-200
                ${showContent ? "opacity-100" : "opacity-0"}
              `}
            >
              {/* Music Tab */}
              {activeTab === "music" && (
                <div className="space-y-4">
                  {/* Now Playing */}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-bg-soft)]">
                    <div className="w-12 h-12 rounded-lg bg-[var(--color-tile)] flex items-center justify-center text-2xl shrink-0">
                      {music.currentTrack?.cover}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {music.currentTrack?.title}
                      </p>
                      <p className="text-[10px] text-muted truncate">
                        {music.currentTrack?.artist}
                      </p>
                    </div>
                    {music.isPlaying && (
                      <div className="flex gap-0.5 items-end h-4">
                        <span className="w-0.5 rounded-full animate-music-bar-1 bg-[var(--color-accent)]" />
                        <span className="w-0.5 rounded-full animate-music-bar-2 bg-[var(--color-accent)]" />
                        <span className="w-0.5 rounded-full animate-music-bar-3 bg-[var(--color-accent)]" />
                      </div>
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5 px-1">
                    <div
                      className="h-1 bg-[var(--color-bg-soft)] rounded-full overflow-hidden cursor-pointer"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const percent = (e.clientX - rect.left) / rect.width;
                        music.seekTo(percent * music.duration);
                      }}
                    >
                      <div
                        className="h-full bg-[var(--color-accent)] rounded-full"
                        style={{
                          width: `${(music.progress / music.duration) * 100 || 0}%`,
                          transition: "width 0.1s linear",
                        }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-muted tabular-nums">
                      <span>{music.formatTime(music.progress)}</span>
                      <span>{music.formatTime(music.duration)}</span>
                    </div>
                  </div>

                  {/* Playback Controls */}
                  <div className="flex items-center justify-center gap-6">
                    <button
                      onClick={music.prevTrack}
                      className="island-icon-btn"
                      aria-label="Previous track"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
                      </svg>
                    </button>

                    <button
                      onClick={music.togglePlay}
                      className="island-play-btn"
                      aria-label={music.isPlaying ? "Pause" : "Play"}
                    >
                      {music.isPlaying ? (
                        <svg
                          className="w-6 h-6"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                        </svg>
                      ) : (
                        <svg
                          className="w-6 h-6 ml-0.5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      )}
                    </button>

                    <button
                      onClick={music.nextTrack}
                      className="island-icon-btn"
                      aria-label="Next track"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                      </svg>
                    </button>
                  </div>

                  {/* Volume */}
                  <div className="flex items-center gap-3 px-2">
                    <svg
                      className="w-4 h-4 text-muted shrink-0"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
                    </svg>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={music.volume}
                      onChange={(e) =>
                        music.setVolume(parseFloat(e.target.value))
                      }
                      className="island-slider flex-1"
                    />
                    <svg
                      className="w-4 h-4 text-muted shrink-0"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    </svg>
                  </div>

                  {/* Playlist */}
                  <div className="pt-2">
                    <label className="text-[10px] text-muted uppercase tracking-wider mb-2 block px-1">
                      Up Next
                    </label>
                    <div className="space-y-1 max-h-28 overflow-y-auto scrollbar-thin">
                      {music.playlist.map((track, index) => (
                        <button
                          key={track.id}
                          onClick={() => music.setCurrentTrackIndex(index)}
                          className={`island-playlist-item ${
                            index === music.currentTrackIndex ? "active" : ""
                          }`}
                        >
                          <span className="text-base shrink-0">
                            {track.cover}
                          </span>
                          <div className="flex-1 min-w-0 text-left">
                            <p className="text-xs truncate">{track.title}</p>
                            <p className="text-[10px] text-muted truncate">
                              {track.artist}
                            </p>
                          </div>
                          {index === music.currentTrackIndex &&
                            music.isPlaying && (
                              <div className="flex gap-0.5 items-end h-3 shrink-0">
                                <span className="w-0.5 rounded-full animate-music-bar-1 bg-[var(--color-accent)]" />
                                <span className="w-0.5 rounded-full animate-music-bar-2 bg-[var(--color-accent)]" />
                                <span className="w-0.5 rounded-full animate-music-bar-3 bg-[var(--color-accent)]" />
                              </div>
                            )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Themes Tab */}
              {activeTab === "themes" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-5 gap-2">
                    {themes.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          playClickSound?.();
                          setTheme(t.id);
                        }}
                        className={`island-theme-btn ${theme === t.id ? "active" : ""}`}
                        title={t.name}
                      >
                        <span className="text-lg">{t.icon}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-center text-xs text-muted">
                    {currentTheme.name}
                  </p>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === "settings" && (
                <div className="space-y-3">
                  {/* Sound Toggle */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-bg-soft)]">
                    <div className="flex items-center gap-2">
                      <span className="text-base">🔊</span>
                      <span className="text-sm">Sound Effects</span>
                    </div>
                    <button
                      onClick={() => {
                        playClickSound?.();
                        onToggleSound();
                      }}
                      className={`island-toggle ${soundEnabled ? "active" : ""}`}
                    >
                      <span className="island-toggle-knob" />
                    </button>
                  </div>

                  {/* Game Stats */}
                  <div className="p-3 rounded-xl bg-[var(--color-bg-soft)] space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted">Current Moves</span>
                      <span className="font-medium tabular-nums">{moves}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted">Grid Size</span>
                      <span className="font-medium">
                        {size}×{size}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted">Status</span>
                      <span
                        className={`font-medium ${isSolved ? "text-[var(--color-success)]" : ""}`}
                      >
                        {isSolved ? "Solved ✓" : "Playing"}
                      </span>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex gap-2 pt-2">
                    <button
                      onClick={() => {
                        playClickSound?.();
                        onShuffle();
                      }}
                      className="island-action-btn flex-1"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                      Shuffle
                    </button>
                    <button
                      onClick={() => {
                        playClickSound?.();
                        onNewGame(size);
                      }}
                      className="island-action-btn flex-1"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                      New Game
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
