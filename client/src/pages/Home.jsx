import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

export default function Home() {
  const [tools, setTools] = useState([]);
  const heroRef = useRef(null);
  const subtitleRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    fetch('/api/tools')
      .then((res) => res.json())
      .then(setTools)
      .catch(() => {});
  }, []);

  // Animate hero text on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(heroRef.current, {
        y: -40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
      gsap.from(subtitleRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: 'power3.out',
      });
    });
    return () => ctx.revert();
  }, []);

  // Staggered card entrance when tools load
  useEffect(() => {
    if (!tools.length || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.tool-card');
    const ctx = gsap.context(() => {
      gsap.from(cards, {
        y: 60,
        opacity: 0,
        scale: 0.9,
        duration: 0.5,
        stagger: 0.08,
        ease: 'back.out(1.4)',
        delay: 0.4,
      });
    });
    return () => ctx.revert();
  }, [tools]);

  // Hover pop animation
  const onCardEnter = (e) => {
    gsap.to(e.currentTarget, { scale: 1.05, duration: 0.25, ease: 'power2.out' });
    gsap.to(e.currentTarget.querySelector('.tool-icon'), {
      y: -6,
      rotate: 8,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const onCardLeave = (e) => {
    gsap.to(e.currentTarget, { scale: 1, duration: 0.25, ease: 'power2.inOut' });
    gsap.to(e.currentTarget.querySelector('.tool-icon'), {
      y: 0,
      rotate: 0,
      duration: 0.3,
      ease: 'power2.inOut',
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 ref={heroRef} className="text-3xl font-bold mb-2">
        Welcome to Brian's Free Multi-Tool Hub
      </h1>
      <p ref={subtitleRef} className="text-gray-400 mb-8">
        A collection of handy developer & everyday utilities — pick a tool from the sidebar or below.
      </p>

      <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <Link
            key={tool.id}
            to={tool.route}
            onMouseEnter={onCardEnter}
            onMouseLeave={onCardLeave}
            className="tool-card group flex flex-col items-center gap-3 p-6 rounded-xl bg-gray-800/60 border border-gray-700/50 hover:border-indigo-500/50 hover:bg-gray-800"
          >
            <span className="tool-icon text-3xl">{tool.icon}</span>
            <span className="font-medium text-gray-200 group-hover:text-indigo-400 transition-colors">
              {tool.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
