// src/components/WelcomeScreen.jsx
import React, { useRef } from "react";

function WelcomeScreen({ onFilesSelected }) {
    const fileInputRef = useRef(null);

    const handleClickUpload = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleChange = (e) => {
        if (!e.target.files || e.target.files.length === 0) return;
        onFilesSelected(e.target.files);
    };

    return (
        <div className="flex min-h-screen items-center justify-center px-4">
            {/* Background subtle glow */}
            <div className="pointer-events-none fixed inset-0 opacity-50">
                <div className="absolute -top-32 -left-32 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
                <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />
            </div>

            {/* Main card */}
            <div className="relative w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/80 px-6 py-8 shadow-xl shadow-black/40 backdrop-blur">
                {/* Header */}
                <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 text-sm font-bold">
                            PV
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold tracking-tight">
                                Priyansh Video Studio
                            </h1>
                            <p className="text-xs text-slate-400">
                                Start a new project by uploading your footage.
                            </p>
                        </div>
                    </div>
                    <span className="rounded-full border border-slate-700 px-3 py-1 text-[10px] uppercase tracking-wide text-slate-400">
                        Beta
                    </span>
                </div>

                {/* Upload section */}
                <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/60 p-6 text-center">
                    <div className="mb-3 text-sm font-medium text-slate-100">
                        Upload your first video
                    </div>
                    <p className="mb-5 text-xs text-slate-400">
                        Supported formats: MP4, MOV, WEBM, MKV. You can upload multiple clips
                        and arrange them later in the editor.
                    </p>

                    {/* Hidden file input */}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="video/*"
                        multiple
                        className="hidden"
                        onChange={handleChange}
                    />

                    {/* Primary upload button */}
                    <button
                        type="button"
                        onClick={handleClickUpload}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:scale-[1.02] hover:shadow-purple-500/40 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900"
                    >
                        <span className="text-lg">⬆️</span>
                        <span>Upload Videos</span>
                    </button>

                    {/* Secondary hint */}
                    <p className="mt-3 text-[11px] text-slate-500">
                        Your files stay on your device. No upload to server yet.
                    </p>
                </div>

            </div>
        </div>
    );
}

export default WelcomeScreen;