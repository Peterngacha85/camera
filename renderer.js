let mediaRecorder;
let recordedChunks = [];
let stream;

// Video element and buttons
const videoElement = document.getElementById('videoElement');
const startRecordButton = document.getElementById('startRecord');
const stopRecordButton = document.getElementById('stopRecord');
const captureImageButton = document.getElementById('captureImage');
const statusElement = document.getElementById('status');

// Get the highest resolution possible
async function setupCamera() {
    try {
        // First, get list of available devices
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = devices.filter(device => device.kind === 'videoinput');
        
        if (videoDevices.length === 0) {
            throw new Error('No camera found');
        }

        // Get audio devices first
        const audioDevices = devices.filter(device => device.kind === 'audioinput');
        
        if (audioDevices.length === 0) {
            console.log('No microphone found');
        } else {
            console.log('Available microphones:', audioDevices);
        }

        // Simple audio and video settings
        const constraints = {
            video: {
                deviceId: videoDevices[0].deviceId,
                width: { ideal: 3840 }, // 4K
                height: { ideal: 2160 },
                frameRate: { ideal: 60 }
            },
            audio: true  // Simple audio enabling
        };

        stream = await navigator.mediaDevices.getUserMedia(constraints);
        videoElement.srcObject = stream;
        
        // Get actual constraints being used
        const videoTrack = stream.getVideoTracks()[0];
        const capabilities = videoTrack.getCapabilities();
        console.log('Camera capabilities:', capabilities);

        enableButtons();
        updateStatus('Camera ready');
    } catch (error) {
        console.error('Error accessing camera:', error);
        updateStatus('Error: ' + error.message);
    }
}

function startRecording() {
    recordedChunks = [];
    
    // Check if audio track exists
    const audioTracks = stream.getAudioTracks();
    console.log('Audio tracks:', audioTracks.length);
    if (audioTracks.length > 0) {
        console.log('Audio track settings:', audioTracks[0].getSettings());
    }

    // Try different MIME types
    let options;
    if (MediaRecorder.isTypeSupported('video/webm; codecs=vp9,opus')) {
        options = { mimeType: 'video/webm; codecs=vp9,opus' };
    } else if (MediaRecorder.isTypeSupported('video/webm; codecs=vp8,opus')) {
        options = { mimeType: 'video/webm; codecs=vp8,opus' };
    } else {
        options = { mimeType: 'video/webm' };
    }
    
    console.log('Using MIME type:', options.mimeType);
    mediaRecorder = new MediaRecorder(stream, options);

    mediaRecorder.ondataavailable = handleDataAvailable;
    mediaRecorder.onstop = handleStop;

    mediaRecorder.start();
    startRecordButton.disabled = true;
    stopRecordButton.disabled = false;
    startRecordButton.classList.add('recording');
    updateStatus('Recording...');
}

function stopRecording() {
    mediaRecorder.stop();
    startRecordButton.disabled = false;
    stopRecordButton.disabled = true;
    startRecordButton.classList.remove('recording');
}

function handleDataAvailable(event) {
    if (event.data.size > 0) {
        recordedChunks.push(event.data);
    }
}

function handleStop() {
    const blob = new Blob(recordedChunks, { type: 'video/mp4' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    a.style.display = 'none';
    a.href = url;
    a.download = `video-${timestamp}.mp4`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }, 100);
    updateStatus('Video saved');
}

function captureImage() {
    const canvas = document.createElement('canvas');
    const video = videoElement;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `image-${timestamp}.png`;
    a.click();
    updateStatus('Image captured');
}

function enableButtons() {
    startRecordButton.disabled = false;
    captureImageButton.disabled = false;
}

function updateStatus(message) {
    statusElement.textContent = message;
}

// Event listeners
startRecordButton.addEventListener('click', startRecording);
stopRecordButton.addEventListener('click', stopRecording);
captureImageButton.addEventListener('click', captureImage);

// Initialize camera when the page loads
setupCamera();
