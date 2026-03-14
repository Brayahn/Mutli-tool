import { useState } from 'react';

export default function JsonFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const format = () => {
    setError('');
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
    } catch (e) {
      setError(e.message);
      setOutput('');
    }
  };

  const minify = () => {
    setError('');
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
    } catch (e) {
      setError(e.message);
      setOutput('');
    }
  };

  const copy = () => {
    if (output) navigator.clipboard.writeText(output);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">JSON Formatter</h1>

      <textarea
        className="w-full h-48 p-3 rounded-lg bg-gray-800 border border-gray-700 font-mono text-sm focus:outline-none focus:border-indigo-500 resize-y"
        placeholder="Paste your JSON here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div className="flex gap-2 my-3">
        <button onClick={format} className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium transition-colors">
          Format
        </button>
        <button onClick={minify} className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm font-medium transition-colors">
          Minify
        </button>
        <button onClick={copy} className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-sm font-medium transition-colors">
          Copy
        </button>
      </div>

      {error && (
        <p className="mb-3 text-sm text-red-400">⚠ {error}</p>
      )}

      {output && (
        <pre className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 font-mono text-sm overflow-x-auto whitespace-pre">
          {output}
        </pre>
      )}
    </div>
  );
}
