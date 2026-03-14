import { useState } from 'react';

export default function UrlShortener() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const shorten = async () => {
    setError('');
    setResult(null);
    if (!url.trim()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const copy = () => {
    if (result) navigator.clipboard.writeText(result.shortUrl);
  };

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">URL Shortener</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="url"
          placeholder="https://example.com/very-long-url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && shorten()}
          className="flex-1 px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-sm focus:outline-none focus:border-indigo-500"
        />
        <button
          onClick={shorten}
          disabled={loading}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-sm font-medium transition-colors"
        >
          {loading ? '...' : 'Shorten'}
        </button>
      </div>

      {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

      {result && (
        <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
          <p className="text-xs text-gray-500 mb-1">Shortened URL</p>
          <div className="flex items-center gap-2">
            <code className="flex-1 text-indigo-400 text-sm break-all">{result.shortUrl}</code>
            <button
              onClick={copy}
              className="shrink-0 px-3 py-1 rounded-md bg-gray-700 hover:bg-gray-600 text-xs transition-colors"
            >
              Copy
            </button>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Note: Links are stored in server memory and will reset on restart.
          </p>
        </div>
      )}
    </div>
  );
}
