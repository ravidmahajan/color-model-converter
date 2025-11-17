// Color space conversion utilities

class ColorConverter {
    // RGB to other color spaces
    static rgbToHsl(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                case g: h = ((b - r) / d + 2) / 6; break;
                case b: h = ((r - g) / d + 4) / 6; break;
            }
        }
        return [h * 360, s * 100, l * 100];
    }

    static hslToRgb(h, s, l) {
        h /= 360;
        s /= 100;
        l /= 100;
        let r, g, b;

        if (s === 0) {
            r = g = b = l;
        } else {
            const hue2rgb = (p, q, t) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1/6) return p + (q - p) * 6 * t;
                if (t < 1/2) return q;
                if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                return p;
            };
            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            r = hue2rgb(p, q, h + 1/3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1/3);
        }
        return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
    }

    static rgbToHsv(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, v = max;
        const d = max - min;
        s = max === 0 ? 0 : d / max;

        if (max === min) {
            h = 0;
        } else {
            switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                case g: h = ((b - r) / d + 2) / 6; break;
                case b: h = ((r - g) / d + 4) / 6; break;
            }
        }
        return [h * 360, s * 100, v * 100];
    }

    static hsvToRgb(h, s, v) {
        h /= 360;
        s /= 100;
        v /= 100;
        let r, g, b;
        const i = Math.floor(h * 6);
        const f = h * 6 - i;
        const p = v * (1 - s);
        const q = v * (1 - f * s);
        const t = v * (1 - (1 - f) * s);

        switch (i % 6) {
            case 0: r = v; g = t; b = p; break;
            case 1: r = q; g = v; b = p; break;
            case 2: r = p; g = v; b = t; break;
            case 3: r = p; g = q; b = v; break;
            case 4: r = t; g = p; b = v; break;
            case 5: r = v; g = p; b = q; break;
        }
        return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
    }

    static rgbToYuv(r, g, b) {
        const y = 0.299 * r + 0.587 * g + 0.114 * b;
        const u = -0.14713 * r - 0.28886 * g + 0.436 * b;
        const v = 0.615 * r - 0.51499 * g - 0.10001 * b;
        return [y, u, v];
    }

    static yuvToRgb(y, u, v) {
        let r = y + 1.13983 * v;
        let g = y - 0.39465 * u - 0.58060 * v;
        let b = y + 2.03211 * u;
        r = Math.max(0, Math.min(255, Math.round(r)));
        g = Math.max(0, Math.min(255, Math.round(g)));
        b = Math.max(0, Math.min(255, Math.round(b)));
        return [r, g, b];
    }

    static rgbToYiq(r, g, b) {
        const y = 0.299 * r + 0.587 * g + 0.114 * b;
        const i = 0.596 * r - 0.275 * g - 0.321 * b;
        const q = 0.212 * r - 0.523 * g + 0.311 * b;
        return [y, i, q];
    }

    static yiqToRgb(y, i, q) {
        let r = y + 0.956 * i + 0.621 * q;
        let g = y - 0.272 * i - 0.647 * q;
        let b = y - 1.106 * i + 1.703 * q;
        r = Math.max(0, Math.min(255, Math.round(r)));
        g = Math.max(0, Math.min(255, Math.round(g)));
        b = Math.max(0, Math.min(255, Math.round(b)));
        return [r, g, b];
    }

    static rgbToCmyk(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;
        const k = 1 - Math.max(r, g, b);
        if (k === 1) return [0, 0, 0, 100];
        const c = (1 - r - k) / (1 - k) * 100;
        const m = (1 - g - k) / (1 - k) * 100;
        const y = (1 - b - k) / (1 - k) * 100;
        return [c, m, y, k * 100];
    }

    static cmykToRgb(c, m, y, k) {
        c /= 100;
        m /= 100;
        y /= 100;
        k /= 100;
        const r = Math.round(255 * (1 - c) * (1 - k));
        const g = Math.round(255 * (1 - m) * (1 - k));
        const b = Math.round(255 * (1 - y) * (1 - k));
        return [r, g, b];
    }

    static rgbToGrayscale(r, g, b) {
        // Convert RGB to grayscale using luminance formula
        return 0.299 * r + 0.587 * g + 0.114 * b;
    }

    static adjustGrayscale(gray, adjustments) {
        // Adjust brightness (add/subtract from grayscale value)
        const brightness = adjustments.brightness !== undefined ? adjustments.brightness : 0;
        return this.adjustValue(gray, brightness, 0, 255);
    }

    static rgbToBinary(r, g, b) {
        // Convert RGB to grayscale first, then to binary
        const gray = 0.299 * r + 0.587 * g + 0.114 * b;
        return gray;
    }

    static adjustBinary(gray, adjustments) {
        // Apply threshold to convert grayscale to binary (0 or 255)
        const threshold = adjustments.threshold !== undefined ? adjustments.threshold : 127;
        return gray > threshold ? 255 : 0;
    }

    // Apply adjustments to color values
    static adjustValue(value, adjustment, min, max) {
        return Math.max(min, Math.min(max, value + adjustment));
    }

    static adjustRgb(r, g, b, adjustments) {
        r = this.adjustValue(r, adjustments.r || 0, 0, 255);
        g = this.adjustValue(g, adjustments.g || 0, 0, 255);
        b = this.adjustValue(b, adjustments.b || 0, 0, 255);
        return [r, g, b];
    }

    static adjustHsl(h, s, l, adjustments) {
        h = this.adjustValue(h, adjustments.h || 0, 0, 360);
        s = this.adjustValue(s, adjustments.s || 0, 0, 100);
        l = this.adjustValue(l, adjustments.l || 0, 0, 100);
        return [h, s, l];
    }

    static adjustHsv(h, s, v, adjustments) {
        h = this.adjustValue(h, adjustments.h || 0, 0, 360);
        s = this.adjustValue(s, adjustments.s || 0, 0, 100);
        v = this.adjustValue(v, adjustments.v || 0, 0, 100);
        return [h, s, v];
    }

    static adjustYuv(y, u, v, adjustments) {
        y = this.adjustValue(y, adjustments.y || 0, 0, 255);
        u = this.adjustValue(u, adjustments.u || 0, -128, 127);
        v = this.adjustValue(v, adjustments.v || 0, -128, 127);
        return [y, u, v];
    }

    static adjustYiq(y, i, q, adjustments) {
        y = this.adjustValue(y, adjustments.y || 0, 0, 255);
        i = this.adjustValue(i, adjustments.i || 0, -152, 152);
        q = this.adjustValue(q, adjustments.q || 0, -134, 134);
        return [y, i, q];
    }

    static adjustCmyk(c, m, y, k, adjustments) {
        c = this.adjustValue(c, adjustments.c || 0, 0, 100);
        m = this.adjustValue(m, adjustments.m || 0, 0, 100);
        y = this.adjustValue(y, adjustments.y || 0, 0, 100);
        k = this.adjustValue(k, adjustments.k || 0, 0, 100);
        return [c, m, y, k];
    }

}

