"use client";

import { useState, useRef, useEffect, useCallback } from "react";

const defaultPlaylist = [
  {
    id: 1,
    title: "Night's Embrace",
    artist: "Chillzy Studio",
    license: "CC BY-SA",
    src: "/audio/night-embrace.mp3",
    cover: "🌧️",
  },
  {
    id: 2,
    title: "A Walk In the Woods (Halo)",
    artist: "Yu & Lu",
    license: "CC BY-SA",
    src: "/audio/walk-in-woods.mp3",
    cover: "🌙",
  },

  {
    id: 3,
    title: "Cosmic Cushion",
    artist: "moat",
    license: "CC BY",
    src: "/audio/cosmic-cushion.mp3",
    cover: "☕",
  },
  {
    id: 4,
    title: "Just a Boy (Slowed Lofi)",
    artist: "Tokyo Music Walker",
    license: "CC BY",
    src: "/audio/just-a-boy.mp3",
    cover: "🚗",
  },
  {
    id: 5,
    title: "vibrancy.",
    artist: "ikkunn",
    license: "CC BY-SA",
    src: "/audio/vibrancy.mp3",
    cover: "🌅",
  },
  {
    id: 6,
    title: "Midnight Dreams",
    artist: "Yu & Lu",
    license: "CC BY-SA",
    src: "/audio/midnight-dreams.mp3",
    cover: "🌅",
  },
  {
    id: 7,
    title: "the little things you give to me",
    artist: "ikkunn",
    license: "CC BY-SA",
    src: "/audio/the-little-things-you-give-to-me.mp3",
    cover: "🚗",
  },
  {
    id: 8,
    title: "When I Was A Boy",
    artist: "Tokyo Music Walker",
    license: "CC BY",
    src: "/audio/when-i-was-a-boy.mp3",
    cover: "🌧️",
  },
];

// export default function useMusicPlayer(playlist = defaultPlaylist) {
//   const audioRef = useRef(null);
//   const audioContextRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
//   const [progress, setProgress] = useState(0);
//   const [duration, setDuration] = useState(0);
//   const [volume, setVolume] = useState(0.5);
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [isBuffering, setIsBuffering] = useState(false);
//   const [isReady, setIsReady] = useState(false);

//   const currentTrack = playlist[currentTrackIndex];

//   // Initialize audio element (but don't play)
//   useEffect(() => {
//     if (typeof window === "undefined") return;

//     const audio = new Audio();
//     audio.preload = "metadata";
//     audio.volume = volume;
//     audioRef.current = audio;

//     const handleTimeUpdate = () => setProgress(audio.currentTime);
//     const handleLoadedMetadata = () => {
//       setDuration(audio.duration);
//       setIsLoaded(true);
//       setIsBuffering(false);
//     };
//     const handleCanPlay = () => setIsBuffering(false);
//     const handleWaiting = () => setIsBuffering(true);
//     const handleEnded = () => nextTrack();
//     const handleError = () => {
//       console.log("Audio error, skipping...");
//       setIsBuffering(false);
//     };
//     const handlePlay = () => setIsPlaying(true);
//     const handlePause = () => setIsPlaying(false);

//     audio.addEventListener("timeupdate", handleTimeUpdate);
//     audio.addEventListener("loadedmetadata", handleLoadedMetadata);
//     audio.addEventListener("canplay", handleCanPlay);
//     audio.addEventListener("waiting", handleWaiting);
//     audio.addEventListener("ended", handleEnded);
//     audio.addEventListener("error", handleError);
//     audio.addEventListener("play", handlePlay);
//     audio.addEventListener("pause", handlePause);

//     // Pre-load first track (but don't play)
//     audio.src = playlist[0].src;
//     audio.load();

//     return () => {
//       audio.removeEventListener("timeupdate", handleTimeUpdate);
//       audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
//       audio.removeEventListener("canplay", handleCanPlay);
//       audio.removeEventListener("waiting", handleWaiting);
//       audio.removeEventListener("ended", handleEnded);
//       audio.removeEventListener("error", handleError);
//       audio.removeEventListener("play", handlePlay);
//       audio.removeEventListener("pause", handlePause);
//       audio.pause();
//       audio.src = "";
//     };
//   }, []);

//   // Initialize audio on user gesture (REQUIRED for mobile)
//   const initializeAudio = useCallback(() => {
//     if (isReady) return Promise.resolve();

