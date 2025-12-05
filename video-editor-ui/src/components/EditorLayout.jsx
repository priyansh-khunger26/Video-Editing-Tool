// src/components/EditorLayout.jsx
import React, { useEffect, useState } from "react";
import ClipList from "./ClipList";
import VideoSequencePlayer from "./VideoSequencePlayer";

function EditorLayout({
    files,
    onReorder,
    onJoinedVideoReady,
    onDeleteClip,
    onAddMoreClips,
}) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (currentIndex > files.length - 1) {
            setCurrentIndex(0);
        }
    }, [files, currentIndex]);

    return (
        <div className="flex min-h-screen items-center justify-center px-4">
            <div className="relative w-full max-w-6xl rounded-2xl border border-slate-800 bg-slate-900/90 px-6 py-5 shadow-2xl shadow-black/50 backdrop-blur">
                {/* Header */}
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 text-xs font-bold">
                            PV
                        </div>
                        <div>
                            <h2 className="text-sm font-semibold tracking-tight">
                                Sequence Editor
                            </h2>
                            <p className="text-[11px] text-slate-400">
                                Drag clips to reorder. Preview plays them in that order.
                            </p>
                        </div>
                    </div>
                    <div className="text-[11px] text-slate-400">
                        Clips loaded:{" "}
                        <span className="font-semibold text-slate-100">{files.length}</span>
                    </div>
                </div>

                {/* Main content */}
                <div className="flex gap-5">
                    {/* Left – list */}
                    <div className="w-64 shrink-0">
                        <ClipList
                            files={files}
                            currentIndex={currentIndex}
                            onReorder={onReorder}
                            onSelect={(idx) => setCurrentIndex(idx)}
                            onDelete={(idx) => {
                                // keep preview index sane when something before/at it is removed
                                setCurrentIndex((prev) => {
                                    if (prev > idx) return prev - 1;
                                    if (prev === idx) return Math.max(0, prev - 1);
                                    return prev;
                                });
                
                                if (onDeleteClip) {
                                    onDeleteClip(idx);
                                }
                            }}
                            onAddMore={onAddMoreClips}
                        />
                    </div>

                    {/* Right – preview */}
                    <div className="flex-1">
                        <VideoSequencePlayer
                            files={files}
                            currentIndex={currentIndex}
                            onChangeIndex={setCurrentIndex}
                            onJoinedVideoReady={onJoinedVideoReady}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EditorLayout;