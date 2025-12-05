// server/src/routes/videoRoutes.js
const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const ffmpeg = require("fluent-ffmpeg");
const path = require("path");
const fs = require("fs");

/**
 * POST /api/videos/join
 *
 * Expects: multipart/form-data with field name "videos"
 *   videos: [File, File, ...] in the desired order
 *
 * Returns:
 *   Binary joined video (MP4) as a download
 */
router.post("/join", upload.array("videos", 20), (req, res) => {
    const files = req.files;

    if (!files || files.length === 0) {
        return res.status(400).json({
            status: "error",
            message: "No video files provided",
        });
    }

    if (files.length === 1) {
        // If only one video, just stream it back as-is.
        const singleFile = files[0];
        res.setHeader("Content-Type", "video/mp4");
        res.setHeader("Content-Disposition", 'attachment; filename="output.mp4"');
        return res.sendFile(singleFile.path, (err) => {
            if (err) {
                console.error("Error sending single file:", err);
            }
        });
    }

    // const outputDir = path.join(__dirname, "..", "outputs");
    // if (!fs.existsSync(outputDir)) {
    //     fs.mkdirSync(outputDir, { recursive: true });
    // }

    // const outputPath = path.join(
    //     outputDir,
    //     `joined-${Date.now()}-${Math.round(Math.random() * 1e9)}.mp4`
    // );

    // // Add all inputs in order
    // let command = ffmpeg();
    // files.forEach((file) => {
    //     command = command.input(file.path);
    // });

    // // Build filter_complex string:
    // // [0:v:0][0:a:0][1:v:0][1:a:0]...concat=n=N:v=1:a=1[v][a]
    // const filterInputs = files
    //     .map((_, idx) => `[${idx}:v:0][${idx}:a:0]`)
    //     .join("");
    // const filterComplex = `${filterInputs}concat=n=${files.length}:v=1:a=1[v][a]`;

    // command
    //     .on("start", (cmdLine) => {
    //         console.log("FFmpeg process started:", cmdLine);
    //     })
    //     .on("stderr", (line) => {
    //         console.log("FFmpeg stderr:", line);
    //     })
    //     .on("error", (err) => {
    //         console.error("FFmpeg error:", err);
    //         cleanupFiles(files, outputPath);
    //         return res.status(500).json({
    //             status: "error",
    //             message: "Failed to join videos",
    //             details: err.message,
    //         });
    //     })
    //     .on("end", () => {
    //         console.log("FFmpeg merge finished:", outputPath);

    //         res.setHeader("Content-Type", "video/mp4");
    //         res.setHeader(
    //             "Content-Disposition",
    //             'attachment; filename="joined-output.mp4"'
    //         );

    //         res.sendFile(outputPath, (err) => {
    //             cleanupFiles(files, outputPath);
    //             if (err) {
    //                 console.error("Error sending joined file:", err);
    //             }
    //         });
    //     })
    //     .complexFilter([filterComplex])
    //     .outputOptions([
    //         "-map [v]",
    //         "-map [a]",
    //         "-c:v libx264",
    //         "-c:a aac",
    //     ])
    //     .save(outputPath);

    const outputDir = path.join(__dirname, "..", "outputs");
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
  
    const outputPath = path.join(
      outputDir,
      `joined-${Date.now()}-${Math.round(Math.random() * 1e9)}.mp4`
    );
  
    let command = ffmpeg();
    files.forEach((file) => {
      command = command.input(file.path);
    });
  
    // Choose a common resolution + fps for all clips (for now fixed).
    // We'll scale everything to 360x640 at 30fps so concat doesn't complain
    // about mismatched sizes or frame rates.
    const targetWidth = 360;
    const targetHeight = 640;
    const targetFps = 30;
  
    const filterParts = [];
    const concatInputs = [];
  
    files.forEach((_, idx) => {
      const vLabel = `v${idx}`;
      // For each input: scale + fps → labeled [v0], [v1], ...
      filterParts.push(
        `[${idx}:v:0]scale=${targetWidth}:${targetHeight},fps=${targetFps}[${vLabel}]`
      );
      concatInputs.push(`[${vLabel}]`);
    });
  
    // Chain: scale+fps for each; then concat all video streams (no audio)
    const filterComplex =
      `${filterParts.join(";")};` +
      `${concatInputs.join("")}concat=n=${files.length}:v=1:a=0[v]`;
  
    command
      .on("start", (cmdLine) => {
        console.log("FFmpeg process started:", cmdLine);
      })
      .on("stderr", (line) => {
        console.log("FFmpeg stderr:", line);
      })
      .on("error", (err) => {
        console.error("FFmpeg error:", err);
        cleanupFiles(files, outputPath);
        return res.status(500).json({
          status: "error",
          message: "Failed to join videos",
          details: err.message,
        });
      })
      .on("end", () => {
        console.log("FFmpeg merge finished:", outputPath);
  
        res.setHeader("Content-Type", "video/mp4");
        res.setHeader(
          "Content-Disposition",
          'attachment; filename="joined-output.mp4"'
        );
  
        res.sendFile(outputPath, (err) => {
          cleanupFiles(files, outputPath);
          if (err) {
            console.error("Error sending joined file:", err);
          }
        });
      })
      .complexFilter(filterComplex)
      .outputOptions([
        "-map [v]",
        "-c:v libx264",
        "-movflags +faststart",
      ])
      .save(outputPath);   
});
  
function cleanupFiles(files, outputPath) {
    // Remove uploaded input files
    if (files && Array.isArray(files)) {
        files.forEach((file) => {
            try {
                if (file.path && fs.existsSync(file.path)) {
                    fs.unlinkSync(file.path);
                }
            } catch (e) {
                console.warn("Failed to delete temp file:", file.path, e.message);
            }
        });
    }

    // Remove output file if it exists (e.g., on error)
    if (outputPath && fs.existsSync(outputPath)) {
        try {
            fs.unlinkSync(outputPath);
        } catch (e) {
            console.warn("Failed to delete output file:", outputPath, e.message);
        }
    }
}  

module.exports = router;