//     return new Promise((resolve) => {
//       try {
//         // Create AudioContext (required for iOS)
//         const AudioContext = window.AudioContext || window.webkitAudioContext;
//         if (!audioContextRef.current) {
//           audioContextRef.current = new AudioContext();
//         }

//         // Resume if suspended
//         if (audioContextRef.current.state === "suspended") {
//           audioContextRef.current.resume();
//         }

//         setIsReady(true);
//         resolve();
//       } catch (e) {
//         console.log("AudioContext error:", e);
//         setIsReady(true);
//         resolve();
//       }
//     });
//   }, [isReady]);

//   // Start playing (call this from user gesture)
//   const startPlayback = useCallback(async () => {
//     await initializeAudio();

//     if (!audioRef.current) return;

//     try {
//       await audioRef.current.play();
//       setIsPlaying(true);
//     } catch (e) {
//       console.log("Playback error:", e);
//     }
//   }, [initializeAudio]);

//   // Load new track when index changes
//   useEffect(() => {
//     if (!audioRef.current || !currentTrack) return;

//     const audio = audioRef.current;
//     const wasPlaying = isPlaying;

//     setIsLoaded(false);
//     setIsBuffering(true);
//     setProgress(0);
//     setDuration(0);

//     audio.src = currentTrack.src;
//     audio.load();

//     if (wasPlaying) {
//       audio.play().catch(() => {});
//     }
//   }, [currentTrackIndex]);

//   // Update volume
//   useEffect(() => {
//     if (audioRef.current) {
//       audioRef.current.volume = volume;
//     }
//   }, [volume]);

//   const play = useCallback(async () => {
//     await initializeAudio();
//     if (audioRef.current) {
//       audioRef.current.play().catch(() => {});
//     }
//   }, [initializeAudio]);

//   const pause = useCallback(() => {
//     if (audioRef.current) {
//       audioRef.current.pause();
//     }
//   }, []);

//   const togglePlay = useCallback(() => {
//     if (isPlaying) {
//       pause();
//     } else {
//       play();
//     }
//   }, [isPlaying, play, pause]);

//   const nextTrack = useCallback(() => {
//     setCurrentTrackIndex((prev) => (prev + 1) % playlist.length);
//   }, [playlist.length]);

//   const prevTrack = useCallback(() => {
//     if (audioRef.current && audioRef.current.currentTime > 3) {
//       audioRef.current.currentTime = 0;
//       setProgress(0);
//       return;
//     }
//     setCurrentTrackIndex(
//       (prev) => (prev - 1 + playlist.length) % playlist.length,
//     );
//   }, [playlist.length]);

//   const seekTo = useCallback(
//     (time) => {
//       if (audioRef.current) {
//         const clamped = Math.max(0, Math.min(time, duration));
//         audioRef.current.currentTime = clamped;
//         setProgress(clamped);
//       }
//     },
//     [duration],
//   );

//   const formatTime = useCallback((time) => {
//     if (!time || isNaN(time) || !isFinite(time)) return "0:00";
//     const min = Math.floor(time / 60);
//     const sec = Math.floor(time % 60);
//     return `${min}:${sec.toString().padStart(2, "0")}`;
//   }, []);

//   return {
//     isPlaying,
//     currentTrack,
//     currentTrackIndex,
//     progress,
//     duration,
//     volume,
//     isLoaded,
//     isBuffering,
//     playlist,
//     isReady,
//     progressPercent: duration > 0 ? (progress / duration) * 100 : 0,

//     // Actions
//     play,
//     pause,
//     togglePlay,
//     nextTrack,
//     prevTrack,
//     seekTo,
//     setVolume,
//     setCurrentTrackIndex,
//     startPlayback, // Use this on first user interaction
//     initializeAudio,

