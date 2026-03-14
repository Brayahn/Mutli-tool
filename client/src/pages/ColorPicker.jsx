import { useState } from 'react';

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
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
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export default function ColorPicker() {
  const [hex, setHex] = useState('#6366f1');

  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

  const values = [
    { label: 'HEX', value: hex },
    { label: 'RGB', value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
    { label: 'HSL', value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
  ];

  const copy = (text) => navigator.clipboard.writeText(text);

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Color Picker</h1>

      <div
        className="w-full h-40 rounded-xl border border-gray-700 mb-4"
        style={{ backgroundColor: hex }}
      />

      <input
        type="color"
        value={hex}
        onChange={(e) => setHex(e.target.value)}
        className="w-full h-12 rounded-lg cursor-pointer border-0 bg-transparent"
      />

      <div className="mt-4 flex flex-col gap-2">
        {values.map((v) => (
          <div
            key={v.label}
            className="flex items-center justify-between p-3 rounded-lg bg-gray-800 border border-gray-700"
          >
            <span className="text-xs font-semibold text-gray-500 w-10">{v.label}</span>
            <span className="font-mono text-sm">{v.value}</span>
            <button
              onClick={() => copy(v.value)}
              className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
            >
              Copy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
