import { useState } from 'react'
import EditorLayout from "./components/EditorLayout";
import './App.css'
import WelcomeScreen from "./components/WelcomeScreen";
import JoinedEditorLayout from "./components/JoinedEditorLayout";

function App() {
  const [files, setFiles] = useState([]);
  const [joinedVideoUrl, setJoinedVideoUrl] = useState(null);

  const handleFilesSelected = (selectedFiles) => {
    const list = Array.from(selectedFiles);
    setFiles(list);
    console.log("Selected videos:", list);
  };

  const handleReorder = (newOrder) => {
    setFiles(newOrder);
  };

  const handleJoinedVideoReady = (url) => {
    setJoinedVideoUrl(url);
  };

  const handleBackToEditor = () => {
    setJoinedVideoUrl(null);
  };

  const handleDeleteClip = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddMoreClips = (newFiles) => {
    if (!newFiles || newFiles.length === 0) return;
    setFiles((prev) => [...prev, ...newFiles]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      {files.length === 0 ? (
        <WelcomeScreen onFilesSelected={handleFilesSelected} />
      ) : joinedVideoUrl ? (
        <JoinedEditorLayout
          joinedVideoUrl={joinedVideoUrl}
          onBack={handleBackToEditor}
        />
      ) : (
        <EditorLayout
          files={files}
          onReorder={handleReorder}
          onJoinedVideoReady={handleJoinedVideoReady}
          onDeleteClip={handleDeleteClip}
          onAddMoreClips={handleAddMoreClips}
        />
      )}
    </div>
  );
}

export default App
