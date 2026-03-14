import { Link } from 'react-router-dom';

export default function Navbar({ onToggleSidebar }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between h-14 px-4 bg-gray-950 border-b border-gray-800">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-1.5 rounded-md hover:bg-gray-800 lg:hidden"
          aria-label="Toggle sidebar"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <Link to="/" className="text-lg font-bold tracking-tight text-white hover:text-indigo-400 transition-colors">
          ⚡ Multi-Tool Hub
        </Link>
      </div>
      <a
        href="https://github.com/brayahn"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-gray-400 hover:text-white transition-colors"
      >
        GitHub ↗
      </a>
    </nav>
  );
}
