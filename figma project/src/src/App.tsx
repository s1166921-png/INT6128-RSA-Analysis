import { useState } from 'react';
import Navigation from './components/Navigation.tsx';
import Home from './components/Home.tsx';
import Lesson1 from './components/Lesson1.tsx';
import Lesson2 from './components/Lesson2.tsx';
import Lesson3 from './components/Lesson3.tsx';
import Activity from './components/Activity.tsx';
import Assessment from './components/Assessment.tsx';

type Page = 'home' | 'lesson1' | 'lesson2' | 'lesson3' | 'activity' | 'assessment';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'lesson1':
        return <Lesson1 onNavigate={setCurrentPage} />;
      case 'lesson2':
        return <Lesson2 onNavigate={setCurrentPage} />;
      case 'lesson3':
        return <Lesson3 onNavigate={setCurrentPage} />;
      case 'activity':
        return <Activity onNavigate={setCurrentPage} />;
      case 'assessment':
        return <Assessment onNavigate={setCurrentPage} />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9' }}>
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  );
}