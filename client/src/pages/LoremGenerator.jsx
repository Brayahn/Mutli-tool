import { useState } from 'react';

const SENTENCES = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  'Nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
  'Eu fugiat nulla pariatur.',
  'Excepteur sint occaecat cupidatat non proident.',
  'Sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Curabitur pretium tincidunt lacus nunc pellentesque.',
  'Mauris blandit aliquet elit eget tincidunt nibh pulvinar.',
];

function generateParagraph() {
  const count = 4 + Math.floor(Math.random() * 4);
  const shuffled = [...SENTENCES].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).join(' ');
}

export default function LoremGenerator() {
  const [count, setCount] = useState(3);
  const [text, setText] = useState('');

  const generate = () => {
    const paragraphs = Array.from({ length: count }, generateParagraph);
    setText(paragraphs.join('\n\n'));
  };

  const copy = () => {
    if (text) navigator.clipboard.writeText(text);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Lorem Ipsum Generator</h1>

      <div className="flex items-center gap-3 mb-4">
        <label className="text-sm text-gray-400">Paragraphs:</label>
        <input
          type="number"
          min={1}
          max={20}
          value={count}
          onChange={(e) => setCount(Math.max(1, Math.min(20, +e.target.value)))}
          className="w-20 px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-sm focus:outline-none focus:border-indigo-500"
        />
        <button onClick={generate} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium transition-colors">
          Generate
        </button>
        <button onClick={copy} className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm font-medium transition-colors">
          Copy
        </button>
      </div>

      {text && (
        <div className="p-4 rounded-lg bg-gray-800 border border-gray-700 text-sm leading-relaxed whitespace-pre-line">
          {text}
        </div>
      )}
    </div>
  );
}
