import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { prefetch, staticFile } from "remotion";
import { COURSE_CATALOG, loadCourse, type LoadedCourse } from "./catalog";

const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5, 2];

const formatTime = (frames: number, fps: number): string => {
  const totalSec = Math.max(0, Math.floor(frames / fps));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

const getInitialVideoId = (): string => {
  if (typeof window === "undefined") {
    return COURSE_CATALOG[0].id;
  }
  const param = new URLSearchParams(window.location.search).get("v");
  if (param && COURSE_CATALOG.some((c) => c.id === param)) {
    return param;
  }
  return COURSE_CATALOG[0].id;
};

type PrefetchEntry = {
  sceneIdx: number;
  handle: { free: () => void; waitUntilDone: () => Promise<string> };
};

export const App: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(getInitialVideoId);
  const [course, setCourse] = useState<LoadedCourse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [subtitles, setSubtitles] = useState<boolean>(true);
  const [currentScene, setCurrentScene] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const playerRef = useRef<PlayerRef>(null);
  const prefetchMapRef = useRef<Map<string, PrefetchEntry>>(new Map());

  const selectedIndex = useMemo(
    () => Math.max(0, COURSE_CATALOG.findIndex((c) => c.id === selectedId)),
    [selectedId]
  );
  const selectedEntry = COURSE_CATALOG[selectedIndex];

  // Prefetch small shared SFX once so transitions never stall on mobile
  useEffect(() => {
    const sfxHandles = ["whoosh", "pop", "click", "chime"].map((name) =>
      prefetch(staticFile(`audio/sfx/${name}.wav`), {
        method: "blob-url",
        contentType: "audio/wav",
      })
    );
    return () => {
      sfxHandles.forEach((h) => h.free());
    };
  }, []);

  // Sync URL ?v= without reloading
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("v", selectedId);
    window.history.replaceState(null, "", url.toString());
  }, [selectedId]);

  // Load selected composition lazily
  useEffect(() => {
    const ac = new AbortController();
    setLoading(true);
    setErrorMsg(null);
    setCurrentScene(0);

    loadCourse(selectedEntry, ac.signal)
      .then((loaded) => {
        if (!ac.signal.aborted) {
          setCourse(loaded);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!ac.signal.aborted) {
          const msg = err instanceof Error ? err.message : "Failed to load video";
          setErrorMsg(msg);
          setLoading(false);
        }
      });

    return () => {
      ac.abort();
    };
  }, [selectedEntry]);

  // Free all voiceover prefetches when switching videos or unmounting
  useEffect(() => {
    const map = prefetchMapRef.current;
    return () => {
      map.forEach((entry) => entry.handle.free());
      map.clear();
    };
  }, [selectedId]);

  const sceneStarts = useMemo(() => {
    if (!course) return [];
    const starts: number[] = [];
    let acc = 0;
    for (let i = 0; i < course.props.durations.length; i++) {
      starts.push(acc);
      acc += course.props.durations[i];
    }
    return starts;
  }, [course]);

  // Lookahead prefetch for current + next scene's MP3s (keeps mobile RAM bounded)
  useEffect(() => {
    if (!course || !course.props.voiceReady) return;
    const map = prefetchMapRef.current;
    const minKeep = Math.max(0, currentScene - 1);
    const maxKeep = Math.min(course.scenes.length - 1, currentScene + 1);

    map.forEach((entry, key) => {
      if (entry.sceneIdx < minKeep || entry.sceneIdx > maxKeep) {
        entry.handle.free();
        map.delete(key);
      }
    });

    for (let sIdx = currentScene; sIdx <= maxKeep; sIdx++) {
      const sc = course.scenes[sIdx];
      if (!sc) continue;
      for (let k = 0; k < sc.lines.length; k++) {
        const lineKey = `${course.id}:${sIdx}:${k}`;
        if (!map.has(lineKey)) {
          const idxStr = k < 10 ? `0${k}` : `${k}`;
          const src = staticFile(`audio/${course.audioFolder}/vo/${sc.id}_${idxStr}.mp3`);
          const handle = prefetch(src, {
            method: "blob-url",
            contentType: "audio/mpeg",
          });
          map.set(lineKey, { sceneIdx: sIdx, handle });
        }
      }
    }
  }, [course, currentScene]);

  // Track active scene while playing/seeking
  useEffect(() => {
    const player = playerRef.current;
    if (!player || sceneStarts.length === 0) return;

    const onFrameUpdate = (e: { detail: { frame: number } }) => {
      const f = e.detail.frame;
      let idx = 0;
      for (let i = 0; i < sceneStarts.length; i++) {
        if (f >= sceneStarts[i]) idx = i;
        else break;
      }
      setCurrentScene((prev) => (prev === idx ? prev : idx));
    };

    player.addEventListener("frameupdate", onFrameUpdate);
    return () => {
      player.removeEventListener("frameupdate", onFrameUpdate);
    };
  }, [sceneStarts, course]);

  const inputProps = useMemo(() => {
    if (!course) return null;
    return {
      ...course.props,
      subtitles,
    };
  }, [course, subtitles]);

  const handleJumpScene = useCallback(
    (sceneIdx: number) => {
      const player = playerRef.current;
      const startFrame = sceneStarts[sceneIdx];
      if (!player || startFrame === undefined) return;
      setCurrentScene(sceneIdx);
      player.seekTo(startFrame);
      player.play();
    },
    [sceneStarts]
  );

  const handleCopyShare = useCallback(() => {
    if (typeof window === "undefined") return;
    const url = window.location.href;
    if (window.navigator && window.navigator.clipboard) {
      window.navigator.clipboard.writeText(url).then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      }).catch(() => undefined);
    }
  }, []);

  const renderLoading = useCallback(
    () => (
      <div className="player-loading">
        <div className="spinner" />
        <span>Buffering audio &amp; visuals…</span>
      </div>
    ),
    []
  );

  const goPrev = () => {
    if (selectedIndex > 0) setSelectedId(COURSE_CATALOG[selectedIndex - 1].id);
  };

  const goNext = () => {
    if (selectedIndex < COURSE_CATALOG.length - 1) {
      setSelectedId(COURSE_CATALOG[selectedIndex + 1].id);
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-badge">AI</div>
            <div className="brand-text">
              <div className="brand-title">AI Engineering Course</div>
              <div className="brand-sub">{selectedEntry.title}</div>
            </div>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className={`btn ${subtitles ? "btn-active" : ""}`}
              onClick={() => setSubtitles((v) => !v)}
              aria-pressed={subtitles}
            >
              CC {subtitles ? "On" : "Off"}
            </button>
            <button type="button" className="btn" onClick={handleCopyShare}>
              {copied ? "Copied!" : "Share"}
            </button>
          </div>
        </div>
      </header>

      <main className="main-container">
        <section className="course-strip-wrap" aria-label="Course selector">
          <div className="course-select-row">
            <select
              className="course-select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              aria-label="Select video lesson"
            >
              {COURSE_CATALOG.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>

          <div className="course-pills">
            {COURSE_CATALOG.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`course-pill ${item.id === selectedId ? "course-pill-active" : ""}`}
                onClick={() => setSelectedId(item.id)}
              >
                {item.shortLabel}
              </button>
            ))}
          </div>
        </section>

        <section className="player-card">
          <div className="player-stage">
            {loading || !course || !inputProps ? (
              <div className="player-loading">
                {errorMsg ? (
                  <span>{errorMsg}</span>
                ) : (
                  <>
                    <div className="spinner" />
                    <span>Loading {selectedEntry.shortLabel}…</span>
                  </>
                )}
              </div>
            ) : (
              <Player
                key={course.id}
                ref={playerRef}
                component={course.component}
                inputProps={inputProps}
                durationInFrames={course.durationInFrames}
                compositionWidth={course.width}
                compositionHeight={course.height}
                fps={course.fps}
                style={{ width: "100%", height: "100%" }}
                controls
                clickToPlay
                allowFullscreen
                initiallyShowControls
                showPlaybackRateControl={PLAYBACK_RATES}
                numberOfSharedAudioTags={8}
                defaultPremountInSeconds={3}
                audioLatencyHint="playback"
                bufferStateDelayInMilliseconds={250}
                renderLoading={renderLoading}
                acknowledgeRemotionLicense
              />
            )}
          </div>

          <div className="video-meta-bar">
            <div>
              <div className="video-meta-title">{selectedEntry.title}</div>
              <div className="video-meta-sub">
                {course
                  ? `${course.scenes.length} scenes • ${formatTime(course.durationInFrames, course.fps)} total`
                  : "Preparing video…"}
              </div>
            </div>
            <div className="nav-buttons">
              <button type="button" className="btn" onClick={goPrev} disabled={selectedIndex === 0}>
                ← Prev
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={goNext}
                disabled={selectedIndex >= COURSE_CATALOG.length - 1}
              >
                Next →
              </button>
            </div>
          </div>
        </section>

        {course && (
          <section className="chapters-card" aria-label="Scene chapters">
            <div className="chapters-header">
              <div className="chapters-title">Scenes</div>
              <div className="chapters-count">
                Scene {currentScene + 1} / {course.scenes.length}
              </div>
            </div>
            <div className="chapters-grid">
              {course.scenes.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  className={`chapter-item ${idx === currentScene ? "chapter-item-active" : ""}`}
                  onClick={() => handleJumpScene(idx)}
                >
                  <span className="chapter-num">{idx + 1}</span>
                  <div className="chapter-info">
                    <div className="chapter-name">{sc.title}</div>
                    <div className="chapter-time">
                      {formatTime(sceneStarts[idx] ?? 0, course.fps)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
