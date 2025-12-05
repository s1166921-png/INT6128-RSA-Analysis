import { useState } from 'react';
import { CheckCircle2, XCircle, Award, RefreshCw } from 'lucide-react';

type Page = 'home' | 'lesson1' | 'lesson2' | 'lesson3' | 'activity' | 'assessment';

interface AssessmentProps {
  onNavigate: (page: Page) => void;
}

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: 'Which computational thinking concept involves breaking a large problem into smaller, manageable parts?',
    options: ['Pattern Recognition', 'Decomposition', 'Abstraction', 'Algorithm Design'],
    correct: 1,
    explanation: 'Decomposition is the process of breaking down complex problems into smaller, more manageable sub-problems.'
  },
  {
    id: 2,
    question: 'In autonomous driving, which sensor creates 3D maps of the surrounding environment?',
    options: ['Camera', 'GPS', 'LiDAR', 'Radar'],
    correct: 2,
    explanation: 'LiDAR (Light Detection and Ranging) uses laser beams to create precise 3D maps of the environment.'
  },
  {
    id: 3,
    question: 'What is the main purpose of abstraction in computational thinking?',
    options: [
      'To make problems more complex',
      'To focus on key information while ignoring unnecessary details',
      'To identify repeating patterns',
      'To create step-by-step solutions'
    ],
    correct: 1,
    explanation: 'Abstraction helps us focus on the most important information by filtering out unnecessary details.'
  },
  {
    id: 4,
    question: 'Which of the following is an example of pattern recognition in traffic scenarios?',
    options: [
      'Designing a new traffic light system',
      'Recognizing that "red light means stop" applies to all intersections',
      'Breaking down the parking task into smaller steps',
      'Ignoring the color of other vehicles'
    ],
    correct: 1,
    explanation: 'Pattern recognition identifies that the same rule (red light = stop) applies across multiple similar situations.'
  },
  {
    id: 5,
    question: 'What is an algorithm?',
    options: [
      'A type of sensor used in autonomous vehicles',
      'A step-by-step procedure for solving a problem',
      'The process of removing unnecessary details',
      'A method for identifying patterns'
    ],
    correct: 1,
    explanation: 'An algorithm is a clear, step-by-step procedure or set of rules for solving a problem or completing a task.'
  },
  {
    id: 6,
    question: 'Which module in an autonomous driving system is responsible for detecting other vehicles and pedestrians?',
    options: ['Control Module', 'Decision Module', 'Perception Module', 'Localization Module'],
    correct: 2,
    explanation: 'The Perception Module uses sensors to detect and identify objects in the environment, including vehicles and pedestrians.'
  },
  {
    id: 7,
    question: 'In pseudocode, what does "IF...THEN...ELSE" represent?',
    options: [
      'A loop that repeats actions',
      'A decision point with different outcomes',
      'The start of an algorithm',
      'A variable declaration'
    ],
    correct: 1,
    explanation: 'IF...THEN...ELSE statements represent conditional logic where different actions are taken based on whether a condition is true or false.'
  },
  {
    id: 8,
    question: 'What is the highest level of autonomous driving automation?',
    options: ['Level 3 - Conditional Automation', 'Level 4 - High Automation', 'Level 5 - Full Automation', 'Level 2 - Partial Automation'],
    correct: 2,
    explanation: 'Level 5 represents full automation where the vehicle can drive itself in all conditions without any human intervention.'
  }
];

