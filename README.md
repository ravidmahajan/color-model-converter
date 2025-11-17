# Color Model Converter

A web application for converting images between multiple color models with independent adjustment controls.

## Features

- **Multiple Color Models**: Convert images to 11 different color models:
  - RGB (Red, Green, Blue)
  - HSL (Hue, Saturation, Lightness)
  - HSV (Hue, Saturation, Value)
  - YUV (Luminance, Chrominance)
  - BGR (Blue, Green, Red - reversed RGB)
  - Grayscale (Luminance with brightness control)
  - Binary (Black and White with threshold control)
  - CMYK (Cyan, Magenta, Yellow, Key/Black)
  - RGBA (RGB with Alpha channel)
  - YIQ (Luminance, In-phase, Quadrature)

- **Independent Adjustments**: Each color model has its own adjustment controls that don't affect other models
- **Real-time Preview**: See all converted images displayed simultaneously on the screen
- **Side-by-Side Layout**: Controls and converted images displayed together for each color model
- **Download Options**: Download individual images or all images as a ZIP file
- **Color Model Information**: Each model includes description and common use cases
- **Drag & Drop**: Easy image upload via drag and drop or file selection
- **Modern UI**: Clean, responsive design with intuitive controls

## Usage

1. **Open the Application**: Simply open `index.html` in a modern web browser (Chrome, Firefox, Edge, Safari)

2. **Upload an Image**: 
   - Click on the upload area, or
   - Drag and drop an image file onto the upload area
   - Supported formats: PNG, JPG, GIF (up to 10MB)

3. **Adjust Color Models**: 
   - Use the sliders or number inputs to adjust values for each color model
   - Each color model's adjustments are independent
   - Changes are applied in real-time

4. **View Results**: 
   - All converted images are displayed side-by-side with their controls
   - Each color model shows its description and common applications
   - The original image is shown first, followed by all color model conversions

## Color Model Controls

### RGB
- **R**: Red channel adjustment (-255 to 255)
- **G**: Green channel adjustment (-255 to 255)
- **B**: Blue channel adjustment (-255 to 255)

### HSL
- **H**: Hue adjustment (0 to 360 degrees)
- **S**: Saturation adjustment (0 to 100%)
- **L**: Lightness adjustment (0 to 100%)

### HSV
- **H**: Hue adjustment (0 to 360 degrees)
- **S**: Saturation adjustment (0 to 100%)
- **V**: Value adjustment (0 to 100%)

### YUV
- **Y**: Luminance adjustment (0 to 255)
- **U**: Chrominance U adjustment (-128 to 127)
- **V**: Chrominance V adjustment (-128 to 127)

### BGR
- **R**: Red channel adjustment (affects blue in BGR)
- **G**: Green channel adjustment
- **B**: Blue channel adjustment (affects red in BGR)

### Grayscale
- **Brightness**: Brightness adjustment for grayscale conversion (-100 to 100)
- Converts RGB to grayscale using luminance formula (0.299×R + 0.587×G + 0.114×B)
- Used in: Photography, Print media, Artistic effects, Image processing

### Binary
- **Threshold**: Threshold value for binary conversion (0 to 255)
- Pixels above threshold become white (255), below become black (0)
- Used in: Image segmentation, OCR preprocessing, Edge detection, Document scanning

### CMYK
- **C**: Cyan adjustment (0 to 100%)
- **M**: Magenta adjustment (0 to 100%)
- **Y**: Yellow adjustment (0 to 100%)
- **K**: Key/Black adjustment (0 to 100%)

### RGBA
- **R**: Red channel adjustment
- **G**: Green channel adjustment
- **B**: Blue channel adjustment
- **A**: Alpha/Opacity adjustment (0 to 255)

### YIQ
- **Y**: Luminance adjustment (0 to 255)
- **I**: In-phase adjustment (-152 to 152)
- **Q**: Quadrature adjustment (-134 to 134)

## Technical Details

- **Pure JavaScript**: No external dependencies required
- **Canvas API**: Uses HTML5 Canvas for image processing
- **Client-side Processing**: All conversions happen in the browser
- **Responsive Design**: Works on desktop and mobile devices

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Edge
- Safari
- Opera

## File Structure

```
Color Model/
├── index.html              # Main HTML file
├── styles.css              # CSS styling
├── app.js                  # Main application logic
├── color-conversions.js    # Color space conversion functions
└── README.md              # This file
```

## How It Works

1. The uploaded image is loaded into a canvas element
2. Pixel data is extracted from the original image
3. For each color model:
   - Pixels are converted from RGB to the target color space
   - Adjustments are applied to the converted values
   - Values are converted back to RGB for display
4. All converted images are rendered simultaneously
5. Each color model conversion starts from the original image, ensuring independence

## Notes

- Large images may take a moment to process
- All adjustments are additive (added to the original values)
- The original image is always preserved and shown first
- **Grayscale**: Converts to continuous shades of gray (0-255) with brightness adjustment
- **Binary**: Converts to pure black (0) or white (255) based on a threshold value
- Each color model includes a description and common use cases