//     formatTime,
//   };
// }
export default function useMusicPlayer(playlist = defaultPlaylist) {
  const audioRef = useRef(null);
  const audioContextRef = useRef(null);
  const shouldAutoPlayRef = useRef(false); // Track if we should auto-play next song

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const currentTrack = playlist[currentTrackIndex];

  // Initialize audio element
  useEffect(() => {
    if (typeof window === "undefined") return;

    const audio = new Audio();
    audio.preload = "metadata";
    audio.volume = volume;
    audioRef.current = audio;

    const handleTimeUpdate = () => setProgress(audio.currentTime);

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      setIsLoaded(true);
      setIsBuffering(false);
    };

    const handleCanPlay = () => {
      setIsBuffering(false);

      // Auto-play if flag is set (song ended and moved to next)
      if (shouldAutoPlayRef.current) {
        audio.play().catch((e) => {
          console.log("Auto-play failed:", e);
        });
        shouldAutoPlayRef.current = false;
      }
    };

    const handleWaiting = () => setIsBuffering(true);

    const handleEnded = () => {
      console.log("Track ended, playing next...");
      // Set flag to auto-play next track
      shouldAutoPlayRef.current = true;
      setCurrentTrackIndex((prev) => (prev + 1) % playlist.length);
    };

    const handleError = (e) => {
      console.log("Audio error:", e);
      setIsBuffering(false);
      // Skip to next on error
      shouldAutoPlayRef.current = true;
      setCurrentTrackIndex((prev) => (prev + 1) % playlist.length);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("waiting", handleWaiting);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    // Pre-load first track
    audio.src = playlist[0].src;
    audio.load();

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("waiting", handleWaiting);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.pause();
      audio.src = "";
    };
  }, [playlist.length]);

  // Initialize audio context on user gesture
  const initializeAudio = useCallback(() => {
    if (isReady) return Promise.resolve();

    return new Promise((resolve) => {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!audioContextRef.current) {
          audioContextRef.current = new AudioContext();
        }

        if (audioContextRef.current.state === "suspended") {
          audioContextRef.current.resume();
        }

        setIsReady(true);
        resolve();
      } catch (e) {
        console.log("AudioContext error:", e);
        setIsReady(true);
        resolve();
      }
    });
  }, [isReady]);

  // Start playback (call on first user interaction)
  const startPlayback = useCallback(async () => {
    await initializeAudio();

    if (!audioRef.current) return;

    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch (e) {
      console.log("Playback error:", e);
    }
  }, [initializeAudio]);

  // Load new track when index changes
  useEffect(() => {
    if (!audioRef.current || !currentTrack) return;

    const audio = audioRef.current;

    setIsLoaded(false);
    setIsBuffering(true);
    setProgress(0);
    setDuration(0);

    audio.src = currentTrack.src;
    audio.load();

    // Note: actual play happens in handleCanPlay if shouldAutoPlayRef is true
  }, [currentTrackIndex, currentTrack]);

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const play = useCallback(async () => {
    await initializeAudio();
    if (audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  }, [initializeAudio]);

  const pause = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  const nextTrack = useCallback(() => {
    // Set auto-play flag if currently playing
    if (isPlaying) {
      shouldAutoPlayRef.current = true;
    }
    setCurrentTrackIndex((prev) => (prev + 1) % playlist.length);
  }, [playlist.length, isPlaying]);

  const prevTrack = useCallback(() => {
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      setProgress(0);
      return;
    }

    // Set auto-play flag if currently playing
    if (isPlaying) {
      shouldAutoPlayRef.current = true;
    }
    setCurrentTrackIndex(
      (prev) => (prev - 1 + playlist.length) % playlist.length,
    );
  }, [playlist.length, isPlaying]);

  const seekTo = useCallback(
    (time) => {
      if (audioRef.current) {
        const clamped = Math.max(0, Math.min(time, duration));
        audioRef.current.currentTime = clamped;
        setProgress(clamped);
      }
    },
    [duration],
  );

  const formatTime = useCallback((time) => {
    if (!time || isNaN(time) || !isFinite(time)) return "0:00";
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec.toString().padStart(2, "0")}`;
  }, []);

  return {
    // State
    isPlaying,
    currentTrack,
    currentTrackIndex,
    progress,
    duration,
    volume,
    isLoaded,
    isBuffering,
    playlist,
    isReady,
    progressPercent: duration > 0 ? (progress / duration) * 100 : 0,

    // Actions
    play,
    pause,
    togglePlay,
    nextTrack,
    prevTrack,
    seekTo,
    setVolume,
    setCurrentTrackIndex: (index) => {
      // Set auto-play flag if currently playing
      if (isPlaying) {
        shouldAutoPlayRef.current = true;
      }
      setCurrentTrackIndex(index);
    },
    startPlayback,
    initializeAudio,

    // Utils
    formatTime,
  };
}