export default function Assessment({ onNavigate }: AssessmentProps) {
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [submitted, setSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (questionId: number, answerIndex: number) => {
    if (!submitted) {
      setAnswers({ ...answers, [questionId]: answerIndex });
    }
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length === questions.length) {
      setSubmitted(true);
      setShowResults(true);
    } else {
      alert('Please answer all questions before submitting.');
    }
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setShowResults(false);
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correct) {
        correct++;
      }
    });
    return correct;
  };

  const score = calculateScore();
  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.75rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
          Assessment Test
        </h1>
        <p style={{ fontSize: '1.125rem', opacity: 0.9 }}>Duration: 15 minutes | {questions.length} Questions</p>
      </div>

      {/* Instructions */}
      {!submitted && (
        <div style={{
          backgroundColor: '#eff6ff',
          borderRadius: '0.75rem',
          padding: '1.5rem',
          marginBottom: '2rem',
          border: '2px solid #3b82f6'
        }}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#1e40af', marginBottom: '0.75rem' }}>
            📋 Instructions
          </h2>
          <ul style={{ color: '#1e40af', lineHeight: 1.8, paddingLeft: '1.5rem' }}>
            <li>Answer all {questions.length} multiple-choice questions</li>
            <li>Select the best answer for each question</li>
            <li>You can change your answers before submitting</li>
            <li>Click "Submit Assessment" when you're done</li>
          </ul>
        </div>
      )}

      {/* Questions */}
      <div style={{ marginBottom: '2rem' }}>
        {questions.map((q, qIndex) => {
          const isAnswered = answers[q.id] !== undefined;
          const isCorrect = answers[q.id] === q.correct;
          
          return (
            <div
              key={q.id}
              style={{
                backgroundColor: 'white',
                borderRadius: '0.75rem',
                padding: '2rem',
                marginBottom: '1.5rem',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                border: submitted ? (isCorrect ? '2px solid #10b981' : '2px solid #ef4444') : '1px solid #e2e8f0'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  backgroundColor: submitted ? (isCorrect ? '#10b981' : '#ef4444') : '#3b82f6',
                  color: 'white',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '0.875rem',
                  flexShrink: 0
                }}>
                  {qIndex + 1}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#1e293b', lineHeight: 1.6 }}>
                    {q.question}
                  </h3>
                  {submitted && (
                    <div style={{
                      marginTop: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.9375rem',
                      color: isCorrect ? '#166534' : '#991b1b'
                    }}>
                      {isCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                      {isCorrect ? 'Correct!' : 'Incorrect'}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {q.options.map((option, oIndex) => {
                  const isSelected = answers[q.id] === oIndex;
                  const isCorrectOption = oIndex === q.correct;
                  
                  let backgroundColor = '#f8fafc';
                  let borderColor = '#e2e8f0';
                  let textColor = '#475569';

                  if (submitted) {
                    if (isCorrectOption) {
                      backgroundColor = '#f0fdf4';
                      borderColor = '#10b981';
                      textColor = '#166534';
                    } else if (isSelected && !isCorrectOption) {
                      backgroundColor = '#fef2f2';
                      borderColor = '#ef4444';
                      textColor = '#991b1b';
                    }
                  } else if (isSelected) {
                    backgroundColor = '#eff6ff';
                    borderColor = '#3b82f6';
                    textColor = '#1e40af';
                  }

                  return (
                    <div
                      key={oIndex}
                      onClick={() => handleAnswer(q.id, oIndex)}
                      style={{
                        padding: '1rem 1.25rem',
                        backgroundColor,
                        borderRadius: '0.5rem',
                        border: `2px solid ${borderColor}`,
                        cursor: submitted ? 'default' : 'pointer',
                        transition: 'all 0.2s',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem'
                      }}
                      onMouseEnter={(e) => {
                        if (!submitted) {
                          e.currentTarget.style.backgroundColor = '#f1f5f9';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!submitted) {
                          e.currentTarget.style.backgroundColor = backgroundColor;
                        }
                      }}
                    >
                      <div style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        border: `2px solid ${borderColor}`,
                        backgroundColor: isSelected ? borderColor : 'white',
                        flexShrink: 0
                      }} />
                      <span style={{ color: textColor, flex: 1 }}>{option}</span>
                      {submitted && isCorrectOption && <CheckCircle2 size={20} style={{ color: '#10b981' }} />}
                      {submitted && isSelected && !isCorrectOption && <XCircle size={20} style={{ color: '#ef4444' }} />}
                    </div>
                  );
                })}
              </div>

              {/* Explanation */}
              {submitted && (
                <div style={{
                  marginTop: '1.5rem',
                  padding: '1rem',
                  backgroundColor: '#f0f9ff',
                  borderRadius: '0.5rem',
                  borderLeft: '4px solid #3b82f6'
                }}>
                  <p style={{ color: '#1e40af', fontSize: '0.9375rem', lineHeight: 1.7 }}>
                    <strong>Explanation:</strong> {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Results */}
      {showResults && (
        <div style={{
          backgroundColor: 'white',
          borderRadius: '0.75rem',
          padding: '2rem',
          marginBottom: '2rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          textAlign: 'center'
        }}>
          <Award size={64} style={{ color: percentage >= 70 ? '#10b981' : percentage >= 50 ? '#f59e0b' : '#ef4444', margin: '0 auto 1rem' }} />
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '1rem' }}>
            Assessment Complete!
          </h2>
          <div style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            color: percentage >= 70 ? '#10b981' : percentage >= 50 ? '#f59e0b' : '#ef4444',
            marginBottom: '1rem'
          }}>
            {percentage}%
          </div>
          <p style={{ fontSize: '1.25rem', color: '#64748b', marginBottom: '2rem' }}>
            You got {score} out of {questions.length} questions correct
          </p>
          
          {percentage >= 70 && (
            <div style={{ padding: '1.5rem', backgroundColor: '#f0fdf4', borderRadius: '0.75rem', marginBottom: '1rem' }}>
              <p style={{ color: '#166534', fontSize: '1.125rem', fontWeight: 'bold' }}>
                🎉 Excellent Work!
              </p>
              <p style={{ color: '#15803d', marginTop: '0.5rem' }}>
                You've demonstrated a strong understanding of computational thinking and autonomous driving concepts!
              </p>
            </div>
          )}
          {percentage >= 50 && percentage < 70 && (
            <div style={{ padding: '1.5rem', backgroundColor: '#fef3c7', borderRadius: '0.75rem', marginBottom: '1rem' }}>
              <p style={{ color: '#92400e', fontSize: '1.125rem', fontWeight: 'bold' }}>
                👍 Good Effort!
              </p>
              <p style={{ color: '#78350f', marginTop: '0.5rem' }}>
                You have a good grasp of the concepts. Review the lessons to strengthen your understanding!
              </p>
            </div>
          )}
          {percentage < 50 && (
            <div style={{ padding: '1.5rem', backgroundColor: '#fef2f2', borderRadius: '0.75rem', marginBottom: '1rem' }}>
              <p style={{ color: '#991b1b', fontSize: '1.125rem', fontWeight: 'bold' }}>
                📚 Keep Learning!
              </p>
              <p style={{ color: '#7f1d1d', marginTop: '0.5rem' }}>
                Consider reviewing the lessons and trying the assessment again to improve your score!
              </p>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        {!submitted ? (
          <>
            <button
              onClick={() => onNavigate('activity')}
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
              ← Back to Activity
            </button>
            <button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length !== questions.length}
              style={{
                padding: '1rem 2rem',
                backgroundColor: Object.keys(answers).length === questions.length ? '#10b981' : '#94a3b8',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                fontWeight: 'bold',
                cursor: Object.keys(answers).length === questions.length ? 'pointer' : 'not-allowed',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => {
                if (Object.keys(answers).length === questions.length) {
                  e.currentTarget.style.backgroundColor = '#059669';
                }
              }}
              onMouseLeave={(e) => {
                if (Object.keys(answers).length === questions.length) {
                  e.currentTarget.style.backgroundColor = '#10b981';
                }
              }}
            >
              Submit Assessment
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => onNavigate('home')}
              style={{
                padding: '1rem 2rem',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
            >
              ← Back to Home
            </button>
            <button
              onClick={handleReset}
              style={{
                padding: '1rem 2rem',
                backgroundColor: '#f59e0b',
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
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#d97706'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f59e0b'}
            >
              <RefreshCw size={20} /> Retake Assessment
            </button>
          </>
        )}
      </div>
    </div>
  );
}
