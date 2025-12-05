// src/components/JoinedEditorLayout.jsx
import React, { useState } from "react";
import VideoWithOverlay from "./VideoWithOverlay";
import EditingSidebar from "./EditingSidebar";

function JoinedEditorLayout({ joinedVideoUrl, onBack }) {
    // if (!joinedVideoUrl) {
    //     return (
    //         <div className="flex min-h-screen items-center justify-center text-sm text-slate-300">
    //             No joined video available.
    //         </div>
    //     );
    // }

    const [textOverlay, setTextOverlay] = useState({
        text: "Your title here",
        color: "#ffffff",
        fontSize: 32,
        fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        fontWeight: 700,
        x: 50, // horizontal position (percentage)
        y: 80, // vertical position (percentage)
    });

    const [isFlipped, setIsFlipped] = useState(false); 

    const [rotation, setRotation] = useState(0); // degrees: 0, 90, 180, 270

    return (
        <div className="flex min-h-screen items-center justify-center px-4">
            <div className="relative w-full max-w-6xl rounded-2xl border border-slate-800 bg-slate-900/90 px-6 py-5 shadow-2xl shadow-black/50 backdrop-blur">
                {/* Header */}
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 text-xs font-bold">
                            JV
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold tracking-tight">
                                Joined Video Preview
                            </h2>
                            <p className="text-[11px] text-slate-400">
                                This is the exported sequence. Editing tools will live here next.
                            </p>
                        </div>
                    </div>

                    {onBack && (
                        <button
                            type="button"
                            onClick={onBack}
                            className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-[11px] text-slate-300 hover:bg-slate-900 hover:border-slate-500"
                        >
                            ← Back to sequence editor
                        </button>
                    )}
                </div>

                {/* Main layout */}
                <div className="flex gap-5">
                    {/* Left: final video with overlay */}
                    <div className="flex-1">
                        <VideoWithOverlay
                            src={joinedVideoUrl}
                            overlay={textOverlay}
                            onOverlayChange={setTextOverlay}
                            isFlipped={isFlipped}
                            rotation={rotation}
                        />
                    </div>

                    {/* Right: editing sidebar with tools */}
                    <div className="w-72 shrink-0">
                        <EditingSidebar
                            textOverlay={textOverlay}
                            onChangeTextOverlay={setTextOverlay}
                            isFlipped={isFlipped}
                            onChangeFlip={setIsFlipped}
                            rotation={rotation}
                            onChangeRotation={setRotation}
                        />
                    </div>

                </div>
            </div>
        </div>
    );
}

export default JoinedEditorLayout;
