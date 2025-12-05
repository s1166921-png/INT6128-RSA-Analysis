import { Home, BookOpen, FlaskConical, Pencil, CheckSquare } from 'lucide-react';

type Page = 'home' | 'lesson1' | 'lesson2' | 'lesson3' | 'activity' | 'assessment';

interface NavigationProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const navItems = [
    { id: 'home' as Page, label: 'Home', icon: Home },
    { id: 'lesson1' as Page, label: 'Lesson 1', icon: BookOpen },
    { id: 'lesson2' as Page, label: 'Lesson 2', icon: BookOpen },
    { id: 'lesson3' as Page, label: 'Lesson 3', icon: BookOpen },
    { id: 'activity' as Page, label: 'Activity', icon: Pencil },
    { id: 'assessment' as Page, label: 'Assessment', icon: CheckSquare },
  ];

  return (
    <nav style={{
      backgroundColor: 'white',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '1rem 2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '2rem',
        flexWrap: 'wrap'
      }}>
        <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1e293b' }}>
          🚗 Autonomous Driving & CT
        </div>
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          flex: 1,
          flexWrap: 'wrap'
        }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: isActive ? '#3b82f6' : 'transparent',
                  color: isActive ? 'white' : '#64748b',
                  border: 'none',
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s',
                  fontSize: '0.9375rem',
                  fontWeight: isActive ? 'bold' : 'normal'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = '#f1f5f9';
                    e.currentTarget.style.color = '#1e293b';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#64748b';
                  }
                }}
              >
                <Icon size={18} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
