document.addEventListener('DOMContentLoaded', () => {
    // Views
    const uploadView = document.getElementById('upload-view');
    const progressView = document.getElementById('progress-view');
    const successView = document.getElementById('success-view');
    // Drop Zone Elements
    const dropZone = document.getElementById('drop-zone');
    const browseBtn = document.getElementById('browse-btn');
    const fileInput = document.getElementById('file-input');
    // Progress Elements
    const uploadFilename = document.getElementById('upload-filename');
    const progressText = document.getElementById('progress-text');
    const progressFill = document.getElementById('progress-fill');
    const cancelBtn = document.getElementById('cancel-btn');
    // Success Elements
    const shareLink = document.getElementById('share-link');
    const copyBtn = document.getElementById('copy-btn');
    const newUploadBtn = document.getElementById('new-upload-btn');
    let uploadInterval;
    // --- State Management ---
    const switchView = (viewToShow) => {
        [uploadView, progressView, successView].forEach(view => {
            view.classList.remove('active');
        });
        viewToShow.classList.add('active');
    };
    // --- Drag & Drop Logic ---
    const preventDefaults = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.add('dragover');
        }, false);
    });
    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => {
            dropZone.classList.remove('dragover');
        }, false);
    });
    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });
    // --- Click to Browse Logic ---
    browseBtn.addEventListener('click', () => {
        fileInput.click();
    });
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });
    // --- File Handling & Upload Simulation ---
    const handleFile = (file) => {
        // Display filename
        uploadFilename.textContent = file.name;
        
        // Reset progress
        progressFill.style.width = '0%';
        progressText.textContent = '0%';
        
        switchView(progressView);
        simulateUpload();
    };
    const simulateUpload = () => {
        let progress = 0;
        // Random upload speed simulation
        uploadInterval = setInterval(() => {
            progress += Math.random() * 5 + 2; // Increment by 2 to 7 percent
            
            if (progress >= 100) {
                progress = 100;
                clearInterval(uploadInterval);
                setTimeout(showSuccess, 500); // Small delay for visual completion
            }
            
            progressFill.style.width = `${progress}%`;
            progressText.textContent = `${Math.floor(progress)}%`;
        }, 150);
    };
    cancelBtn.addEventListener('click', () => {
        clearInterval(uploadInterval);
        fileInput.value = ''; // Reset input
        switchView(uploadView);
    });
    // --- Success & Sharing Logic ---
    const showSuccess = () => {
        // Generate a mock random string for the link
        const randomId = Math.random().toString(36).substring(2, 8);
        shareLink.value = `https://aerodrop.app/share/${randomId}`;
        switchView(successView);
    };
    copyBtn.addEventListener('click', () => {
        shareLink.select();
        shareLink.setSelectionRange(0, 99999); // For mobile devices
        
        navigator.clipboard.writeText(shareLink.value).then(() => {
            const originalHTML = copyBtn.innerHTML;
            copyBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            `;
            copyBtn.classList.add('copied');
            
            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
                copyBtn.classList.remove('copied');
            }, 2000);
        });
    });
    newUploadBtn.addEventListener('click', () => {
        fileInput.value = '';
        switchView(uploadView);
    });
});