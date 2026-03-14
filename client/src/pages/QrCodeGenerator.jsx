import { useState, useRef } from 'react';
import QRCode from 'qrcode';

export default function QrCodeGenerator() {
  const [input, setInput] = useState('');
  const canvasRef = useRef(null);
  const [generated, setGenerated] = useState(false);

  const generate = async () => {
    if (!input.trim()) return;
    try {
      await QRCode.toCanvas(canvasRef.current, input, {
        width: 280,
        margin: 2,
        color: { dark: '#e0e7ff', light: '#1f2937' },
      });
      setGenerated(true);
    } catch {
      setGenerated(false);
    }
  };

  const download = () => {
    if (!canvasRef.current || !generated) return;
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">QR Code Generator</h1>

      <input
        type="text"
        placeholder="Enter text or URL..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && generate()}
        className="w-full px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-sm focus:outline-none focus:border-indigo-500 mb-3"
      />

      <div className="flex gap-2 mb-4">
        <button onClick={generate} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium transition-colors">
          Generate
        </button>
        {generated && (
          <button onClick={download} className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm font-medium transition-colors">
            Download PNG
          </button>
        )}
      </div>

      <div className="flex justify-center p-4 rounded-lg bg-gray-800 border border-gray-700">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
