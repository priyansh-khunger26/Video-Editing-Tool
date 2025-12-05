// src/components/EditingSidebar.jsx
import React, { useState } from "react";
import TextOverlayControls from "./TextOverlayControls";

function EditingSidebar({ 
    textOverlay,
    onChangeTextOverlay,
    isFlipped,
    onChangeFlip,
    rotation,
    onChangeRotation,
}) {
    const [activeTool, setActiveTool] = useState("null"); // only tool for now

    return (
        <div className="h-full flex flex-col gap-3">
            {/* Tools row */}
            <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2 flex gap-2">
                <button
                    type="button"
                    onClick={() => setActiveTool("text")}
                    className={[
                    "flex-1 rounded-md px-2 py-1 text-[11px] font-semibold border transition",
                    activeTool === "text"
                        ? "border-blue-500 bg-blue-500/20 text-blue-100"
                        : "border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800",
                    ].join(" ")}
                >
                    Add Text
                </button>
                
                {/* Flipping Button */}
                <button
                    type="button"
                    onClick={() => setActiveTool("flip")}
                    className={[
                        "flex-1 rounded-md px-2 py-1 text-[11px] font-semibold border transition",
                        activeTool === "flip"
                        ? "border-emerald-500 bg-emerald-500/20 text-emerald-100"
                        : "border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800",
                    ].join(" ")}
                >
                    Flip
                </button>
                
                {/* Rotation Feature */}
                <button
                    type="button"
                    onClick={() => setActiveTool("rotate")}
                    className={[
                    "flex-1 rounded-md px-2 py-1 text-[11px] font-semibold border transition",
                    activeTool === "rotate"
                        ? "border-purple-500 bg-purple-500/20 text-purple-100"
                        : "border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800",
                    ].join(" ")}
                >
                    Rotate
                </button>

            </div>

            {/* Active tool panel */}
            <div className="flex-1 overflow-auto">
                {activeTool === "text" ? (
                    <TextOverlayControls
                        overlay={textOverlay}
                        onChange={onChangeTextOverlay}
                    />
                )  : activeTool === "flip" ? (
                    <div className="h-full rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-[11px] text-slate-200 space-y-3">
                        <div>
                            <p className="font-semibold mb-1">Flip Video</p>
                            <p className="text-[10px] text-slate-400">
                                Mirror the joined video horizontally across the vertical axis.
                            </p>
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                            <span className="text-[10px] text-slate-400">
                                Flip horizontally
                            </span>
                            <button
                                type="button"
                                onClick={() =>
                                    onChangeFlip && onChangeFlip(!isFlipped)
                                }
                                className={[
                                    "relative inline-flex h-5 w-9 items-center rounded-full border transition",
                                    isFlipped
                                        ? "border-emerald-500 bg-emerald-500/30"
                                        : "border-slate-600 bg-slate-900",
                                ].join(" ")}
                            >
                                <span
                                    className={[
                                        "inline-block h-3.5 w-3.5 transform rounded-full bg-white transition",
                                        isFlipped ? "translate-x-4" : "translate-x-1",
                                    ].join(" ")}
                                />
                            </button>
                        </div>
                    </div>
                ): activeTool === "rotate" ? (
                    <div className="h-full rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-[11px] text-slate-200 space-y-3">
                        <div>
                            <p className="font-semibold mb-1">Rotate Video</p>
                            <p className="text-[10px] text-slate-400">
                                Rotate the joined video in 90° clockwise steps.
                            </p>
                        </div>
            
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] text-slate-400">
                                    Current rotation
                                </span>
                                <span className="text-[11px] font-semibold">
                                    {(rotation || 0) % 360}°
                                </span>
                            </div>
            
                            <button
                                type="button"
                                onClick={() => {
                                    if (!onChangeRotation) return;
                                    const next = ((rotation || 0) + 90) % 360;
                                    onChangeRotation(next);
                                }}
                                className="w-full rounded-md border border-purple-500 bg-purple-500/20 px-2 py-1.5 text-[11px] text-purple-100 hover:bg-purple-500/30"
                            >
                                Rotate 90° clockwise
                            </button>
                
                            <button
                                type="button"
                                onClick={() => onChangeRotation && onChangeRotation(0)}
                                className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1.5 text-[10px] text-slate-300 hover:bg-slate-900"
                            >
                                Reset rotation
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/60 p-4 text-[11px] text-slate-400">
                        Select a tool to start editing.
                    </div>
                )}
            </div>
        </div>
    );
}

export default EditingSidebar;
