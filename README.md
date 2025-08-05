# High-Quality Camera Application

A desktop application built with Electron that provides high-resolution video recording and image capture capabilities.

## Features

- High-resolution video capture (up to 4K if available)
- High frame rate support (up to 60fps)
- Silent video recording in MP4 format
- High-quality image capture in PNG format
- Simple and intuitive user interface
- Automatic file saving with timestamps

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)
- A webcam connected to your computer

## Installation

1. Clone or download this repository
2. Open a terminal in the project directory
3. Install dependencies:
```bash
npm install
```

## Running the Application

You can start the application in two ways:

### Using VS Code
1. Open the project in Visual Studio Code
2. Press `Ctrl+Shift+P` to open the Command Palette
3. Type "Run Task" and select "Run Task"
4. Choose "Start Camera App"

### Using Terminal
1. Open a terminal in the project directory
2. Run:
```bash
npm start
```

## Using the Application

1. When the application starts, it will request permission to access your camera
2. Once access is granted, you'll see the camera feed in the window
3. Use the following controls:
   - "Start Recording": Begin recording a video
   - "Stop Recording": Stop and save the current recording
   - "Capture Image": Take a still photo

## File Formats and Locations

- Videos are saved in MP4 format
- Images are saved in PNG format
- All files are saved with timestamps in their names
- Files are automatically saved to your downloads folder

## Technical Details

- Built with Electron
- Uses WebRTC for camera access
- Supports high-resolution video (up to 4K)
- Uses VP9 codec for video compression
- Hardware accelerated when available

## Troubleshooting

If you encounter issues:

1. Make sure your camera is properly connected
2. Check that you've granted camera permissions
3. Restart the application if the camera feed doesn't appear
4. Ensure you have sufficient disk space for recordings

## License

ISC License
