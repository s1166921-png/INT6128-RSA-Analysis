import { Car, Target, Users, BookOpen, Award, Clock } from 'lucide-react';

type Page = 'home' | 'lesson1' | 'lesson2' | 'lesson3' | 'activity' | 'assessment';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      {/* Hero Section */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '3rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <Car size={48} />
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>Autonomous Driving & Computational Thinking</h1>
        </div>
        <p style={{ fontSize: '1.25rem', marginBottom: '1rem', opacity: 0.95 }}>
          Design Future Intelligent Transportation Systems Through Programming and Computational Thinking
        </p>
        <p style={{ fontSize: '1rem', opacity: 0.9 }}>
          INT6064 Course - Interactive Teaching Module | For Secondary School Students (Grades 7-9)
        </p>
      </div>

      {/* Course Overview */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          Course Overview
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {/* Target Audience */}
          <div style={{ padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '0.5rem', borderLeft: '4px solid #3b82f6' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Users size={24} style={{ color: '#3b82f6' }} />
              <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#1e293b' }}>Target Audience</h3>
            </div>
            <p style={{ color: '#475569', lineHeight: 1.6 }}>
              Secondary school students (Grades 7-9) with basic math and logical thinking skills
            </p>
          </div>

          {/* Duration */}
          <div style={{ padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '0.5rem', borderLeft: '4px solid #10b981' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Clock size={24} style={{ color: '#10b981' }} />
              <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#1e293b' }}>Duration</h3>
            </div>
            <p style={{ color: '#475569', lineHeight: 1.6 }}>
              3-hour online learning course with interactive activities and assessments
            </p>
          </div>

          {/* Learning Goals */}
          <div style={{ padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '0.5rem', borderLeft: '4px solid #f59e0b' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Target size={24} style={{ color: '#f59e0b' }} />
              <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#1e293b' }}>Learning Goals</h3>
            </div>
            <p style={{ color: '#475569', lineHeight: 1.6 }}>
              Master the four core concepts of computational thinking and design simplified autonomous driving solutions
            </p>
          </div>
        </div>
      </div>

      {/* Learning Objectives */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          📚 Learning Objectives
        </h2>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {[
            'Understand Decomposition: Break down complex autonomous driving systems into manageable sub-problems',
            'Apply Pattern Recognition: Identify repeating patterns in traffic scenarios',
            'Practice Abstraction: Extract key information while ignoring unnecessary details',
            'Design Algorithms: Create step-by-step solutions for autonomous driving problems',
            'Develop Programming Mindset: Express solutions through pseudocode and flowcharts',
            'Solve Real-World Problems: Apply computational thinking to complex real-world challenges'
          ].map((objective, index) => (
            <div key={index} style={{
              padding: '1rem',
              backgroundColor: '#f0fdf4',
              borderRadius: '0.5rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.75rem'
            }}>
              <Award size={20} style={{ color: '#10b981', marginTop: '0.125rem', flexShrink: 0 }} />
              <p style={{ color: '#166534', lineHeight: 1.6 }}>{objective}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Prerequisites */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          ✅ Prerequisites
        </h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {[
            'Basic mathematics skills (Grades 7-9 level)',
            'Logical thinking and problem-solving abilities',
            'Curiosity about technology and innovation',
            'No programming experience required (course starts from basics)'
          ].map((prereq, index) => (
            <li key={index} style={{
              padding: '0.75rem 0',
              borderBottom: index < 3 ? '1px solid #e2e8f0' : 'none',
              color: '#475569',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{ color: '#3b82f6', fontSize: '1.25rem' }}>•</span>
              {prereq}
            </li>
          ))}
        </ul>
      </div>

      {/* Course Structure */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          📖 Course Structure
        </h2>
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {[
            {
              title: 'Lesson 1: Introduction to Computational Thinking & Autonomous Driving',
              duration: '45 min',
              topics: ['Four Core CT Concepts', 'AV Basics', 'Sensor Technology'],
              color: '#3b82f6'
            },
            {
              title: 'Lesson 2: Decomposition & Pattern Recognition',
              duration: '45 min',
              topics: ['System Decomposition', 'Traffic Pattern Recognition', 'Case Studies'],
              color: '#10b981'
            },
            {
              title: 'Lesson 3: Abstraction & Algorithm Design',
              duration: '45 min',
              topics: ['Information Abstraction', 'Algorithm Principles', 'Pseudocode Writing'],
              color: '#f59e0b'
            },
            {
              title: 'Interactive Activity: Design Your Autonomous Vehicle',
              duration: '30 min',
              topics: ['Scenario Simulation', 'Solution Design', 'Flowchart Creation'],
              color: '#8b5cf6'
            },
            {
              title: 'Assessment Test',
              duration: '15 min',
              topics: ['Knowledge Check', 'Skills Assessment', 'Reflection'],
              color: '#ef4444'
            }
          ].map((lesson, index) => (
            <div key={index} style={{
              padding: '1.5rem',
              backgroundColor: '#f8fafc',
              borderRadius: '0.5rem',
              borderLeft: `4px solid ${lesson.color}`
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#1e293b' }}>{lesson.title}</h3>
                <span style={{
                  padding: '0.25rem 0.75rem',
                  backgroundColor: lesson.color,
                  color: 'white',
                  borderRadius: '1rem',
                  fontSize: '0.875rem',
                  whiteSpace: 'nowrap'
                }}>{lesson.duration}</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {lesson.topics.map((topic, i) => (
                  <span key={i} style={{
                    padding: '0.375rem 0.75rem',
                    backgroundColor: 'white',
                    color: '#64748b',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem',
                    border: '1px solid #e2e8f0'
                  }}>{topic}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Assessment Methods */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          📊 Assessment Methods
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {[
            { type: 'Formative Assessment', desc: 'Interactive exercises and discussions after each lesson', weight: '40%' },
            { type: 'Practical Project', desc: 'Autonomous vehicle solution design and flowchart creation', weight: '40%' },
            { type: 'Summative Test', desc: 'Online quiz assessing understanding and application ability', weight: '20%' }
          ].map((assessment, index) => (
            <div key={index} style={{
              padding: '1.5rem',
              backgroundColor: '#fef3c7',
              borderRadius: '0.5rem',
              border: '2px solid #fbbf24'
            }}>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#92400e', marginBottom: '0.5rem' }}>
                {assessment.type}
              </h3>
              <p style={{ color: '#78350f', marginBottom: '1rem', lineHeight: 1.6 }}>{assessment.desc}</p>
              <div style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#fbbf24',
                color: 'white',
                borderRadius: '0.375rem',
                textAlign: 'center',
                fontWeight: 'bold'
              }}>{assessment.weight}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '3rem',
        textAlign: 'center',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <BookOpen size={48} style={{ color: '#3b82f6', margin: '0 auto 1rem' }} />
        <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '1rem', color: '#1e293b' }}>
          Ready to Start Learning?
        </h2>
        <p style={{ color: '#64748b', marginBottom: '2rem', fontSize: '1.125rem' }}>
          Let's explore the mysteries of autonomous driving and develop computational thinking skills together!
        </p>
        <button
          onClick={() => onNavigate('lesson1')}
          style={{
            padding: '1rem 2rem',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            fontSize: '1.125rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
            boxShadow: '0 4px 6px rgba(59, 130, 246, 0.3)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
        >
          Start Lesson 1 →
        </button>
      </div>
    </div>
  );
}
