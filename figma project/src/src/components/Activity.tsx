import { useState } from 'react';
import { Play, Plus, Trash2, ArrowRight, CheckCircle2 } from 'lucide-react';

type Page = 'home' | 'lesson1' | 'lesson2' | 'lesson3' | 'activity' | 'assessment';

interface ActivityProps {
  onNavigate: (page: Page) => void;
}

export default function Activity({ onNavigate }: ActivityProps) {
  const [scenario, setScenario] = useState<string>('intersection');
  const [steps, setSteps] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState<string>('');

  const scenarios = [
    { id: 'intersection', name: 'City Intersection', desc: 'Navigate through a busy intersection with traffic lights' },
    { id: 'parking', name: 'Parking Lot', desc: 'Find and park in an available parking space' },
    { id: 'highway', name: 'Highway Merge', desc: 'Safely merge onto a highway from an on-ramp' }
  ];

  const addStep = () => {
    if (currentStep.trim()) {
      setSteps([...steps, currentStep.trim()]);
      setCurrentStep('');
    }
  };

  const removeStep = (index: number) => {
    setSteps(steps.filter((_, i) => i !== index));
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
          Interactive Activity: Design Your Autonomous Vehicle
        </h1>
        <p style={{ fontSize: '1.125rem', opacity: 0.9 }}>Duration: 30 minutes</p>
      </div>

      {/* Instructions */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#1e293b' }}>
          📋 Activity Instructions
        </h2>
        <div style={{ color: '#475569', lineHeight: 1.8 }}>
          <p style={{ marginBottom: '1rem' }}>
            In this activity, you will design an autonomous driving solution for a specific scenario using computational thinking:
          </p>
          <ol style={{ paddingLeft: '1.5rem' }}>
            <li><strong>Choose a scenario</strong> from the options below</li>
            <li><strong>Decompose the problem</strong> into smaller tasks</li>
            <li><strong>Identify patterns</strong> that repeat in the scenario</li>
            <li><strong>Abstract</strong> the key information needed</li>
            <li><strong>Design an algorithm</strong> with step-by-step instructions</li>
          </ol>
        </div>
      </div>

      {/* Scenario Selection */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          🎯 Step 1: Choose Your Scenario
        </h2>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {scenarios.map((s) => (
            <div
              key={s.id}
              onClick={() => setScenario(s.id)}
              style={{
                padding: '1.5rem',
                backgroundColor: scenario === s.id ? '#faf5ff' : '#f8fafc',
                borderRadius: '0.75rem',
                border: scenario === s.id ? '2px solid #8b5cf6' : '2px solid #e2e8f0',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {scenario === s.id && <CheckCircle2 size={24} style={{ color: '#8b5cf6' }} />}
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: scenario === s.id ? '#6b21a8' : '#1e293b', marginBottom: '0.25rem' }}>
                    {s.name}
                  </h3>
                  <p style={{ color: scenario === s.id ? '#7c3aed' : '#64748b', fontSize: '0.9375rem' }}>
                    {s.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Algorithm Builder */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          ⚙️ Step 2: Design Your Algorithm
        </h2>
        <p style={{ color: '#475569', marginBottom: '1.5rem', lineHeight: 1.7 }}>
          Create a step-by-step algorithm for the <strong style={{ color: '#8b5cf6' }}>
            {scenarios.find(s => s.id === scenario)?.name}
          </strong> scenario.
        </p>

        {/* Input Area */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <input
            type="text"
            value={currentStep}
            onChange={(e) => setCurrentStep(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addStep()}
            placeholder="Enter an algorithm step (e.g., 'Detect traffic light color')"
            style={{
              flex: 1,
              padding: '0.75rem 1rem',
              border: '2px solid #e2e8f0',
              borderRadius: '0.5rem',
              fontSize: '1rem',
              outline: 'none'
            }}
            onFocus={(e) => e.currentTarget.style.borderColor = '#8b5cf6'}
            onBlur={(e) => e.currentTarget.style.borderColor = '#e2e8f0'}
          />
          <button
            onClick={addStep}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#8b5cf6',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#7c3aed'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#8b5cf6'}
          >
            <Plus size={20} /> Add Step
          </button>
        </div>

        {/* Steps List */}
        <div style={{
          backgroundColor: '#f8fafc',
          padding: '1.5rem',
          borderRadius: '0.75rem',
          minHeight: '200px'
        }}>
          <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '1rem' }}>
            Your Algorithm Steps:
          </h3>
          {steps.length === 0 ? (
            <p style={{ color: '#94a3b8', fontStyle: 'italic', textAlign: 'center', padding: '2rem 0' }}>
              No steps added yet. Start by adding your first algorithm step above!
            </p>
          ) : (
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {steps.map((step, index) => (
                <div
                  key={index}
                  style={{
                    padding: '1rem',
                    backgroundColor: 'white',
                    borderRadius: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    border: '1px solid #e2e8f0'
                  }}
                >
                  <div style={{
                    width: '32px',
                    height: '32px',
                    backgroundColor: '#8b5cf6',
                    color: 'white',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '0.875rem',
                    flexShrink: 0
                  }}>
                    {index + 1}
                  </div>
                  <div style={{ flex: 1, color: '#1e293b' }}>{step}</div>
                  <button
                    onClick={() => removeStep(index)}
                    style={{
                      padding: '0.5rem',
                      backgroundColor: 'transparent',
                      color: '#ef4444',
                      border: 'none',
                      borderRadius: '0.375rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Reflection Questions */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        border: '2px solid #fbbf24'
      }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#1e293b' }}>
          💭 Step 3: Reflection Questions
        </h2>
        <div style={{ display: 'grid', gap: '1rem' }}>
          {[
            'How did you decompose the problem? What sub-tasks did you identify?',
            'What patterns did you recognize in the scenario?',
            'What information did you abstract (keep) and what did you ignore?',
            'How would you test if your algorithm works correctly?',
            'What challenges might arise when implementing your solution?'
          ].map((question, index) => (
            <div key={index} style={{
              padding: '1rem',
              backgroundColor: '#fffbeb',
              borderRadius: '0.5rem',
              borderLeft: '4px solid #fbbf24'
            }}>
              <p style={{ color: '#92400e', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                Question {index + 1}:
              </p>
              <p style={{ color: '#78350f', lineHeight: 1.7 }}>{question}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div style={{
        backgroundColor: '#f0fdf4',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        border: '2px solid #10b981'
      }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#166534', marginBottom: '1rem' }}>
          🎉 Great Work!
        </h3>
        <p style={{ color: '#15803d', lineHeight: 1.7, marginBottom: '1rem' }}>
          You've applied computational thinking to design an autonomous driving solution! You practiced:
        </p>
        <ul style={{ color: '#15803d', lineHeight: 1.8, paddingLeft: '1.5rem' }}>
          <li>Breaking down complex problems (Decomposition)</li>
          <li>Finding repeating patterns (Pattern Recognition)</li>
          <li>Focusing on key information (Abstraction)</li>
          <li>Creating step-by-step solutions (Algorithm Design)</li>
        </ul>
      </div>

      {/* Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
        <button
          onClick={() => onNavigate('lesson3')}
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
          ← Back to Lesson 3
        </button>
        <button
          onClick={() => onNavigate('assessment')}
          style={{
            padding: '1rem 2rem',
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#dc2626'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ef4444'}
        >
          Take Assessment <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
