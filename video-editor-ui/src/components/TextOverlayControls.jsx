// src/components/TextOverlayControls.jsx
import React from "react";

const SYSTEM_FONT =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const SERIF_FONT = 'Georgia, "Times New Roman", serif';
const MONO_FONT = '"SF Mono", "Roboto Mono", Menlo, Monaco, monospace';
const DISPLAY_FONT = '"Trebuchet MS", "Gill Sans", system-ui, sans-serif';

function TextOverlayControls({ overlay, onChange }) {
    const handleChange = (patch) => {
        onChange({
            ...overlay,
            ...patch,
        });
    };

    const value = (key, fallback) =>
    overlay && overlay[key] !== undefined ? overlay[key] : fallback;

    return (
        <div className="h-full rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-[11px] text-slate-200 space-y-4">
            <div>
                <p className="text-[11px] font-semibold mb-1">Text Overlay</p>
                <p className="text-[10px] text-slate-400">
                    Configure the title / caption that appears on top of the video.
                </p>
            </div>

            {/* Text content */}
            <div className="space-y-1">
                <label className="block text-[10px] text-slate-400 mb-1">
                    Text
                </label>
                <textarea
                    rows={3}
                    className="w-full rounded-md bg-slate-950 border border-slate-700 px-2 py-1 text-[11px] resize-none focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Your title here..."
                    value={value("text", "")}
                    onChange={(e) => handleChange({ text: e.target.value })}
                />
            </div>

            {/* Color + size */}
            <div className="grid grid-cols-[auto,1fr] gap-3 items-center">
                <div className="space-y-1">
                    <label className="block text-[10px] text-slate-400">
                        Color
                    </label>
                    <input
                        type="color"
                        className="h-7 w-7 rounded-md border border-slate-700 bg-slate-900 p-0 cursor-pointer"
                        value={value("color", "#ffffff")}
                        onChange={(e) => handleChange({ color: e.target.value })}
                    />
                </div>

                <div className="space-y-1">
                    <label className="block text-[10px] text-slate-400">
                        Font size ({value("fontSize", 32)}px)
                    </label>

                    <input
                        type="range"
                        min={16}
                        max={64}
                        value={value("fontSize", 32)}
                        onChange={(e) =>
                            handleChange({ fontSize: Number(e.target.value) })
                        }
                        className="w-full"
                    />
                </div>
            </div>

            {/* Font family */}
            <div className="space-y-1">
                <label className="block text-[10px] text-slate-400 mb-1">
                    Font family
                </label>

                <select
                    className="w-full rounded-md bg-slate-950 border border-slate-700 px-2 py-1 text-[11px] focus:outline-none focus:ring-1 focus:ring-blue-500"
                    value={value("fontFamily", SYSTEM_FONT)}
                    onChange={(e) => handleChange({ fontFamily: e.target.value })}
                >
                    <option value={SYSTEM_FONT}>System / Sans</option>
                    <option value={SERIF_FONT}>Serif</option>
                    <option value={MONO_FONT}>Monospace</option>
                    <option value={DISPLAY_FONT}>Display</option>
                </select>
            </div>

            {/* Font weight */}
            <div className="space-y-1">
                <label className="block text-[10px] text-slate-400 mb-1">
                    Weight
                </label>
                <div className="flex gap-1">
                    {[
                        { label: "Regular", value: 400 },
                        { label: "Medium", value: 500 },
                        { label: "Bold", value: 700 },
                        ].map((opt) => (
                            <button
                                key={opt.value}
                                type="button"
                                onClick={() => handleChange({ fontWeight: opt.value })}
                                className={[
                                    "flex-1 rounded-md px-2 py-1 text-[10px] border",
                                    value("fontWeight", 700) === opt.value
                                        ? "border-blue-500 bg-blue-500/20 text-blue-100"
                                        : "border-slate-700 bg-slate-900 hover:bg-slate-800",
                                ].join(" ")}
                            >
                                {opt.label}
                            </button>
                    ))}
                </div>
            </div>

            {/* Position */}
            {/* <div className="space-y-2">
                <label className="block text-[10px] text-slate-400">
                    Position
                </label>
                <div className="space-y-1">
                    <div className="flex items-center gap-2">
                        <span className="w-16 text-[10px] text-slate-500">
                            Horizontal
                        </span>
                        <input
                            type="range"
                            min={10}
                            max={90}
                            value={value("x", 50)}
                            onChange={(e) =>
                                handleChange({ x: Number(e.target.value) })
                            }
                            className="flex-1"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-16 text-[10px] text-slate-500">
                            Vertical
                        </span>
                        <input
                            type="range"
                            min={10}
                            max={90}
                            value={value("y", 80)}
                            onChange={(e) =>
                                handleChange({ y: Number(e.target.value) })
                            }
                            className="flex-1"
                        />
                    </div>
                </div>
            </div> */}

            {/* Reset */}
            <div className="pt-1">
                <button
                    type="button"
                    onClick={() =>
                        onChange({
                            text: "Your title here",
                            color: "#ffffff",
                            fontSize: 32,
                            fontFamily: SYSTEM_FONT,
                            fontWeight: 700,
                            x: 50,
                            y: 80,
                        })
                    }
                    className="w-full rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-[10px] text-slate-300 hover:bg-slate-900"
                >
                    Reset text overlay
                </button>
            </div>
        </div>
    );
}

export default TextOverlayControls;
