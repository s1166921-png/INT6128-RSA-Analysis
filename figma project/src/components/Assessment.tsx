import { useState } from 'react';
import { ClipboardCheck, CheckCircle, XCircle, Award, RotateCcw } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export default function Assessment() {
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [submitted, setSubmitted] = useState(false);
  const [reflection, setReflection] = useState('');

  const questions: Question[] = [
    {
      id: 1,
      question: 'What are the four main components of computational thinking?',
      options: [
        'Programming, Testing, Debugging, Deployment',
        'Decomposition, Pattern Recognition, Abstraction, Algorithm Design',
        'Hardware, Software, Network, Database',
        'Input, Process, Output, Storage'
      ],
      correctAnswer: 1,
      explanation: 'Computational thinking consists of four key components: Decomposition (breaking down problems), Pattern Recognition (finding similarities), Abstraction (focusing on important details), and Algorithm Design (creating step-by-step solutions).'
    },
    {
      id: 2,
      question: 'Which sensor would be MOST useful for an autonomous vehicle to create a detailed 3D map of its surroundings?',
      options: [
        'Front camera only',
        'LIDAR',
        'GPS receiver',
        'Microphone'
      ],
      correctAnswer: 1,
      explanation: 'LIDAR (Light Detection and Ranging) uses laser pulses to create detailed 3D maps of the environment, making it ideal for autonomous vehicles to understand their surroundings with precision.'
    },
    {
      id: 3,
      question: 'An autonomous vehicle detects a pedestrian crossing 20 meters ahead and begins to slow down. This is an example of which computational thinking component?',
      options: [
        'Decomposition',
        'Pattern Recognition',
        'Algorithm Design',
        'Abstraction'
      ],
      correctAnswer: 2,
      explanation: 'This is Algorithm Design in action - the vehicle follows a programmed set of instructions: IF pedestrian detected WITHIN certain distance THEN apply brakes with appropriate force.'
    },
    {
      id: 4,
      question: 'Breaking down the task of "making a left turn" into sub-tasks like "detect intersection," "check traffic," and "execute turn" is an example of:',
      options: [
        'Pattern Recognition',
        'Abstraction',
        'Decomposition',
        'Algorithm Design'
      ],
      correctAnswer: 2,
      explanation: 'Decomposition is the process of breaking a complex problem into smaller, more manageable sub-problems that can be solved independently.'
    },
    {
      id: 5,
      question: 'When an autonomous vehicle recognizes that all stop signs are red octagons, it is using:',
      options: [
        'Decomposition',
        'Pattern Recognition',
        'Algorithm Design',
        'Machine Learning only'
      ],
      correctAnswer: 1,
      explanation: 'Pattern Recognition involves identifying similarities and recurring characteristics - in this case, the consistent shape and color of stop signs.'
    },
    {
      id: 6,
      question: 'Which statement about algorithms is TRUE?',
      options: [
        'Algorithms only work with computers',
        'Algorithms must be written in programming code',
        'Algorithms are step-by-step instructions that can be followed by humans or computers',
        'Algorithms cannot include decision-making (IF-THEN) logic'
      ],
      correctAnswer: 2,
      explanation: 'Algorithms are step-by-step procedures for solving problems that can be followed by humans or computers. They can be written in natural language, pseudocode, or programming languages.'
    },
    {
      id: 7,
      question: 'An autonomous vehicle focuses on detecting lane markings and traffic signals while ignoring the color of buildings or trees. This demonstrates:',
      options: [
        'Pattern Recognition',
        'Decomposition',
        'Abstraction',
        'Poor sensor design'
      ],
      correctAnswer: 2,
      explanation: 'Abstraction involves filtering out unnecessary details and focusing only on relevant information. The vehicle abstracts away irrelevant details to focus on what matters for safe driving.'
    },
    {
      id: 8,
      question: 'What type of algorithm structure allows a self-driving car to repeatedly check if a red light has turned green?',
      options: [
        'Sequence',
        'Selection (IF-THEN-ELSE)',
        'Iteration (Loop)',
        'Function call'
      ],
      correctAnswer: 2,
      explanation: 'Iteration (loops) allow a process to repeat until a condition is met. A WHILE loop would continuously check the traffic light status until it changes to green.'
    },
    {
      id: 9,
      question: 'Which component is NOT typically part of an autonomous vehicle system?',
      options: [
        'Sensors for environment detection',
        'AI system for decision-making',
        'Manual steering wheel only',
        'Control system for vehicle operation'
      ],
      correctAnswer: 2,
      explanation: 'While autonomous vehicles may have manual controls as a backup, they are not limited to "manual steering wheel only." They require sensors, AI systems, and automated control systems.'
    },
    {
      id: 10,
      question: 'In the algorithm: "IF obstacle detected WITHIN 10 meters THEN apply emergency brake ELSE continue at current speed," which component is being used?',
      options: [
        'Sequence only',
        'Selection (conditional logic)',
        'Iteration',
        'Decomposition'
      ],
      correctAnswer: 1,
      explanation: 'This is Selection or conditional logic using IF-THEN-ELSE structure. The algorithm makes a decision based on whether a condition (obstacle within 10 meters) is true or false.'
    }
  ];

  const handleAnswer = (questionId: number, optionIndex: number) => {
    if (!submitted) {
      setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
    }
  };

  const handleSubmit = () => {
    if (Object.keys(answers).length === questions.length) {
      setSubmitted(true);
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setReflection('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  const score = submitted ? calculateScore() : 0;
  const percentage = submitted ? Math.round((score / questions.length) * 100) : 0;

  const getGrade = (percent: number) => {
    if (percent >= 90) return { grade: 'A', color: 'text-green-600', bg: 'bg-green-50' };
    if (percent >= 80) return { grade: 'B', color: 'text-blue-600', bg: 'bg-blue-50' };
    if (percent >= 70) return { grade: 'C', color: 'text-yellow-600', bg: 'bg-yellow-50' };
    if (percent >= 60) return { grade: 'D', color: 'text-orange-600', bg: 'bg-orange-50' };
    return { grade: 'F', color: 'text-red-600', bg: 'bg-red-50' };
  };

  const gradeInfo = getGrade(percentage);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl p-8 shadow-xl">
        <h1 className="mb-2">Final Assessment</h1>
        <p className="text-xl">Test your knowledge of autonomous vehicles and computational thinking</p>
        <div className="mt-4 text-sm bg-white/20 inline-block px-4 py-2 rounded-lg">
          Duration: 15 minutes | 10 Questions
        </div>
      </div>

      {/* Instructions */}
      {!submitted && (
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <ClipboardCheck className="text-orange-600" size={28} />
            <h2>Assessment Instructions</h2>
          </div>
          <ul className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <CheckCircle className="text-orange-600 flex-shrink-0" size={20} />
              <span>Answer all 10 multiple-choice questions</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle className="text-orange-600 flex-shrink-0" size={20} />
              <span>Select the best answer for each question</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle className="text-orange-600 flex-shrink-0" size={20} />
              <span>You can change your answers before submitting</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle className="text-orange-600 flex-shrink-0" size={20} />
              <span>Review the explanations after submission to learn from mistakes</span>
            </li>
          </ul>
        </div>
      )}

      {/* Questions */}
      <div className="space-y-6">
        {questions.map((q, index) => {
          const isAnswered = answers[q.id] !== undefined;
          const isCorrect = submitted && answers[q.id] === q.correctAnswer;
          const isIncorrect = submitted && answers[q.id] !== q.correctAnswer;

          return (
            <div
              key={q.id}
              className={`bg-white rounded-xl p-6 shadow-lg border-2 ${
                submitted
                  ? isCorrect
                    ? 'border-green-500'
                    : 'border-red-500'
                  : isAnswered
                  ? 'border-blue-500'
                  : 'border-gray-200'
              }`}
            >
              <div className="flex gap-4 mb-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  submitted
                    ? isCorrect
                      ? 'bg-green-600 text-white'
                      : 'bg-red-600 text-white'
                    : 'bg-indigo-600 text-white'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h3 className="mb-4">{q.question}</h3>
                  <div className="space-y-2">
                    {q.options.map((option, optionIndex) => {
                      const isSelected = answers[q.id] === optionIndex;
                      const isCorrectOption = optionIndex === q.correctAnswer;
                      const showAsCorrect = submitted && isCorrectOption;
                      const showAsIncorrect = submitted && isSelected && !isCorrectOption;

                      return (
                        <button
                          key={optionIndex}
                          onClick={() => handleAnswer(q.id, optionIndex)}
                          disabled={submitted}
                          className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                            showAsCorrect
                              ? 'border-green-500 bg-green-50'
                              : showAsIncorrect
                              ? 'border-red-500 bg-red-50'
                              : isSelected
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 bg-white hover:border-blue-300'
                          } ${submitted ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{option}</span>
                            {submitted && (
                              showAsCorrect ? (
                                <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                              ) : showAsIncorrect ? (
                                <XCircle className="text-red-600 flex-shrink-0" size={20} />
                              ) : null
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Explanation */}
              {submitted && (
                <div className={`mt-4 p-4 rounded-lg ${isCorrect ? 'bg-green-50' : 'bg-blue-50'}`}>
                  <p className="text-sm">
                    <strong>{isCorrect ? '✅ Correct!' : 'ℹ️ Explanation:'}</strong> {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      {!submitted && (
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-700">
                Questions answered: <strong>{Object.keys(answers).length} / {questions.length}</strong>
              </p>
              {Object.keys(answers).length < questions.length && (
                <p className="text-sm text-orange-600 mt-1">
                  Please answer all questions before submitting
                </p>
              )}
            </div>
            <button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length < questions.length}
              className={`px-8 py-3 rounded-lg transition-all ${
                Object.keys(answers).length === questions.length
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Submit Assessment
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      {submitted && (
        <div className="space-y-6">
          <div className={`rounded-xl p-8 shadow-xl ${gradeInfo.bg}`}>
            <div className="flex items-center gap-4 mb-6">
              <Award className={gradeInfo.color} size={48} />
              <div>
                <h2 className={gradeInfo.color}>Assessment Complete!</h2>
                <p className="text-gray-700">Your results are ready</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white rounded-lg p-6 text-center">
                <p className="text-gray-600 mb-2">Score</p>
                <p className="text-4xl font-bold text-indigo-600">{score}/{questions.length}</p>
              </div>
              <div className="bg-white rounded-lg p-6 text-center">
                <p className="text-gray-600 mb-2">Percentage</p>
                <p className="text-4xl font-bold text-blue-600">{percentage}%</p>
              </div>
              <div className="bg-white rounded-lg p-6 text-center">
                <p className="text-gray-600 mb-2">Grade</p>
                <p className={`text-4xl font-bold ${gradeInfo.color}`}>{gradeInfo.grade}</p>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="mb-4">Performance Feedback</h3>
              {percentage >= 90 && (
                <p className="text-gray-700">
                  <strong>Excellent work!</strong> You have demonstrated a strong understanding of autonomous 
                  vehicles and computational thinking concepts. You{"'"}re ready to explore more advanced topics!
                </p>
              )}
              {percentage >= 70 && percentage < 90 && (
                <p className="text-gray-700">
                  <strong>Good job!</strong> You have a solid grasp of the key concepts. Review the explanations 
                  for the questions you missed to strengthen your understanding.
                </p>
              )}
              {percentage >= 50 && percentage < 70 && (
                <p className="text-gray-700">
                  <strong>You{"'"}re on the right track!</strong> Consider reviewing the lesson materials, 
                  especially focusing on the areas where you had incorrect answers.
                </p>
              )}
              {percentage < 50 && (
                <p className="text-gray-700">
                  <strong>Keep learning!</strong> We recommend revisiting the lessons and trying the interactive 
                  activities again before retaking the assessment.
                </p>
              )}
            </div>
          </div>

          {/* Reflection */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <h2 className="mb-4">Reflection (Optional)</h2>
            <p className="text-gray-700 mb-4">
              Reflect on what you learned in this module. What was most interesting? How might you apply 
              computational thinking to other problems?
            </p>
            <textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="Write your reflection here..."
              className="w-full h-32 p-4 border-2 border-gray-300 rounded-lg focus:border-indigo-500 focus:outline-none"
            />
            {reflection && (
              <p className="mt-2 text-sm text-green-600">✓ Reflection saved</p>
            )}
          </div>

          {/* Reset Button */}
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <p className="text-gray-700">
                Want to try again and improve your score?
              </p>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-all"
              >
                <RotateCcw size={20} />
                Retake Assessment
              </button>
            </div>
          </div>

          {/* Certificate */}
          {percentage >= 70 && (
            <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white rounded-xl p-8 shadow-xl text-center">
              <Award className="mx-auto mb-4" size={64} />
              <h2 className="mb-2">🎉 Congratulations!</h2>
              <p className="text-xl mb-4">
                You have successfully completed the Autonomous Driving & Computational Thinking module!
              </p>
              <div className="bg-white text-gray-800 rounded-lg p-6 max-w-2xl mx-auto">
                <p className="mb-2">Certificate of Completion</p>
                <h3 className="mb-4">INT6064 - Autonomous Vehicles Module</h3>
                <p className="text-gray-600">
                  This certifies that the learner has successfully completed the 3-hour interactive 
                  learning module on autonomous vehicles and computational thinking, demonstrating 
                  proficiency in problem decomposition, pattern recognition, abstraction, and algorithm design.
                </p>
                <p className="mt-4 text-sm text-gray-500">Score: {percentage}% | Grade: {gradeInfo.grade}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
