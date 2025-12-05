// src/components/VideoControls.jsx
import React from "react";

function formatTime(seconds) {
    if (!seconds || Number.isNaN(seconds)) return "0:00";
    const s = Math.floor(seconds);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r.toString().padStart(2, "0")}`;
}

function VideoControls({
    isPlaying,
    onTogglePlay,
    currentTime,
    duration,
    onSeek,
}) {
    const safeDuration = duration || 0;
    const safeCurrent = Math.min(
        safeDuration,
        Math.max(0, currentTime || 0)
    );

    const handleChange = (e) => {
        const value = Number(e.target.value);
        if (!Number.isNaN(value) && onSeek) {
            onSeek(value);
        }
    };

    return (
        <div className="pointer-events-auto rounded-b-xl bg-gradient-to-t from-black/80 via-black/60 to-transparent px-3 py-2 text-[11px] text-slate-100">
            <div className="flex items-center gap-2">
                {/* Play / pause */}
                <button
                    type="button"
                    onClick={onTogglePlay}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900/80 border border-slate-700 hover:bg-slate-800"
                >
                    {isPlaying ? "⏸" : "▶️"}
                </button>

                {/* Timeline */}
                <div className="flex-1 flex items-center gap-2">
                    <span className="w-10 text-[10px] text-slate-300">
                        {formatTime(safeCurrent)}
                    </span>
                    <input
                        type="range"
                        min={0}
                        max={safeDuration || 0}
                        value={safeCurrent}
                        onChange={handleChange}
                        className="flex-1"
                        disabled={!safeDuration}
                    />
                    <span className="w-10 text-[10px] text-slate-400 text-right">
                        {formatTime(safeDuration)}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default VideoControls;
