# **Video Editor – React + Node + FFmpeg**

A modular, extensible video-editing tool built with **React (Vite) + TailwindCSS** on the frontend and **Node.js + FFmpeg** on the backend.  
The project is designed to evolve into a full browser-based video editor with real-time preview, clip sequencing, and editable transformations.

---

## **✨ Current Features**

### **Frontend (React + TailwindCSS)**

#### 🎞️ Clip List & Sequencing
- Upload multiple video clips.
- Drag-and-drop reordering.
- Delete individual clips.
- Add more clips anytime.

#### 🖼️ Joined Video Preview
- After generating the merged video on backend, user enters a dedicated **Joined Editor** screen.
- Editing panel with modular tools (Text, Flip, Rotation, more coming).

#### 📝 Text Overlay Tool
- Add custom text over the joined video.
- Change:
  - color  
  - font family  
  - weight  
  - size  
- Drag text freely on the video preview (no sliders needed).

#### 🔄 Flip Tool
- Flip video horizontally (mirror along vertical axis).
- Only video content flips — **controls remain normal** due to custom control bar.

#### ⟳ Rotation Tool
- Rotate video in steps of **90° clockwise**:  
  `0° → 90° → 180° → 270° → back to 0°`
- Supports combinations with flip (flip + rotate).

#### 🎛️ Custom Video Controls
- Replaces native browser controls so transformations don’t affect UI.
- Includes:
  - Play / Pause
  - Seek bar
  - Time display

#### 🧱 Clean Modular Component Structure
- `App.jsx`
- `EditorLayout.jsx`
- `ClipList.jsx`
- `JoinedEditorLayout.jsx`
- `EditingSidebar.jsx`
- `TextOverlayControls.jsx`
- `VideoWithOverlay.jsx`
- `VideoControls.jsx`

---

## **Backend (Node.js + Express + FFmpeg)**

### 🎬 Video Processing
- Accepts multiple video file uploads (via `multer`).
- Uses **FFmpeg** to join input videos into a single output file.
- Returns generated merged video to frontend.

### 📁 File Handling
- Temporary `uploads/` directory for raw clips.
- Temporary `outputs/` directory for merged videos.

*(Note: Advanced audio-stream edge cases will be handled later as UI stabilizes.)*

---

## **📂 Project Structure**

