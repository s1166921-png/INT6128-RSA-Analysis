import { Brain, Eye, Zap, MapPin, ArrowRight } from 'lucide-react';

type Page = 'home' | 'lesson1' | 'lesson2' | 'lesson3' | 'activity' | 'assessment';

interface Lesson1Props {
  onNavigate: (page: Page) => void;
}

export default function Lesson1({ onNavigate }: Lesson1Props) {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
          Lesson 1: Introduction to Computational Thinking & Autonomous Driving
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
            'Understand the four core concepts of computational thinking',
            'Learn the basic principles of autonomous vehicles',
            'Recognize key sensors in autonomous driving systems',
            'Practice transforming real-world problems into computational problems'
          ].map((objective, index) => (
            <li key={index} style={{
              padding: '1rem',
              marginBottom: '0.75rem',
              backgroundColor: '#eff6ff',
              borderRadius: '0.5rem',
              borderLeft: '4px solid #3b82f6',
              color: '#1e293b'
            }}>
              ✓ {objective}
            </li>
          ))}
        </ul>
      </div>

      {/* Section 1: What is Computational Thinking */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          💡 What is Computational Thinking?
        </h2>
        <p style={{ color: '#475569', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '1.0625rem' }}>
          Computational Thinking (CT) is a problem-solving approach that thinks like a computer scientist.
          It's not just about programming, but a thinking framework that helps you solve various complex problems.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
          {[
            {
              title: 'Decomposition',
              icon: '🧩',
              desc: 'Breaking large problems into smaller ones',
              example: 'Split "autonomous driving" into perception, decision, and control modules',
              color: '#3b82f6'
            },
            {
              title: 'Pattern Recognition',
              icon: '🔍',
              desc: 'Finding repeating patterns',
              example: 'Recognizing traffic lights, pedestrian crossings, and common scenarios',
              color: '#10b981'
            },
            {
              title: 'Abstraction',
              icon: '🎯',
              desc: 'Extracting core information, ignoring details',
              example: 'Focus on vehicle position and speed, ignore vehicle color',
              color: '#f59e0b'
            },
            {
              title: 'Algorithm Design',
              icon: '⚙️',
              desc: 'Creating steps to solve problems',
              example: 'Design specific process for "stopping at red light"',
              color: '#8b5cf6'
            }
          ].map((concept, index) => (
            <div key={index} style={{
              padding: '1.5rem',
              backgroundColor: '#f8fafc',
              borderRadius: '0.75rem',
              border: `2px solid ${concept.color}`,
              transition: 'transform 0.2s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{concept.icon}</div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: concept.color, marginBottom: '0.75rem' }}>
                {concept.title}
              </h3>
              <p style={{ color: '#475569', marginBottom: '1rem', lineHeight: 1.6 }}>{concept.desc}</p>
              <div style={{
                padding: '0.75rem',
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                fontSize: '0.875rem',
                color: '#64748b',
                fontStyle: 'italic'
              }}>
                e.g., {concept.example}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Introduction to Autonomous Vehicles */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          🚗 Introduction to Autonomous Vehicles
        </h2>
        <p style={{ color: '#475569', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '1.0625rem' }}>
          Autonomous vehicles are cars that can safely navigate without human driver intervention. They combine
          sensor technology, artificial intelligence, and computational thinking to understand their environment and make driving decisions.
        </p>

        <div style={{
          backgroundColor: '#f0f9ff',
          padding: '2rem',
          borderRadius: '0.75rem',
          marginBottom: '2rem'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '1rem' }}>
            Five Levels of Autonomous Driving
          </h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {[
              { level: 'Level 0', name: 'No Automation', desc: 'Fully human-driven' },
              { level: 'Level 1', name: 'Driver Assistance', desc: 'e.g., Cruise control' },
              { level: 'Level 2', name: 'Partial Automation', desc: 'Can control steering and speed simultaneously' },
              { level: 'Level 3', name: 'Conditional Automation', desc: 'Self-driving under specific conditions' },
              { level: 'Level 4', name: 'High Automation', desc: 'Self-driving in most situations' },
              { level: 'Level 5', name: 'Full Automation', desc: 'Self-driving in all situations' }
            ].map((item, index) => (
              <div key={index} style={{
                padding: '1rem',
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                border: index >= 4 ? '2px solid #3b82f6' : '1px solid #e2e8f0'
              }}>
                <div style={{
                  width: '80px',
                  padding: '0.5rem',
                  backgroundColor: index >= 4 ? '#3b82f6' : '#e2e8f0',
                  color: index >= 4 ? 'white' : '#64748b',
                  borderRadius: '0.375rem',
                  textAlign: 'center',
                  fontWeight: 'bold',
                  fontSize: '0.875rem'
                }}>{item.level}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold', color: '#1e293b', marginBottom: '0.25rem' }}>{item.name}</div>
                  <div style={{ color: '#64748b', fontSize: '0.875rem' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3: Sensors */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          📡 Key Sensors in Autonomous Driving
        </h2>
        
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {[
            {
              name: 'Camera',
              icon: Eye,
              function: 'Recognizes objects, traffic signs, and road markings',
              analogy: 'Like human eyes, used to "see" the surrounding environment',
              color: '#3b82f6'
            },
            {
              name: 'Radar',
              icon: Zap,
              function: 'Measures distance and speed of objects',
              analogy: 'Like bat echolocation, detects objects through radio waves',
              color: '#10b981'
            },
            {
              name: 'LiDAR',
              icon: Brain,
              function: 'Creates 3D maps of surrounding environment',
              analogy: 'Emits laser beams to scan surroundings, generating precise 3D images',
              color: '#f59e0b'
            },
            {
              name: 'GPS',
              icon: MapPin,
              function: 'Determines precise vehicle location',
              analogy: 'Like phone maps, knows where you are',
              color: '#8b5cf6'
            }
          ].map((sensor, index) => {
            const Icon = sensor.icon;
            return (
              <div key={index} style={{
                padding: '1.5rem',
                backgroundColor: '#f8fafc',
                borderRadius: '0.75rem',
                borderLeft: `4px solid ${sensor.color}`,
                display: 'grid',
                gridTemplateColumns: 'auto 1fr',
                gap: '1.5rem',
                alignItems: 'center'
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  backgroundColor: sensor.color,
                  borderRadius: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <Icon size={32} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '0.5rem' }}>
                    {sensor.name}
                  </h3>
                  <p style={{ color: '#475569', marginBottom: '0.5rem' }}><strong>Function:</strong> {sensor.function}</p>
                  <p style={{ color: '#64748b', fontSize: '0.9375rem', fontStyle: 'italic' }}>
                    💡 {sensor.analogy}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Exercise */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        border: '2px solid #10b981'
      }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          🎮 Interactive Exercise: Apply Computational Thinking
        </h2>
        <div style={{
          backgroundColor: '#f0fdf4',
          padding: '1.5rem',
          borderRadius: '0.5rem',
          marginBottom: '1.5rem'
        }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#166534', marginBottom: '1rem' }}>
            Scenario: Design an autonomous system that can park in a school parking lot
          </h3>
          <p style={{ color: '#166534', marginBottom: '1.5rem', lineHeight: 1.7 }}>
            Apply the four steps of computational thinking to solve this problem:
          </p>
          
          <div style={{ display: 'grid', gap: '1rem' }}>
            {[
              {
                step: '1. Decomposition',
                question: 'What smaller steps can this task be broken into?',
                hint: 'e.g., Find parking space, approach space, adjust direction, park...'
              },
              {
                step: '2. Pattern Recognition',
                question: 'What repeating patterns exist in the parking process?',
                hint: 'e.g., Always need to check for obstacles, always need to adjust wheel angle...'
              },
              {
                step: '3. Abstraction',
                question: 'What information is most important? What can be ignored?',
                hint: 'Important: distance, angle, obstacles; Unimportant: parking lot color, weather...'
              },
              {
                step: '4. Algorithm Design',
                question: 'What steps would you design to complete parking?',
                hint: 'e.g., IF parking space detected → slow down → calculate angle → turn → move forward/backward → stop'
              }
            ].map((item, index) => (
              <div key={index} style={{
                padding: '1rem',
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                border: '1px solid #bbf7d0'
              }}>
                <h4 style={{ color: '#10b981', fontWeight: 'bold', marginBottom: '0.5rem' }}>{item.step}</h4>
                <p style={{ color: '#166534', marginBottom: '0.75rem' }}>{item.question}</p>
                <div style={{
                  padding: '0.75rem',
                  backgroundColor: '#f0fdf4',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  color: '#15803d',
                  borderLeft: '3px solid #10b981'
                }}>
                  💡 Hint: {item.hint}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <p style={{
          padding: '1rem',
          backgroundColor: '#fef3c7',
          borderRadius: '0.5rem',
          color: '#92400e',
          border: '1px solid #fbbf24'
        }}>
          💭 <strong>Reflection Time:</strong> Spend 5-10 minutes writing your answers in your notebook, then discuss your ideas with classmates!
        </p>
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
          <div style={{ padding: '1rem', backgroundColor: '#eff6ff', borderRadius: '0.5rem', borderLeft: '4px solid #3b82f6' }}>
            <strong style={{ color: '#1e40af' }}>Computational Thinking</strong> includes four core concepts: decomposition, pattern recognition, abstraction, and algorithm design
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#f0fdf4', borderRadius: '0.5rem', borderLeft: '4px solid #10b981' }}>
            <strong style={{ color: '#166534' }}>Autonomous Driving</strong> requires multiple sensors working together: cameras, radar, LiDAR, and GPS
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#fef3c7', borderRadius: '0.5rem', borderLeft: '4px solid #f59e0b' }}>
            <strong style={{ color: '#92400e' }}>Computational Thinking</strong> helps us solve complex real-world problems like autonomous driving
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
        <button
          onClick={() => onNavigate('home')}
          style={{
            padding: '1rem 2rem',
            backgroundColor: '#6b7280',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            cursor: 'pointer',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#4b5563'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#6b7280'}
        >
          ← Back to Home
        </button>
        <button
          onClick={() => onNavigate('lesson2')}
          style={{
            padding: '1rem 2rem',
            backgroundColor: '#10b981',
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
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#059669'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#10b981'}
        >
          Next: Decomposition & Pattern Recognition <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
