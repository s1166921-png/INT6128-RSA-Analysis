import { useState } from 'react';
import { Menu, X, Shield, Lock, Calculator, BookOpen, AlertTriangle, CheckCircle, FileText } from 'lucide-react';
import CourseOverview from './components/CourseOverview';
import RSAFundamentals from './components/RSAFundamentals';
import Question1 from './components/Question1';
import Question2 from './components/Question2';
import Question3 from './components/Question3';
import Question4 from './components/Question4';
import InteractiveCalculator from './components/InteractiveCalculator';
import DefenseSolutions from './components/DefenseSolutions';
import SummaryReferences from './components/SummaryReferences';

export default function App() {
  const [currentSection, setCurrentSection] = useState('overview');
  const [menuOpen, setMenuOpen] = useState(false);

  const sections = [
    { id: 'overview', name: 'Course Overview', icon: BookOpen },
    { id: 'fundamentals', name: 'RSA Fundamentals', icon: Shield },
    { id: 'question1', name: 'Q1: Co-prime Requirements', icon: Lock },
    { id: 'question2', name: 'Q2: Extended Euclid Algorithm', icon: Calculator },
    { id: 'question3', name: 'Q3: Encryption & Decryption', icon: Lock },
    { id: 'question4', name: 'Q4: Protocol Analysis', icon: AlertTriangle },
    { id: 'calculator', name: 'Interactive Calculator', icon: Calculator },
    { id: 'defense', name: 'Defense Solutions', icon: CheckCircle },
    { id: 'summary', name: 'Summary & References', icon: FileText },
  ];

  const renderSection = () => {
    switch (currentSection) {
      case 'overview':
        return <CourseOverview />;
      case 'fundamentals':
        return <RSAFundamentals />;
      case 'question1':
        return <Question1 />;
      case 'question2':
        return <Question2 />;
      case 'question3':
        return <Question3 />;
      case 'question4':
        return <Question4 />;
      case 'calculator':
        return <InteractiveCalculator />;
      case 'defense':
        return <DefenseSolutions />;
      case 'summary':
        return <SummaryReferences />;
      default:
        return <CourseOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-sm border-b border-blue-500/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-blue-400" />
              <div>
                <h1 className="text-white">RSA Cryptography</h1>
                <p className="text-blue-300 text-sm">INT6128 - Cybersecurity Analysis</p>
              </div>
            </div>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-white p-2 hover:bg-slate-800 rounded-lg"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Navigation Sidebar */}
          <nav
            className={`lg:w-64 ${
              menuOpen ? 'block' : 'hidden'
            } lg:block space-y-2 lg:sticky lg:top-24 lg:self-start`}
          >
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => {
                    setCurrentSection(section.id);
                    setMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    currentSection === section.id
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                      : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{section.name}</span>
                </button>
              );
            })}
          </nav>

          {/* Main Content */}
          <main className="flex-1 lg:min-h-screen">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-blue-500/30 p-8 shadow-2xl">
              {renderSection()}
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900/80 border-t border-blue-500/30 mt-16 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>INT6128 Individual Assessment - The Education University of Hong Kong</p>
          <p className="mt-2">Department of Mathematics and Information Technology</p>
        </div>
      </footer>
    </div>
  );
}
