const express = require('express');
const { spawn, execSync } = require('child_process');
const path = require('path');
const router = express.Router();

router.post('/', async (req, res) => {
  const { inputUrl, outputFilename } = req.body;
  if (!inputUrl) return res.status(400).json({ error: 'Missing input URL' });

  const outputPath = path.join('/tmp', outputFilename || `output_${Date.now()}.mp4`);
  let finalInput = inputUrl;

  // If it's a web platform link, dynamically extract the raw asset stream URL using yt-dlp
  if (inputUrl.includes('youtube.com') || inputUrl.includes('youtu.be') || inputUrl.includes('vimeo.com')) {
    try {
      console.log(`Extracting raw stream URL via yt-dlp for: ${inputUrl}`);
      const extractedUrl = execSync(`yt-dlp -g -f "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best" "${inputUrl}"`, { encoding: 'utf-8' });
      finalInput = extractedUrl.trim().split('\n')[0]; // Grabs the direct video pipeline path
    } catch (err) {
      console.error('Extraction engine failed:', err.message);
      return res.status(500).json({ error: 'Failed to resolve stream link. Ensure link is public.' });
    }
  }

  // Execute native crop formatting architecture
  const ffmpegArgs = [
    '-i', finalInput,
    '-vf', 'crop=ih*(9/16):ih',
    '-c:v', 'libx264',
    '-preset', 'fast',
    '-c:a', 'aac',
    '-b:a', '128k',
    '-y',
    outputPath
  ];

  console.log('Spawning FFmpeg pipeline processing layer...');
  const ffmpegProcess = spawn('ffmpeg', ffmpegArgs);

  ffmpegProcess.on('close', (code) => {
    if (code === 0) {
      res.status(200).json({ message: 'Processing complete', file: outputPath });
    } else {
      res.status(500).json({ error: `FFmpeg process exited with code ${code}` });
    }
  });
});

module.exports = router;