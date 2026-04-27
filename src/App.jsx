import { useEffect, useState } from 'react';
import IntroAnimation from './components/IntroAnimation';
import Home from './pages/Home';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    document.body.style.overflow = showIntro ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  return (
    <div className="relative min-h-screen">
      <Home />
      {showIntro ? <IntroAnimation onComplete={() => setShowIntro(false)} /> : null}
    </div>
  );
}
