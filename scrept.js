// Mock API function to simulate video generation
function generateVideo(prompt) {
    return new Promise((resolve, reject) => {
        // Simulate API delay
        setTimeout(() => {
            // Randomly select a sample video
            const videos = ['assets/sample1.mp4', 'assets/sample2.mp4', 'assets/sample3.mp4'];
            const randomVideo = videos[Math.floor(Math.random() * videos.length)];
            resolve(randomVideo);
        }, 3000); // 3 seconds delay
    });
}

// DOM elements
const promptInput = document.getElementById('prompt-input');
const generateBtn = document.getElementById('generate-btn');
const loading = document.getElementById('loading');
const videoOutput = document.getElementById('video-output');
const generatedVideo = document.getElementById('generated-video');
const downloadBtn = document.getElementById('download-btn');

// Event listener for generate button
generateBtn.addEventListener('click', async () => {
    const prompt = promptInput.value.trim();
    if (!prompt) {
        alert('Please enter a prompt.');
        return;
    }

    // Show loading
    loading.classList.remove('hidden');
    videoOutput.classList.add('hidden');

    try {
        // Call mock API
        const videoUrl = await generateVideo(prompt);

        // Set video source
        generatedVideo.src = videoUrl;

        // Hide loading, show video
        loading.classList.add('hidden');
        videoOutput.classList.remove('hidden');

        // Set download link
        downloadBtn.onclick = () => {
            const a = document.createElement('a');
            a.href = videoUrl;
            a.download = 'generated-video.mp4';
            a.click();
        };
    } catch (error) {
        console.error('Error generating video:', error);
        alert('Failed to generate video. Please try again.');
        loading.classList.add('hidden');
    }
});