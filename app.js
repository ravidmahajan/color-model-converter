// Main application logic

class ColorModelConverter {
    constructor() {
        this.originalImageData = null;
        this.originalCanvas = null;
        this.adjustments = this.initializeRandomAdjustments();
        this.init();
    }

    // Generate random value within a range
    randomInRange(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Initialize adjustments with random values
    initializeRandomAdjustments() {
        return {
            rgb: { 
                r: this.randomInRange(-50, 50), 
                g: this.randomInRange(-50, 50), 
                b: this.randomInRange(-50, 50) 
            },
            hsl: { 
                h: this.randomInRange(-30, 30), 
                s: this.randomInRange(-20, 20), 
                l: this.randomInRange(-15, 15) 
            },
            hsv: { 
                h: this.randomInRange(-30, 30), 
                s: this.randomInRange(-20, 20), 
                v: this.randomInRange(-15, 15) 
            },
            yuv: { 
                y: this.randomInRange(-30, 30), 
                u: this.randomInRange(-40, 40), 
                v: this.randomInRange(-40, 40) 
            },
            bgr: { 
                r: this.randomInRange(-50, 50), 
                g: this.randomInRange(-50, 50), 
                b: this.randomInRange(-50, 50) 
            },
            grayscale: { 
                brightness: this.randomInRange(-30, 30) 
            },
            binary: { 
                threshold: this.randomInRange(100, 155) 
            },
            cmyk: { 
                c: this.randomInRange(-15, 15), 
                m: this.randomInRange(-15, 15), 
                y: this.randomInRange(-15, 15), 
                k: this.randomInRange(-10, 10) 
            },
            rgba: { 
                r: this.randomInRange(-50, 50), 
                g: this.randomInRange(-50, 50), 
                b: this.randomInRange(-50, 50), 
                a: this.randomInRange(-30, 30) 
            },
            yiq: { 
                y: this.randomInRange(-30, 30), 
                i: this.randomInRange(-40, 40), 
                q: this.randomInRange(-40, 40) 
            }
        };
    }

    init() {
        const uploadArea = document.getElementById('uploadArea');
        const imageInput = document.getElementById('imageInput');

        uploadArea.addEventListener('click', () => imageInput.click());
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                this.loadImage(file);
            }
        });

        imageInput.addEventListener('change', (e) => {
            if (e.target.files[0]) {
                this.loadImage(e.target.files[0]);
            }
        });
    }

    loadImage(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                this.processImage(img);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    processImage(img) {
        // Create canvas for original image
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        this.originalImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        this.originalCanvas = canvas;

        // Show models section
        document.getElementById('modelsSection').style.display = 'block';

        // Create combined controls and images
        this.createModelCards();
    }

    createModelCards() {
        if (!this.originalImageData) return;

        const modelsContainer = document.getElementById('modelsContainer');
        modelsContainer.innerHTML = '';

        const modelConfigs = [
            { 
                name: 'Original', 
                method: 'original', 
                keys: [], 
                ranges: {},
                description: 'Original Image',
                uses: []
            },
            { 
                name: 'RGB', 
                method: 'rgb', 
                keys: ['r', 'g', 'b'], 
                ranges: { r: [-255, 255], g: [-255, 255], b: [-255, 255] },
                description: 'Red, Green, Blue',
                uses: ['Digital displays', 'Web graphics', 'Computer monitors', 'Digital cameras']
            },
            { 
                name: 'HSL', 
                method: 'hsl', 
                keys: ['h', 's', 'l'], 
                ranges: { h: [-360, 360], s: [-100, 100], l: [-100, 100] },
                description: 'Hue, Saturation, Lightness',
                uses: ['Color pickers', 'Image editing', 'CSS styling', 'Color manipulation']
            },
            { 
                name: 'HSV', 
                method: 'hsv', 
                keys: ['h', 's', 'v'], 
                ranges: { h: [-360, 360], s: [-100, 100], v: [-100, 100] },
                description: 'Hue, Saturation, Value',
                uses: ['Color selection tools', 'Image processing', 'Computer vision', 'Color analysis']
            },
            { 
                name: 'YUV', 
                method: 'yuv', 
                keys: ['y', 'u', 'v'], 
                ranges: { y: [-255, 255], u: [-128, 127], v: [-128, 127] },
                description: 'Luminance, Chrominance',
                uses: ['Video encoding', 'TV broadcasting', 'JPEG compression', 'Digital video']
            },
            { 
                name: 'BGR', 
                method: 'bgr', 
                keys: ['r', 'g', 'b'], 
                ranges: { r: [-255, 255], g: [-255, 255], b: [-255, 255] },
                description: 'Blue, Green, Red (Reversed RGB)',
                uses: ['OpenCV', 'Image processing libraries', 'Computer vision', 'Some cameras']
            },
            { 
                name: 'Grayscale', 
                method: 'grayscale', 
                keys: ['brightness'], 
                ranges: { brightness: [-100, 100] },
                description: 'Grayscale (Luminance)',
                uses: ['Photography', 'Print media', 'Artistic effects', 'Image processing']
            },
            { 
                name: 'Binary', 
                method: 'binary', 
                keys: ['threshold'], 
                ranges: { threshold: [0, 255] },
                description: 'Binary (Black & White)',
                uses: ['Image segmentation', 'OCR preprocessing', 'Edge detection', 'Document scanning']
            },
            { 
                name: 'CMYK', 
                method: 'cmyk', 
                keys: ['c', 'm', 'y', 'k'], 
                ranges: { c: [-100, 100], m: [-100, 100], y: [-100, 100], k: [-100, 100] },
                description: 'Cyan, Magenta, Yellow, Key (Black)',
                uses: ['Printing', 'Publishing', 'Professional printing', 'Color printing']
            },
            { 
                name: 'RGBA', 
                method: 'rgba', 
                keys: ['r', 'g', 'b', 'a'], 
                ranges: { r: [-255, 255], g: [-255, 255], b: [-255, 255], a: [-255, 255] },
                description: 'RGB with Alpha (Transparency)',
                uses: ['Web graphics', 'Transparent images', 'Layering', 'UI design']
            },
            { 
                name: 'YIQ', 
                method: 'yiq', 
                keys: ['y', 'i', 'q'], 
                ranges: { y: [-255, 255], i: [-152, 152], q: [-134, 134] },
                description: 'Luminance, In-phase, Quadrature',
                uses: ['NTSC TV standard', 'Analog television', 'Color TV systems', 'Broadcast video']
            }
        ];

        modelConfigs.forEach(config => {
            // Create model card container
            const modelCard = document.createElement('div');
            modelCard.className = 'model-card';
            modelCard.id = `model-card-${config.method}`;

            // Create left side - controls
            const controlsSide = document.createElement('div');
            controlsSide.className = 'model-controls';
            
            const titleSection = document.createElement('div');
            titleSection.className = 'title-section';
            titleSection.innerHTML = `<h3>${config.name}</h3>`;
            
            // Add description if available
            if (config.description) {
                const desc = document.createElement('p');
                desc.className = 'model-description';
                desc.textContent = config.description;
                titleSection.appendChild(desc);
            }
            
            // Add uses/applications if available
            if (config.uses && config.uses.length > 0) {
                const usesDiv = document.createElement('div');
                usesDiv.className = 'model-uses';
                const usesTitle = document.createElement('strong');
                usesTitle.textContent = 'Used in: ';
                usesDiv.appendChild(usesTitle);
                usesDiv.appendChild(document.createTextNode(config.uses.join(', ')));
                titleSection.appendChild(usesDiv);
            }
            
            controlsSide.appendChild(titleSection);

            // Create controls if this model has them
            if (config.keys.length > 0) {
                const controlsContainer = document.createElement('div');
                controlsContainer.className = 'controls-container';

                config.keys.forEach(key => {
                    const controlItem = document.createElement('div');
                    controlItem.className = 'control-item';
                    const range = config.ranges[key];
                    const modelKey = config.method;
                    const currentValue = this.adjustments[modelKey] && this.adjustments[modelKey][key] !== undefined 
                        ? this.adjustments[modelKey][key] 
                        : 0;
                    
                    controlItem.innerHTML = `
                        <label>${key.toUpperCase()}: <input type="number" id="${modelKey}-${key}" value="${currentValue}" min="${range[0]}" max="${range[1]}" step="1"></label>
                        <input type="range" id="${modelKey}-${key}-range" min="${range[0]}" max="${range[1]}" value="${currentValue}" step="1">
                    `;
                    
                    const rangeInput = controlItem.querySelector('input[type="range"]');
                    const numberInput = controlItem.querySelector('input[type="number"]');
                    
                    rangeInput.addEventListener('input', (e) => {
                        numberInput.value = e.target.value;
                        this.adjustments[modelKey][key] = parseFloat(e.target.value);
                        this.updateImage(config.method);
                    });
                    
                    numberInput.addEventListener('input', (e) => {
                        const val = Math.max(range[0], Math.min(range[1], parseFloat(e.target.value) || 0));
                        rangeInput.value = val;
                        e.target.value = val;
                        this.adjustments[modelKey][key] = val;
                        this.updateImage(config.method);
                    });
                    
                    controlsContainer.appendChild(controlItem);
                });
                controlsSide.appendChild(controlsContainer);
            } else {
                // For Original, just show a message
                const noControlsMsg = document.createElement('p');
                noControlsMsg.className = 'no-controls-msg';
                noControlsMsg.textContent = 'Original image (no adjustments)';
                controlsSide.appendChild(noControlsMsg);
            }

            // Create right side - image with download button
            const imageSide = document.createElement('div');
            imageSide.className = 'model-image';
            
            const imageContainer = document.createElement('div');
            imageContainer.className = 'image-container';
            
            const canvas = document.createElement('canvas');
            canvas.width = this.originalImageData.width;
            canvas.height = this.originalImageData.height;
            canvas.id = `canvas-${config.method}`;
            imageContainer.appendChild(canvas);
            
            // Add download button for individual image
            const downloadBtn = document.createElement('button');
            downloadBtn.className = 'download-btn';
            downloadBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                Download
            `;
            downloadBtn.addEventListener('click', () => this.downloadImage(config.method, config.name));
            imageContainer.appendChild(downloadBtn);
            
            imageSide.appendChild(imageContainer);

            // Combine both sides
            modelCard.appendChild(controlsSide);
            modelCard.appendChild(imageSide);
            modelsContainer.appendChild(modelCard);

            // Convert and display the image
            this.updateImage(config.method);
        });
        
        // Setup download all button
        this.setupDownloadAll();
    }

    downloadImage(method, name) {
        const canvas = document.getElementById(`canvas-${method}`);
        if (!canvas) return;

        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${name.toLowerCase()}-converted.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 'image/png');
    }

    setupDownloadAll() {
        const downloadAllBtn = document.getElementById('downloadAllBtn');
        if (!downloadAllBtn) return;

        downloadAllBtn.addEventListener('click', () => {
            this.downloadAllImages();
        });
    }

    async downloadAllImages() {
        if (typeof JSZip === 'undefined') {
            alert('Download all feature requires JSZip library. Please refresh the page.');
            return;
        }

        const zip = new JSZip();
        const modelConfigs = [
            { name: 'Original', method: 'original' },
            { name: 'RGB', method: 'rgb' },
            { name: 'HSL', method: 'hsl' },
            { name: 'HSV', method: 'hsv' },
            { name: 'YUV', method: 'yuv' },
            { name: 'BGR', method: 'bgr' },
            { name: 'Grayscale', method: 'grayscale' },
            { name: 'Binary', method: 'binary' },
            { name: 'CMYK', method: 'cmyk' },
            { name: 'RGBA', method: 'rgba' },
            { name: 'YIQ', method: 'yiq' }
        ];

        // Show loading state
        const downloadAllBtn = document.getElementById('downloadAllBtn');
        const originalText = downloadAllBtn.innerHTML;
        downloadAllBtn.disabled = true;
        downloadAllBtn.innerHTML = '<span>Preparing...</span>';

        try {
            // Add each image to zip
            for (const config of modelConfigs) {
                const canvas = document.getElementById(`canvas-${config.method}`);
                if (canvas) {
                    const blob = await new Promise((resolve) => {
                        canvas.toBlob(resolve, 'image/png');
                    });
                    if (blob) {
                        zip.file(`${config.name.toLowerCase()}-converted.png`, blob);
                    }
                }
            }

            // Generate zip file
            const zipBlob = await zip.generateAsync({ type: 'blob' });
            const url = URL.createObjectURL(zipBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'color-model-conversions.zip';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error creating zip file:', error);
            alert('Error creating zip file. Please try again.');
        } finally {
            // Restore button state
            downloadAllBtn.disabled = false;
            downloadAllBtn.innerHTML = originalText;
        }
    }

    updateImage(method) {
        if (!this.originalImageData) return;

        const canvas = document.getElementById(`canvas-${method}`);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const imageData = ctx.createImageData(canvas.width, canvas.height);

        this.convertImage(method, imageData);
        ctx.putImageData(imageData, 0, 0);
    }

    convertImage(method, outputImageData) {
        const data = this.originalImageData.data;
        const output = outputImageData.data;
        const adjustments = this.adjustments[method] || {};

        for (let i = 0; i < data.length; i += 4) {
            let r = data[i];
            let g = data[i + 1];
            let b = data[i + 2];
            let a = data[i + 3];

            switch (method) {
                case 'original':
                    output[i] = r;
                    output[i + 1] = g;
                    output[i + 2] = b;
                    output[i + 3] = a;
                    break;

                case 'rgb':
                    [r, g, b] = ColorConverter.adjustRgb(r, g, b, adjustments);
                    output[i] = r;
                    output[i + 1] = g;
                    output[i + 2] = b;
                    output[i + 3] = a;
                    break;

                case 'hsl': {
                    let [h, s, l] = ColorConverter.rgbToHsl(r, g, b);
                    [h, s, l] = ColorConverter.adjustHsl(h, s, l, adjustments);
                    [r, g, b] = ColorConverter.hslToRgb(h, s, l);
                    output[i] = r;
                    output[i + 1] = g;
                    output[i + 2] = b;
                    output[i + 3] = a;
                    break;
                }

                case 'hsv': {
                    let [h, s, v] = ColorConverter.rgbToHsv(r, g, b);
                    [h, s, v] = ColorConverter.adjustHsv(h, s, v, adjustments);
                    [r, g, b] = ColorConverter.hsvToRgb(h, s, v);
                    output[i] = r;
                    output[i + 1] = g;
                    output[i + 2] = b;
                    output[i + 3] = a;
                    break;
                }

                case 'yuv': {
                    let [y, u, v] = ColorConverter.rgbToYuv(r, g, b);
                    [y, u, v] = ColorConverter.adjustYuv(y, u, v, adjustments);
                    [r, g, b] = ColorConverter.yuvToRgb(y, u, v);
                    output[i] = r;
                    output[i + 1] = g;
                    output[i + 2] = b;
                    output[i + 3] = a;
                    break;
                }

                case 'bgr':
                    [r, g, b] = ColorConverter.adjustRgb(r, g, b, adjustments);
                    output[i] = b;
                    output[i + 1] = g;
                    output[i + 2] = r;
                    output[i + 3] = a;
                    break;

                case 'grayscale': {
                    let gray = ColorConverter.rgbToGrayscale(r, g, b);
                    gray = ColorConverter.adjustGrayscale(gray, adjustments);
                    const grayValue = Math.round(gray);
                    output[i] = grayValue;
                    output[i + 1] = grayValue;
                    output[i + 2] = grayValue;
                    output[i + 3] = a;
                    break;
                }

                case 'binary': {
                    let gray = ColorConverter.rgbToBinary(r, g, b);
                    const binaryValue = ColorConverter.adjustBinary(gray, adjustments);
                    output[i] = binaryValue;
                    output[i + 1] = binaryValue;
                    output[i + 2] = binaryValue;
                    output[i + 3] = a;
                    break;
                }

                case 'cmyk': {
                    let [c, m, y, k] = ColorConverter.rgbToCmyk(r, g, b);
                    [c, m, y, k] = ColorConverter.adjustCmyk(c, m, y, k, adjustments);
                    [r, g, b] = ColorConverter.cmykToRgb(c, m, y, k);
                    output[i] = r;
                    output[i + 1] = g;
                    output[i + 2] = b;
                    output[i + 3] = a;
                    break;
                }

                case 'rgba':
                    [r, g, b] = ColorConverter.adjustRgb(r, g, b, adjustments);
                    a = ColorConverter.adjustValue(a, adjustments.a || 0, 0, 255);
                    output[i] = r;
                    output[i + 1] = g;
                    output[i + 2] = b;
                    output[i + 3] = a;
                    break;

                case 'yiq': {
                    let [yiqY, yiqI, yiqQ] = ColorConverter.rgbToYiq(r, g, b);
                    [yiqY, yiqI, yiqQ] = ColorConverter.adjustYiq(yiqY, yiqI, yiqQ, adjustments);
                    [r, g, b] = ColorConverter.yiqToRgb(yiqY, yiqI, yiqQ);
                    output[i] = r;
                    output[i + 1] = g;
                    output[i + 2] = b;
                    output[i + 3] = a;
                    break;
                }
            }
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    new ColorModelConverter();
});

