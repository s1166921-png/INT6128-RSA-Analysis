import { useState } from 'react';
import { Layers, Search, CheckCircle, ArrowRight } from 'lucide-react';

export default function Lesson2() {
  const [decompositionSteps, setDecompositionSteps] = useState<boolean[]>([false, false, false, false]);
  const [patternMatches, setPatternMatches] = useState<(number | null)[]>([null, null, null]);

  const toggleStep = (index: number) => {
    const newSteps = [...decompositionSteps];
    newSteps[index] = !newSteps[index];
    setDecompositionSteps(newSteps);
  };

  const handlePatternMatch = (scenarioIndex: number, patternIndex: number) => {
    const newMatches = [...patternMatches];
    newMatches[scenarioIndex] = patternIndex;
    setPatternMatches(newMatches);
  };

  const correctPatterns = [1, 0, 2];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl p-8 shadow-xl">
        <h1 className="mb-2">Lesson 2: Problem Decomposition & Pattern Recognition</h1>
        <p className="text-xl">Breaking Down Complex Problems & Finding Patterns</p>
        <div className="mt-4 text-sm bg-white/20 inline-block px-4 py-2 rounded-lg">
          Duration: 45 minutes
        </div>
      </div>

      {/* Problem Decomposition */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Layers className="text-blue-600" size={32} />
          <h2>Problem Decomposition</h2>
        </div>
        <p className="text-gray-700 mb-4">
          <strong>Decomposition</strong> means breaking a large, complex problem into smaller, more manageable 
          sub-problems. This is essential for programming autonomous vehicles because the task of "driving safely" 
          is incredibly complex!
        </p>

        <div className="bg-blue-50 rounded-lg p-4 mb-4">
          <h3 className="text-blue-800 mb-3">Example: Decomposing "Make a Left Turn"</h3>
          <p className="text-gray-700 mb-4">
            Let{"'"}s break down the seemingly simple task of making a left turn at an intersection:
          </p>
          
          <div className="space-y-3">
            {[
              {
                title: '1. Detect the Intersection',
                content: 'Use sensors and cameras to identify lane markings, traffic lights, and road signs'
              },
              {
                title: '2. Check Traffic Conditions',
                content: 'Scan for oncoming vehicles, pedestrians in crosswalks, and traffic signal status'
              },
              {
                title: '3. Plan the Turn',
                content: 'Calculate the optimal path, speed, and steering angle for the turn'
              },
              {
                title: '4. Execute the Turn',
                content: 'Control steering, acceleration, and braking to complete the maneuver safely'
              }
            ].map((step, index) => (
              <div key={index}>
                <button
                  onClick={() => toggleStep(index)}
                  className="w-full text-left bg-white rounded-lg p-4 border-2 border-blue-200 hover:border-blue-400 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-800">{step.title}</span>
                    <ArrowRight 
                      className={`text-blue-600 transition-transform ${decompositionSteps[index] ? 'rotate-90' : ''}`} 
                      size={20} 
                    />
                  </div>
                </button>
                {decompositionSteps[index] && (
                  <div className="ml-4 mt-2 p-4 bg-blue-100 rounded-lg border-l-4 border-blue-600">
                    <p className="text-gray-700">{step.content}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
          <p className="text-gray-700">
            <strong>Why is this important?</strong> Each of these sub-problems can be solved independently and 
            then integrated together. This makes complex programming tasks manageable!
          </p>
        </div>
      </div>

      {/* Real-World Decomposition Exercise */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h2 className="mb-4">Interactive Exercise: Decompose a Problem</h2>
        <div className="bg-purple-50 rounded-lg p-4">
          <h3 className="text-purple-800 mb-3">Scenario: Parallel Parking</h3>
          <p className="text-gray-700 mb-4">
            Think about how you would break down the task of parallel parking an autonomous vehicle. 
            Consider what the car needs to detect, calculate, and execute.
          </p>
          
          <div className="bg-white rounded-lg p-4 mb-4">
            <h4 className="mb-3">Possible Sub-Problems:</h4>
            <div className="grid md:grid-cols-2 gap-3">
              <div className="bg-purple-100 rounded p-3">
                <CheckCircle className="text-purple-600 mb-1" size={20} />
                <p className="text-sm">Identify parking space size</p>
              </div>
              <div className="bg-purple-100 rounded p-3">
                <CheckCircle className="text-purple-600 mb-1" size={20} />
                <p className="text-sm">Calculate distance from curb</p>
              </div>
              <div className="bg-purple-100 rounded p-3">
                <CheckCircle className="text-purple-600 mb-1" size={20} />
                <p className="text-sm">Determine steering angles</p>
              </div>
              <div className="bg-purple-100 rounded p-3">
                <CheckCircle className="text-purple-600 mb-1" size={20} />
                <p className="text-sm">Control forward/reverse motion</p>
              </div>
              <div className="bg-purple-100 rounded p-3">
                <CheckCircle className="text-purple-600 mb-1" size={20} />
                <p className="text-sm">Monitor surrounding vehicles</p>
              </div>
              <div className="bg-purple-100 rounded p-3">
                <CheckCircle className="text-purple-600 mb-1" size={20} />
                <p className="text-sm">Adjust final position</p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
            <p className="text-gray-700 text-sm">
              <strong>Reflection:</strong> Notice how breaking the problem down makes it less overwhelming. 
              Each sub-problem can be solved with specific sensors and algorithms!
            </p>
          </div>
        </div>
      </div>

      {/* Pattern Recognition */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Search className="text-green-600" size={32} />
          <h2>Pattern Recognition</h2>
        </div>
        <p className="text-gray-700 mb-4">
          <strong>Pattern recognition</strong> is the ability to find similarities, trends, and regularities 
          in data. Autonomous vehicles constantly look for patterns to predict what will happen next and 
          respond appropriately.
        </p>

        <div className="bg-green-50 rounded-lg p-4 mb-4">
          <h3 className="text-green-800 mb-3">Types of Patterns in Autonomous Driving:</h3>
          
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4 border-l-4 border-green-600">
              <h4 className="text-green-800 mb-2">Visual Patterns</h4>
              <p className="text-gray-700 text-sm mb-2">
                Recognizing objects by their shape, color, and features
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">Stop signs (red octagon)</span>
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">Yellow lights (caution)</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Lane markings (white lines)</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border-l-4 border-blue-600">
              <h4 className="text-blue-800 mb-2">Behavioral Patterns</h4>
              <p className="text-gray-700 text-sm mb-2">
                Predicting what other road users will do based on common behaviors
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Cars brake at red lights</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Pedestrians cross at crosswalks</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">Turn signals indicate direction</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4 border-l-4 border-purple-600">
              <h4 className="text-purple-800 mb-2">Environmental Patterns</h4>
              <p className="text-gray-700 text-sm mb-2">
                Understanding how road conditions affect driving
              </p>
              <div className="flex gap-2 flex-wrap">
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Rain = slippery roads</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">School zone = slow speed</span>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">Highway = faster speed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pattern Matching Exercise */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h2 className="mb-4">Interactive Exercise: Match the Patterns</h2>
        <p className="text-gray-700 mb-4">
          Match each driving scenario with the type of pattern recognition being used:
        </p>

        <div className="space-y-4">
          {[
            {
              scenario: 'The car detects a flashing yellow light and knows to proceed with caution',
              options: ['Behavioral Pattern', 'Visual Pattern', 'Environmental Pattern']
            },
            {
              scenario: 'The car notices vehicles ahead are slowing down and predicts traffic congestion',
              options: ['Behavioral Pattern', 'Visual Pattern', 'Environmental Pattern']
            },
            {
              scenario: 'The car recognizes snow on the road and adjusts braking distance',
              options: ['Behavioral Pattern', 'Visual Pattern', 'Environmental Pattern']
            }
          ].map((item, scenarioIndex) => (
            <div key={scenarioIndex} className="bg-gray-50 rounded-lg p-4">
              <p className="text-gray-800 mb-3">
                <strong>Scenario {scenarioIndex + 1}:</strong> {item.scenario}
              </p>
              <div className="grid md:grid-cols-3 gap-2">
                {item.options.map((option, optionIndex) => (
                  <button
                    key={optionIndex}
                    onClick={() => handlePatternMatch(scenarioIndex, optionIndex)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      patternMatches[scenarioIndex] === optionIndex
                        ? optionIndex === correctPatterns[scenarioIndex]
                          ? 'border-green-500 bg-green-50'
                          : 'border-red-500 bg-red-50'
                        : 'border-gray-200 bg-white hover:border-blue-300'
                    }`}
                  >
                    {option}
                    {patternMatches[scenarioIndex] === optionIndex && (
                      <div className="mt-2">
                        {optionIndex === correctPatterns[scenarioIndex] ? (
                          <CheckCircle className="text-green-500 mx-auto" size={20} />
                        ) : (
                          <span className="text-red-500 text-sm">Try again</span>
                        )}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {patternMatches.every((match, index) => match === correctPatterns[index]) && (
          <div className="mt-4 bg-green-100 border-l-4 border-green-500 p-4 rounded">
            <p className="text-green-800">
              <strong>Excellent work!</strong> You{"'"}ve correctly identified all three pattern types. 
              Understanding these patterns is crucial for programming intelligent vehicle behavior!
            </p>
          </div>
        )}
      </div>

      {/* Key Takeaways */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl p-6 shadow-xl">
        <h2 className="mb-4">Key Takeaways</h2>
        <ul className="space-y-2">
          <li className="flex gap-3">
            <CheckCircle className="flex-shrink-0" size={24} />
            <span>Decomposition breaks complex problems into manageable sub-problems</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle className="flex-shrink-0" size={24} />
            <span>Each sub-problem can be solved independently and then integrated</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle className="flex-shrink-0" size={24} />
            <span>Pattern recognition helps autonomous vehicles predict and respond to situations</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle className="flex-shrink-0" size={24} />
            <span>Visual, behavioral, and environmental patterns are all crucial for safe driving</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
