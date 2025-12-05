import { Filter, GitBranch, Code, ArrowRight, ArrowLeft, Lightbulb } from 'lucide-react';

type Page = 'home' | 'lesson1' | 'lesson2' | 'lesson3' | 'activity' | 'assessment';

interface Lesson3Props {
  onNavigate: (page: Page) => void;
}

export default function Lesson3({ onNavigate }: Lesson3Props) {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
          Lesson 3: Abstraction & Algorithm Design
        </h1>
        <p style={{ fontSize: '1.125rem', opacity: 0.9 }}>Duration: 45 minutes</p>
      </div>

      {/* Learning Objectives */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          🎯 Learning Objectives
        </h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {[
            'Master the concept and application of abstraction',
            'Learn to design clear and effective algorithms',
            'Understand how to express solutions using pseudocode',
            'Be able to create algorithm flowcharts'
          ].map((objective, index) => (
            <li key={index} style={{
              padding: '1rem',
              marginBottom: '0.75rem',
              backgroundColor: '#fef3c7',
              borderRadius: '0.5rem',
              borderLeft: '4px solid #f59e0b',
              color: '#1e293b'
            }}>
              ✓ {objective}
            </li>
          ))}
        </ul>
      </div>

      {/* Section 1: Abstraction */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <Filter size={32} style={{ color: '#f59e0b' }} />
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#1e293b' }}>
            🎯 Abstraction Explained
          </h2>
        </div>

        <p style={{ color: '#475569', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '1.0625rem' }}>
          Abstraction is the process of hiding unnecessary details and focusing only on the most important information.
          Just like a map doesn't show every tree and rock but only displays roads, buildings and other key information,
          abstraction helps us focus on the core of solving problems.
        </p>

        <div style={{
          backgroundColor: '#fffbeb',
          padding: '2rem',
          borderRadius: '0.75rem',
          marginBottom: '2rem',
          border: '2px solid #f59e0b'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#92400e', marginBottom: '1.5rem' }}>
            Comparison: Without Abstraction vs With Abstraction
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div style={{
              backgroundColor: '#fef2f2',
              padding: '1.5rem',
              borderRadius: '0.75rem',
              border: '2px solid #ef4444'
            }}>
              <h4 style={{ color: '#991b1b', fontWeight: 'bold', marginBottom: '1rem' }}>
                ❌ Without Abstraction (Information Overload)
              </h4>
              <ul style={{ color: '#dc2626', fontSize: '0.9375rem', lineHeight: 1.8, paddingLeft: '1.5rem' }}>
                <li>Vehicle brand: Tesla Model 3</li>
                <li>Color: Blue</li>
                <li>Distance: 15.234567 meters</li>
                <li>Speed: 45.8932 km/h</li>
                <li>License plate: ABC-1234</li>
                <li>Number of passengers: 2</li>
              </ul>
            </div>
            <div style={{
              backgroundColor: '#f0fdf4',
              padding: '1.5rem',
              borderRadius: '0.75rem',
              border: '2px solid #10b981'
            }}>
              <h4 style={{ color: '#166534', fontWeight: 'bold', marginBottom: '1rem' }}>
                ✅ With Abstraction (Key Information)
              </h4>
              <ul style={{ color: '#15803d', fontSize: '0.9375rem', lineHeight: 1.8, paddingLeft: '1.5rem' }}>
                <li>Object type: Vehicle</li>
                <li>Distance: ~15 meters</li>
                <li>Speed: ~46 km/h</li>
                <li>Threat level: Safe</li>
              </ul>
              <p style={{ marginTop: '1rem', color: '#15803d', fontStyle: 'italic' }}>
                💡 Removed unnecessary details, kept only information needed for decision-making
              </p>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: '#f0f9ff',
          padding: '1.5rem',
          borderRadius: '0.75rem'
        }}>
          <h4 style={{ color: '#1e40af', fontWeight: 'bold', marginBottom: '1rem' }}>
            🔑 Key Principles of Abstraction
          </h4>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {[
              'Focus on "what" not "how" - Know what to do, not necessarily how to implement',
              'Keep only relevant information - Filter out information unrelated to the problem',
              'Simplify complexity - Use simpler concepts to represent complex systems',
              'Create general solutions - Solutions applicable to multiple similar situations'
            ].map((principle, i) => (
              <div key={i} style={{
                padding: '0.75rem 1rem',
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                borderLeft: '3px solid #3b82f6',
                color: '#475569'
              }}>
                • {principle}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 2: Algorithm Design */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <GitBranch size={32} style={{ color: '#8b5cf6' }} />
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#1e293b' }}>
            ⚙️ Algorithm Design
          </h2>
        </div>

        <p style={{ color: '#475569', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '1.0625rem' }}>
          An algorithm is a step-by-step procedure for solving a problem. It's like a recipe for cooking -
          clear steps that anyone can follow to achieve the desired result.
        </p>

        <div style={{
          backgroundColor: '#faf5ff',
          padding: '2rem',
          borderRadius: '0.75rem',
          marginBottom: '2rem',
          border: '2px solid #8b5cf6'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#6b21a8', marginBottom: '1.5rem' }}>
            Example Algorithm: Stopping at a Red Light
          </h3>
          
          <div style={{
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '0.75rem',
            fontFamily: 'monospace',
            fontSize: '0.9375rem',
            lineHeight: 2
          }}>
            <div style={{ color: '#059669' }}>// Pseudocode for red light detection</div>
            <div style={{ color: '#1e293b', marginTop: '0.5rem' }}>
              <strong style={{ color: '#8b5cf6' }}>IF</strong> traffic light detected ahead <strong style={{ color: '#8b5cf6' }}>THEN</strong>
            </div>
            <div style={{ paddingLeft: '2rem', color: '#475569' }}>
              <strong style={{ color: '#8b5cf6' }}>IF</strong> light is RED <strong style={{ color: '#8b5cf6' }}>THEN</strong>
            </div>
            <div style={{ paddingLeft: '4rem', color: '#ef4444' }}>
              Begin slowing down
            </div>
            <div style={{ paddingLeft: '4rem', color: '#ef4444' }}>
              Calculate stopping distance
            </div>
            <div style={{ paddingLeft: '4rem', color: '#ef4444' }}>
              Apply brakes gradually
            </div>
            <div style={{ paddingLeft: '4rem', color: '#ef4444' }}>
              Stop before stop line
            </div>
            <div style={{ paddingLeft: '2rem', color: '#475569' }}>
              <strong style={{ color: '#8b5cf6' }}>ELSE IF</strong> light is YELLOW <strong style={{ color: '#8b5cf6' }}>THEN</strong>
            </div>
            <div style={{ paddingLeft: '4rem', color: '#f59e0b' }}>
              Reduce speed
            </div>
            <div style={{ paddingLeft: '4rem', color: '#f59e0b' }}>
              Prepare to stop
            </div>
            <div style={{ paddingLeft: '2rem', color: '#475569' }}>
              <strong style={{ color: '#8b5cf6' }}>ELSE IF</strong> light is GREEN <strong style={{ color: '#8b5cf6' }}>THEN</strong>
            </div>
            <div style={{ paddingLeft: '4rem', color: '#10b981' }}>
              Maintain safe speed
            </div>
            <div style={{ paddingLeft: '4rem', color: '#10b981' }}>
              Proceed through intersection
            </div>
            <div style={{ color: '#1e293b' }}>
              <strong style={{ color: '#8b5cf6' }}>END IF</strong>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: '#f0fdf4',
          padding: '1.5rem',
          borderRadius: '0.75rem'
        }}>
          <h4 style={{ color: '#166534', fontWeight: 'bold', marginBottom: '1rem' }}>
            ✨ Characteristics of Good Algorithms
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            {[
              { title: 'Clear', desc: 'Each step is unambiguous' },
              { title: 'Complete', desc: 'Covers all possible situations' },
              { title: 'Finite', desc: 'Will eventually end' },
              { title: 'Effective', desc: 'Achieves the goal efficiently' }
            ].map((char, i) => (
              <div key={i} style={{
                padding: '1rem',
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                border: '1px solid #bbf7d0'
              }}>
                <div style={{ color: '#10b981', fontWeight: 'bold', marginBottom: '0.25rem' }}>{char.title}</div>
                <div style={{ color: '#15803d', fontSize: '0.875rem' }}>{char.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3: Flowcharts */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <Code size={32} style={{ color: '#3b82f6' }} />
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#1e293b' }}>
            📊 Creating Flowcharts
          </h2>
        </div>

        <p style={{ color: '#475569', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '1.0625rem' }}>
          Flowcharts are visual representations of algorithms using standard shapes and arrows.
          They make complex logic easy to understand at a glance.
        </p>

        <div style={{
          backgroundColor: '#f8fafc',
          padding: '2rem',
          borderRadius: '0.75rem',
          border: '1px solid #e2e8f0'
        }}>
          <h4 style={{ color: '#1e293b', fontWeight: 'bold', marginBottom: '1.5rem' }}>
            Standard Flowchart Symbols
          </h4>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {[
              { shape: '⬭ Oval', use: 'Start/End', color: '#10b981' },
              { shape: '▭ Rectangle', use: 'Process/Action', color: '#3b82f6' },
              { shape: '◇ Diamond', use: 'Decision/Condition', color: '#f59e0b' },
              { shape: '→ Arrow', use: 'Flow Direction', color: '#6b7280' }
            ].map((symbol, i) => (
              <div key={i} style={{
                padding: '1rem',
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                borderLeft: `4px solid ${symbol.color}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <span style={{ fontSize: '1.25rem', marginRight: '1rem' }}>{symbol.shape}</span>
                  <strong style={{ color: '#1e293b' }}>{symbol.use}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          📝 Lesson Summary
        </h2>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ padding: '1rem', backgroundColor: '#fef3c7', borderRadius: '0.5rem', borderLeft: '4px solid #f59e0b' }}>
            <strong style={{ color: '#92400e' }}>Abstraction</strong> helps us focus on core information by filtering out unnecessary details
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#faf5ff', borderRadius: '0.5rem', borderLeft: '4px solid #8b5cf6' }}>
            <strong style={{ color: '#6b21a8' }}>Algorithm Design</strong> provides clear step-by-step solutions to problems
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#eff6ff', borderRadius: '0.5rem', borderLeft: '4px solid #3b82f6' }}>
            <strong style={{ color: '#1e40af' }}>Pseudocode & Flowcharts</strong> are powerful tools for expressing algorithms visually and textually
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
        <button
          onClick={() => onNavigate('lesson2')}
          style={{
            padding: '1rem 2rem',
            backgroundColor: '#6b7280',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#4b5563'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#6b7280'}
        >
          <ArrowLeft size={20} /> Previous Lesson
        </button>
        <button
          onClick={() => onNavigate('activity')}
          style={{
            padding: '1rem 2rem',
            backgroundColor: '#8b5cf6',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#7c3aed'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#8b5cf6'}
        >
          Next: Interactive Activity <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
