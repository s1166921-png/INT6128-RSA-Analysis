import { Layers, Search, AlertTriangle, ArrowRight, ArrowLeft } from 'lucide-react';

type Page = 'home' | 'lesson1' | 'lesson2' | 'lesson3' | 'activity' | 'assessment';

interface Lesson2Props {
  onNavigate: (page: Page) => void;
}

export default function Lesson2({ onNavigate }: Lesson2Props) {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
          Lesson 2: Decomposition & Pattern Recognition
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
            'Master problem decomposition methods and techniques',
            'Learn to identify repeating patterns in traffic scenarios',
            'Understand how to break complex systems into manageable modules',
            'Apply decomposition and pattern recognition to solve real problems'
          ].map((objective, index) => (
            <li key={index} style={{
              padding: '1rem',
              marginBottom: '0.75rem',
              backgroundColor: '#f0fdf4',
              borderRadius: '0.5rem',
              borderLeft: '4px solid #10b981',
              color: '#1e293b'
            }}>
              ✓ {objective}
            </li>
          ))}
        </ul>
      </div>

      {/* Section 1: Decomposition */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <Layers size={32} style={{ color: '#10b981' }} />
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#1e293b' }}>
            🧩 Decomposition Explained
          </h2>
        </div>

        <p style={{ color: '#475569', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '1.0625rem' }}>
          Decomposition is the process of breaking a large, complex problem into multiple smaller, simpler sub-problems.
          Just like cutting a large pizza into smaller slices, we can use the same approach to solve problems.
        </p>

        <div style={{
          backgroundColor: '#f0fdf4',
          padding: '2rem',
          borderRadius: '0.75rem',
          marginBottom: '2rem',
          border: '2px solid #10b981'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#166534', marginBottom: '1.5rem' }}>
            Case Study: Decomposing an Autonomous Driving System
          </h3>
          
          <div style={{ display: 'grid', gap: '1rem' }}>
            {[
              {
                module: 'Perception Module',
                tasks: ['Identify roads', 'Detect other vehicles', 'Recognize traffic signs', 'Detect pedestrians'],
                icon: '👁️',
                color: '#3b82f6'
              },
              {
                module: 'Localization Module',
                tasks: ['GPS positioning', 'Map matching', 'Position calibration', 'Path tracking'],
                icon: '📍',
                color: '#8b5cf6'
              },
              {
                module: 'Decision Making Module',
                tasks: ['Path planning', 'Obstacle avoidance', 'Speed control', 'Lane selection'],
                icon: '🧠',
                color: '#f59e0b'
              },
              {
                module: 'Control Module',
                tasks: ['Acceleration control', 'Brake control', 'Steering control', 'Stability control'],
                icon: '🎮',
                color: '#ef4444'
              }
            ].map((item, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '0.75rem',
                border: `2px solid ${item.color}`,
                transition: 'transform 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{
                    fontSize: '2rem',
                    width: '48px',
                    height: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: `${item.color}20`,
                    borderRadius: '0.5rem'
                  }}>{item.icon}</div>
                  <h4 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: item.color }}>{item.module}</h4>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                  {item.tasks.map((task, i) => (
                    <div key={i} style={{
                      padding: '0.5rem 0.75rem',
                      backgroundColor: '#f8fafc',
                      borderRadius: '0.375rem',
                      fontSize: '0.875rem',
                      color: '#475569',
                      border: '1px solid #e2e8f0'
                    }}>
                      • {task}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          backgroundColor: '#fef3c7',
          padding: '1.5rem',
          borderRadius: '0.75rem',
          border: '1px solid #fbbf24'
        }}>
          <h4 style={{ color: '#92400e', fontWeight: 'bold', marginBottom: '0.75rem' }}>💡 Why Decompose?</h4>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#78350f', lineHeight: 1.8 }}>
            <li>Makes complex problems manageable</li>
            <li>Different people or teams can work on different parts simultaneously</li>
            <li>Easier to identify and fix problems</li>
            <li>Can reuse already-solved parts</li>
          </ul>
        </div>
      </div>

      {/* Section 2: Pattern Recognition */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <Search size={32} style={{ color: '#10b981' }} />
          <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', color: '#1e293b' }}>
            🔍 Pattern Recognition
          </h2>
        </div>

        <p style={{ color: '#475569', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '1.0625rem' }}>
          Pattern recognition is finding repeating features, patterns, or trends in problems. In autonomous driving,
          recognizing common traffic scenario patterns helps systems make faster and more accurate decisions.
        </p>

        <div style={{
          backgroundColor: '#eff6ff',
          padding: '2rem',
          borderRadius: '0.75rem',
          marginBottom: '2rem'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '1.5rem' }}>
            Common Patterns in Traffic Scenarios
          </h3>
          
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {[
              {
                pattern: 'Traffic Light Pattern',
                description: 'Red light → Stop; Yellow light → Slow down; Green light → Go',
                similar: 'This pattern is the same at every intersection, system can use the same logic',
                examples: ['City intersections', 'Highway exits', 'Crosswalks'],
                color: '#ef4444'
              },
              {
                pattern: 'Pedestrian Crossing Pattern',
                description: 'Detect pedestrian → Slow down → Wait for pedestrian to pass → Continue',
                similar: 'Whether students, elderly, or others, the handling is the same',
                examples: ['Zebra crossings', 'School zones', 'Shopping areas'],
                color: '#3b82f6'
              },
              {
                pattern: 'Lane Change Pattern',
                description: 'Check mirrors → Signal → Confirm safe distance → Steer → Maintain lane',
                similar: 'Left turn, right turn all use similar step sequences',
                examples: ['Highways', 'Multi-lane roads', 'Roundabouts'],
                color: '#10b981'
              },
              {
                pattern: 'Following Pattern',
                description: 'Detect front vehicle → Maintain safe distance → Match speed → Continuous monitoring',
                similar: 'Whether sedan, truck, or bus ahead, principle is the same',
                examples: ['Congested roads', 'Highways', 'City streets'],
                color: '#f59e0b'
              }
            ].map((item, index) => (
              <div key={index} style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '0.75rem',
                border: `2px solid ${item.color}`,
                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
              }}>
                <h4 style={{
                  fontSize: '1.125rem',
                  fontWeight: 'bold',
                  color: item.color,
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <span style={{
                    width: '24px',
                    height: '24px',
                    backgroundColor: item.color,
                    color: 'white',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.875rem'
                  }}>{index + 1}</span>
                  {item.pattern}
                </h4>
                <div style={{
                  padding: '1rem',
                  backgroundColor: `${item.color}10`,
                  borderRadius: '0.5rem',
                  marginBottom: '1rem'
                }}>
                  <strong style={{ color: '#1e293b' }}>Process:</strong>
                  <p style={{ color: '#475569', marginTop: '0.5rem' }}>{item.description}</p>
                </div>
                <div style={{
                  padding: '1rem',
                  backgroundColor: '#f8fafc',
                  borderRadius: '0.5rem',
                  marginBottom: '1rem'
                }}>
                  <strong style={{ color: '#1e293b' }}>Why is this a pattern?</strong>
                  <p style={{ color: '#64748b', marginTop: '0.5rem', fontSize: '0.9375rem' }}>{item.similar}</p>
                </div>
                <div>
                  <strong style={{ color: '#1e293b', fontSize: '0.9375rem' }}>Application scenarios:</strong>
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                    {item.examples.map((ex, i) => (
                      <span key={i} style={{
                        padding: '0.25rem 0.75rem',
                        backgroundColor: item.color,
                        color: 'white',
                        borderRadius: '1rem',
                        fontSize: '0.8125rem'
                      }}>{ex}</span>
                    ))}
                  </div>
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
          <div style={{ padding: '1rem', backgroundColor: '#f0fdf4', borderRadius: '0.5rem', borderLeft: '4px solid #10b981' }}>
            <strong style={{ color: '#166534' }}>Decomposition</strong> allows us to break complex autonomous driving systems into four major modules: perception, localization, decision-making, and control
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#eff6ff', borderRadius: '0.5rem', borderLeft: '4px solid #3b82f6' }}>
            <strong style={{ color: '#1e40af' }}>Pattern Recognition</strong> helps systems identify repeating scenarios like traffic lights and pedestrian crossings, improving processing efficiency
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#fef3c7', borderRadius: '0.5rem', borderLeft: '4px solid #f59e0b' }}>
            <strong style={{ color: '#92400e' }}>Practical Application</strong> these two concepts are widely used in real autonomous driving systems (like Tesla)
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
        <button
          onClick={() => onNavigate('lesson1')}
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
          onClick={() => onNavigate('lesson3')}
          style={{
            padding: '1rem 2rem',
            backgroundColor: '#f59e0b',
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
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#d97706'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f59e0b'}
        >
          Next: Abstraction & Algorithm Design <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
