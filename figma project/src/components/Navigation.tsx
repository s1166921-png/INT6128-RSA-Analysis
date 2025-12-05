import { Car, Home, BookOpen, Activity, ClipboardCheck } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navigation({ currentPage, setCurrentPage }: NavigationProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'lesson1', label: 'Lesson 1', icon: BookOpen },
    { id: 'lesson2', label: 'Lesson 2', icon: BookOpen },
    { id: 'lesson3', label: 'Lesson 3', icon: BookOpen },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'assessment', label: 'Assessment', icon: ClipboardCheck },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <Car className="text-indigo-600" size={32} />
            <div>
              <h1 className="text-indigo-600">Autonomous Driving & Computational Thinking</h1>
              <p className="text-gray-600 text-sm">INT6064 - Interactive Learning Module</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                  currentPage === item.id
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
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
