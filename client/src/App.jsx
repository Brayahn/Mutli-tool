import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import JsonFormatter from './pages/JsonFormatter';
import MarkdownPreviewer from './pages/MarkdownPreviewer';
import ColorPicker from './pages/ColorPicker';
import LoremGenerator from './pages/LoremGenerator';
import QrCodeGenerator from './pages/QrCodeGenerator';
import UrlShortener from './pages/UrlShortener';
import UnitConverter from './pages/UnitConverter';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Navbar onToggleSidebar={() => setSidebarOpen((o) => !o)} />
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="pt-14 lg:pl-60">
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tools/json-formatter" element={<JsonFormatter />} />
            <Route path="/tools/markdown-previewer" element={<MarkdownPreviewer />} />
            <Route path="/tools/color-picker" element={<ColorPicker />} />
            <Route path="/tools/lorem-generator" element={<LoremGenerator />} />
            <Route path="/tools/qr-code-generator" element={<QrCodeGenerator />} />
            <Route path="/tools/url-shortener" element={<UrlShortener />} />
            <Route path="/tools/unit-converter" element={<UnitConverter />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
