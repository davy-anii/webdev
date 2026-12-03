// App.jsx
// Main application shell: renders the warm editorial-morphism background, top bar,
// sidebar lesson list, and the currently selected lesson or Glossary page.

import { useState } from 'react';
import SidebarNav from './components/SidebarNav';
import Lesson1WebDev from './lessons/Lesson1WebDev';
import Lesson2Components from './lessons/Lesson2Components';
import Lesson3State from './lessons/Lesson3State';
import Lesson4Hooks from './lessons/Lesson4Hooks';
import Lesson5HowReactWorks from './lessons/Lesson5HowReactWorks';
import Lesson6Events from './lessons/Lesson6Events';
import Lesson7HttpRequest from './lessons/Lesson7HttpRequest';
import Lesson8FetchingReact from './lessons/Lesson8FetchingReact';
import Lesson9NodeExpress from './lessons/Lesson9NodeExpress';
import Lesson10FullFlow from './lessons/Lesson10FullFlow';
import GlossaryPage from './lessons/GlossaryPage';
import QuickRefPage from './lessons/QuickRefPage';
import LiveCodeStudio from './lessons/LiveCodeStudio';

const ITEMS = [
  { id: 'lesson-1', num: 1, shortTitle: 'What is web dev?', Component: Lesson1WebDev },
  { id: 'lesson-2', num: 2, shortTitle: 'Components & Props', Component: Lesson2Components },
  { id: 'lesson-3', num: 3, shortTitle: 'State (useState)', Component: Lesson3State },
  { id: 'lesson-4', num: 4, shortTitle: 'Hooks & Custom Hooks', Component: Lesson4Hooks },
  { id: 'lesson-5', num: 5, shortTitle: 'How React Works', Component: Lesson5HowReactWorks },
  { id: 'lesson-6', num: 6, shortTitle: 'Events: JS vs React', Component: Lesson6Events },
  { id: 'lesson-7', num: 7, shortTitle: 'HTTP Requests', Component: Lesson7HttpRequest },
  { id: 'lesson-8', num: 8, shortTitle: 'Fetching in React', Component: Lesson8FetchingReact },
  { id: 'lesson-9', num: 9, shortTitle: 'Node.js & Express', Component: Lesson9NodeExpress },
  { id: 'lesson-10', num: 10, shortTitle: 'Putting It Together', Component: Lesson10FullFlow },
  { id: 'studio', num: null, shortTitle: 'Live Code Studio', Component: null },
  { id: 'quickref', num: null, shortTitle: 'React & JS Cheat Sheet', Component: null },
  { id: 'glossary', num: null, shortTitle: 'Glossary (A–Z)', Component: null },
];

export default function App() {
  const [activeId, setActiveId] = useState('lesson-1');

  const currentIndex = ITEMS.findIndex((item) => item.id === activeId);
  const currentItem = ITEMS[currentIndex];

  function goToIndex(idx) {
    if (idx >= 0 && idx < ITEMS.length) {
      setActiveId(ITEMS[idx].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  const ActiveLesson = currentItem.Component;

  return (
    <>
      {/* Warm Ambient Orbs & Dot Grid */}
      <div className="aurora-canvas" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
      </div>
      <div className="grid-overlay" aria-hidden="true" />

      <div className="app-shell-wide">
        <header className="glass topbar">
          <div className="brand">
            <div className="brand-dot" />
            <h1>WebDev.Init()</h1>
            <span>FRONTEND LIVE SESSION</span>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              className={activeId === 'studio' ? 'btn-funky' : 'btn-ghost'}
              onClick={() => setActiveId('studio')}
            >
              Live Code Studio
            </button>
            <button
              className={activeId === 'quickref' ? 'btn-funky' : 'btn-ghost'}
              onClick={() => setActiveId('quickref')}
            >
              Cheat Sheet
            </button>
            <button
              className={activeId === 'glossary' ? 'btn-funky' : 'btn-ghost'}
              onClick={() => setActiveId('glossary')}
            >
              Glossary (A–Z)
            </button>
          </div>
        </header>

        <div className="workspace-grid">
          <SidebarNav
            items={ITEMS}
            activeId={activeId}
            onSelect={(id) => {
              setActiveId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          <main>
            {activeId === 'glossary' ? (
              <GlossaryPage onBack={() => setActiveId('lesson-10')} />
            ) : activeId === 'quickref' ? (
              <QuickRefPage onBack={() => setActiveId('lesson-10')} />
            ) : activeId === 'studio' ? (
              <LiveCodeStudio onBack={() => setActiveId('lesson-1')} />
            ) : (
              <ActiveLesson
                hasPrev={currentIndex > 0}
                hasNext={currentIndex < ITEMS.length - 1}
                onPrev={() => goToIndex(currentIndex - 1)}
                onNext={() => goToIndex(currentIndex + 1)}
              />
            )}
          </main>
        </div>
      </div>
    </>
  );
}
