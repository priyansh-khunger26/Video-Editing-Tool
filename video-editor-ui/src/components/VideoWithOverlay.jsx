// src/components/VideoWithOverlay.jsx
import React, {useRef, useState, useEffect} from "react";
import VideoControls from "./VideoControls";

function VideoWithOverlay({ src,
    overlay,
    onOverlayChange,
    isFlipped,
    rotation,
 }) {
    // if (!src) {
    //     return (
    //         <div className="aspect-video w-full rounded-xl border border-slate-800 bg-slate-950/60 flex items-center justify-center text-xs text-slate-400">
    //             No video loaded.
    //         </div>
    //     );
    // }

    const {
        text,
        color,
        fontSize,
        fontFamily,
        fontWeight,
        x,
        y,
    } = overlay || {};

    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);  


    const containerRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const handleLoadedMetadata = () => {
            setDuration(video.duration || 0);
        };

        const handleTimeUpdate = () => {
            setCurrentTime(video.currentTime || 0);
        };

        const handleEnded = () => {
            setIsPlaying(false);
        };

        video.addEventListener("loadedmetadata", handleLoadedMetadata);
        video.addEventListener("timeupdate", handleTimeUpdate);
        video.addEventListener("ended", handleEnded);

        return () => {
            video.removeEventListener("loadedmetadata", handleLoadedMetadata);
            video.removeEventListener("timeupdate", handleTimeUpdate);
            video.removeEventListener("ended", handleEnded);
        };
    }, [src]);
    
    const handleTogglePlay = () => {
        const video = videoRef.current;
        if (!video) return;

        if (video.paused || video.ended) {
            video
            .play()
            .then(() => setIsPlaying(true))
            .catch((err) => {
                console.error("Play error:", err);
            });
        } else {
            video.pause();
            setIsPlaying(false);
        }
    };
    
    const handleSeek = (time) => {
        const video = videoRef.current;
        if (!video || !duration) return;
        video.currentTime = Math.min(duration, Math.max(0, time));
        setCurrentTime(video.currentTime);
    };

    const updatePositionFromEvent = (e) => {
        if (!containerRef.current || !onOverlayChange) return;

        const rect = containerRef.current.getBoundingClientRect();
        const xPct = ((e.clientX - rect.left) / rect.width) * 100;
        const yPct = ((e.clientY - rect.top) / rect.height) * 100;

        // Clamp a bit so text doesn’t disappear off edges
        const clampedX = Math.min(90, Math.max(10, xPct));
        const clampedY = Math.min(90, Math.max(10, yPct));

        onOverlayChange({
            ...(overlay || {}),
            x: clampedX,
            y: clampedY,
        });
    };

    const handleMouseDown = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        updatePositionFromEvent(e);
    };

    const handleMouseUp = () => {
        if (isDragging) {
            setIsDragging(false);
        }
    };
  
    const hasText = text && text.trim().length > 0;

    const overlayStyle = {
        position: "absolute",
        left: `${x ?? 50}%`,
        top: `${y ?? 80}%`,
        transform: "translate(-50%, -50%)",
        color: color || "#ffffff",
        fontSize: `${fontSize || 32}px`,
        fontFamily:
            fontFamily ||
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        fontWeight: fontWeight || 600,
        padding: "0.25rem 0.5rem",
        borderRadius: "0.375rem",
        backgroundColor: "rgba(0,0,0,0.45)",
        whiteSpace: "pre-wrap",
        textAlign: "center",
        maxWidth: "80%",
    };

    const transformParts = [];

    if (isFlipped) {
        transformParts.push("scaleX(-1)");
    }

    const angle = ((rotation || 0) % 360 + 360) % 360; // normalize
    if (angle !== 0) {
        transformParts.push(`rotate(${angle}deg)`);
    }

    const videoTransformStyle =
        transformParts.length > 0
        ? { transform: transformParts.join(" ") }
        : undefined;
  
    return (
        <div
            ref={containerRef}
            className="relative aspect-video w-full overflow-hidden rounded-xl border border-slate-800 bg-black"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
        >
            {/* Video area */}
            <div className="relative h-full w-full">
                {/* Flipped content wrapper */}
                <div
                    className="h-full w-full overflow-hidden"
                    style={videoTransformStyle}
                >
                    <video
                        ref={videoRef}
                        className="h-full w-full object-contain"
                        src={src}
                    >
                        Your browser does not support the video tag.
                    </video>
                </div>

                {/* Custom controls (not flipped) */}
                <div className="pointer-events-none absolute bottom-0 left-0 right-0">
                    <div className="pointer-events-auto">
                    <VideoControls
                        isPlaying={isPlaying}
                        onTogglePlay={handleTogglePlay}
                        currentTime={currentTime}
                        duration={duration}
                        onSeek={handleSeek}
                    />
                    </div>
                </div>
            </div>

            {/* Text overlay (on top of everything) */}
            {hasText && (
                <div
                    style={overlayStyle}
                    onMouseDown={handleMouseDown}
                    className="cursor-move select-none"
                >
                    {text}
                </div>
            )}
        </div>
    );
}

export default VideoWithOverlay;
