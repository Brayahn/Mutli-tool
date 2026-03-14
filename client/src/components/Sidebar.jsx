import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Sidebar({ open, onClose }) {
  const [tools, setTools] = useState([]);

  useEffect(() => {
    fetch('/api/tools')
      .then((res) => res.json())
      .then(setTools)
      .catch(() => {});
  }, []);

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-14 left-0 z-20 h-[calc(100vh-3.5rem)] w-60 bg-gray-950 border-r border-gray-800 overflow-y-auto transition-transform duration-200 ${
          open ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="p-3">
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Tools
          </p>
          <nav className="flex flex-col gap-0.5">
            {tools.map((tool) => (
              <NavLink
                key={tool.id}
                to={tool.route}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-400 font-medium'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                  }`
                }
              >
                <span className="w-6 text-center text-base">{tool.icon}</span>
                {tool.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
