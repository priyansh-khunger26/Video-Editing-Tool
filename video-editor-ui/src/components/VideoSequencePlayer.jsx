// src/components/VideoSequencePlayer.jsx
import React, { useEffect, useState } from "react";

function VideoSequencePlayer({
  files,
  currentIndex,
  onChangeIndex,
  onJoinedVideoReady
}) {
    const [sources, setSources] = useState([]);
    const [isJoining, setIsJoining] = useState(false);
    const [joinError, setJoinError] = useState(null);  

    // Create object URLs whenever files change
    useEffect(() => {
        if (!files || files.length === 0) {
            setSources([]);
            return;
        }
    
        const urls = files.map((file) => ({
            name: file.name,
            url: URL.createObjectURL(file),
            type: file.type || "video/mp4",
        }));

        setSources(urls);

        // Cleanup on change/unmount
        return () => {
            urls.forEach((u) => URL.revokeObjectURL(u.url));
        };
    }, [files]);

    const handleJoinClick = async () => {
        if (!files || files.length === 0 || !onJoinedVideoReady) return;

        setIsJoining(true);
        setJoinError(null);

        try {
            const formData = new FormData();
            files.forEach((file) => {
                formData.append("videos", file, file.name);
            });

            const response = await fetch("http://localhost:4000/api/videos/join", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const text = await response.text();
                throw new Error(text || "Failed to join videos");
            }

            const blob = await response.blob();
            const url = URL.createObjectURL(blob);

            onJoinedVideoReady(url);
        } catch (err) {
            console.error("Join error:", err);
            setJoinError(err.message || "Failed to join videos");
        } finally {
            setIsJoining(false);
        }
    };

    if (!files || files.length === 0 || sources.length === 0) {
        return (
            <div className="h-full rounded-xl border border-slate-800 bg-slate-950/60 flex items-center justify-center text-xs text-slate-400">
                No clips to preview.
            </div>
        );
    }
    
    const safeIndex =
    currentIndex >= 0 && currentIndex < sources.length ? currentIndex : 0;
    const activeSource = sources[safeIndex];

    const handleEnded = () => {
        if (safeIndex < sources.length - 1) {
            onChangeIndex(safeIndex + 1); // next clip
        } else {
            onChangeIndex(0); // loop back to first
        }
    };

    return (
        <div className="flex h-full flex-col gap-3">
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-800 bg-black">
                <video
                    key={activeSource.url}
                    className="h-full w-full"
                    controls
                    autoPlay
                    onEnded={handleEnded}
                >
                    <source src={activeSource.url} type={activeSource.type} />
                    Your browser does not support the video tag.
                </video>
            </div>

            {/* meta data written */}
            <div className="flex items-center justify-between text-[11px] text-slate-300">
                <div className="truncate pr-4">
                    <span className="text-slate-500">Now playing: </span>
                    <span className="font-medium">{activeSource.name}</span>
                </div>
                <div className="text-slate-500">
                    Clip {safeIndex + 1} / {sources.length}
                </div>
            </div>

            <p className="text-[10px] text-slate-500">
                This is a simulated joined preview. Clips are played back-to-back using
                your current order, no real merging or processing yet.
            </p>

            {/* joining button here */}
            <div className="mt-2 flex items-center gap-3">
                <button
                    type="button"
                    onClick={handleJoinClick}
                    disabled={isJoining}
                    className={[
                        "rounded-full px-4 py-1.5 text-[11px] font-semibold shadow-md",
                        isJoining
                        ? "bg-slate-700 text-slate-300 cursor-wait"
                        : "bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:scale-[1.02] hover:shadow-lg",
                    ].join(" ")}
                >
                    {isJoining ? "Joining…" : "Generate Joined Video"}
                </button>

                {joinError && (
                    <span className="text-[10px] text-red-400 truncate max-w-xs">
                        {joinError}
                    </span>
                )}
            </div>
        </div>
    );
}

export default VideoSequencePlayer;