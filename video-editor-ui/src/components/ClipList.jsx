// src/components/ClipList.jsx
import React, { useRef } from "react";

function ClipList({
  files,
  currentIndex,
  onReorder,
  onSelect,
  onDelete,
  onAddMore
}) {
    const dragIndexRef = useRef(null);
    const addInputRef = useRef(null);

    const handleDragStart = (index) => () => {
        dragIndexRef.current = index;
    };

    const handleDragOver = (e) => {
        e.preventDefault(); // allow drop
    };

    const handleDrop = (index) => (e) => {
        e.preventDefault();
        const from = dragIndexRef.current;
        dragIndexRef.current = null;

        if (from === null || from === index) return;

        const updated = [...files];
        const [moved] = updated.splice(from, 1);
        updated.splice(index, 0, moved);

        onReorder(updated);
    };

    const handleAddMoreClick = () => {
        if (addInputRef.current) {
            addInputRef.current.click();
        }
    };
    
    const handleAddMoreChange = (e) => {
        if (!onAddMore) return;
        const fileList = e.target.files;
        if (!fileList || fileList.length === 0) return;

        const filesArray = Array.from(fileList);
        onAddMore(filesArray);

        // allow selecting the same files again later if needed
        e.target.value = "";
    };

    return (
        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
            <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
                <span className="font-semibold text-slate-200">Clips</span>
                <span className="text-[10px]">Drag to reorder</span>
            </div>

            <ul className="space-y-1 max-h-72 overflow-auto">
                {files.map((file, index) => (
                    <li
                        key={index}
                        className={[
                            "flex cursor-move items-center justify-between rounded-md border px-2 py-1.5 text-[11px] transition",
                            index === currentIndex
                            ? "border-blue-500/70 bg-blue-500/15"
                            : "border-slate-800 bg-slate-900/80 hover:bg-slate-800",
                        ].join(" ")}
                        draggable
                        onClick={() => onSelect(index)}
                        onDragStart={handleDragStart(index)}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop(index)}
                    >
                        <span className="truncate pr-2">
                            {index + 1}. {file.name}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                            <span className="text-[10px] text-slate-500">
                                {Math.round((file.size / (1024 * 1024)) * 10) / 10} MB
                            </span>
                            {onDelete && (
                                <button
                                    type="button"
                                    onClick={(e) => {
                                    e.stopPropagation();
                                    onDelete(index);
                                    }}
                                    className="ml-1 rounded-full border border-slate-700 bg-slate-900 px-1 text-[10px] text-slate-400 hover:bg-red-500/20 hover:text-red-300"
                                    title="Remove clip"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    </li>
                ))}
            </ul>

            {onAddMore && (
                <div className="mt-3">
                    <button
                        type="button"
                        onClick={handleAddMoreClick}
                        className="w-full rounded-md border border-dashed border-slate-700 bg-slate-950 px-2 py-1.5 text-[11px] text-slate-300 hover:bg-slate-900"
                    >
                        + Add more clips
                    </button>
                    <input
                        ref={addInputRef}
                        type="file"
                        multiple
                        accept="video/*"
                        className="hidden"
                        onChange={handleAddMoreChange}
                    />
                </div>
            )}
        </div>
        );
}

export default ClipList;
