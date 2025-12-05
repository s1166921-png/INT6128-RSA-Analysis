import { useState } from 'react';
import { Car, Brain, Radio, CheckCircle, AlertCircle } from 'lucide-react';

export default function Lesson1() {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setShowFeedback(true);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl p-8 shadow-xl">
        <h1 className="mb-2">Lesson 1: Introduction to Autonomous Vehicles</h1>
        <p className="text-xl">Understanding Self-Driving Cars & Computational Thinking</p>
        <div className="mt-4 text-sm bg-white/20 inline-block px-4 py-2 rounded-lg">
          Duration: 45 minutes
        </div>
      </div>

      {/* What is an Autonomous Vehicle? */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Car className="text-indigo-600" size={32} />
          <h2>What is an Autonomous Vehicle?</h2>
        </div>
        <p className="text-gray-700 mb-4">
          An <strong>autonomous vehicle</strong> (also called a self-driving car) is a vehicle capable of 
          sensing its environment and operating without human involvement. These vehicles use a combination 
          of sensors, cameras, radar, and artificial intelligence to navigate safely.
        </p>
        
        <div className="bg-blue-50 rounded-lg p-4 mb-4">
          <h3 className="text-blue-800 mb-3">Key Components:</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4">
              <Radio className="text-blue-600 mb-2" size={24} />
              <h4 className="mb-2">Sensors</h4>
              <p className="text-sm text-gray-600">Detect obstacles, road signs, and other vehicles</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <Brain className="text-purple-600 mb-2" size={24} />
              <h4 className="mb-2">AI System</h4>
              <p className="text-sm text-gray-600">Makes decisions based on sensor data</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <Car className="text-green-600 mb-2" size={24} />
              <h4 className="mb-2">Control System</h4>
              <p className="text-sm text-gray-600">Controls steering, acceleration, and braking</p>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
          <p className="text-gray-700">
            <strong>Did you know?</strong> The first autonomous vehicle experiments began in the 1920s, 
            but modern self-driving cars with advanced AI only emerged in the 21st century!
          </p>
        </div>
      </div>

      {/* Computational Thinking */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Brain className="text-purple-600" size={32} />
          <h2>What is Computational Thinking?</h2>
        </div>
        <p className="text-gray-700 mb-4">
          <strong>Computational thinking</strong> is a problem-solving method that involves breaking down 
          complex problems into smaller, manageable parts. It{"'"}s not just for computers – it{"'"}s a way of 
          thinking that helps us solve all kinds of problems!
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
            <h3 className="text-blue-800 mb-2">1. Decomposition</h3>
            <p className="text-gray-700 text-sm">Breaking a complex problem into smaller, easier-to-manage parts</p>
            <div className="mt-3 bg-white rounded p-3 text-sm">
              <strong>Example:</strong> Breaking down "drive to school" into: start engine, check mirrors, 
              navigate route, park car
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
            <h3 className="text-green-800 mb-2">2. Pattern Recognition</h3>
            <p className="text-gray-700 text-sm">Finding similarities or patterns that help solve problems more efficiently</p>
            <div className="mt-3 bg-white rounded p-3 text-sm">
              <strong>Example:</strong> Recognizing that all stop signs are red octagons with white text
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
            <h3 className="text-purple-800 mb-2">3. Abstraction</h3>
            <p className="text-gray-700 text-sm">Focusing on important information and ignoring irrelevant details</p>
            <div className="mt-3 bg-white rounded p-3 text-sm">
              <strong>Example:</strong> A map shows roads and landmarks but not every tree or building
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4">
            <h3 className="text-orange-800 mb-2">4. Algorithm Design</h3>
            <p className="text-gray-700 text-sm">Creating step-by-step instructions to solve the problem</p>
            <div className="mt-3 bg-white rounded p-3 text-sm">
              <strong>Example:</strong> IF obstacle detected THEN stop car ELSE continue driving
            </div>
          </div>
        </div>
      </div>

      {/* How CT Applies to Autonomous Vehicles */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h2 className="mb-4">How Computational Thinking Powers Self-Driving Cars</h2>
        <div className="space-y-4">
          <div className="flex gap-4 bg-gray-50 rounded-lg p-4">
            <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              1
            </div>
            <div>
              <h3 className="mb-2">Decomposition in Action</h3>
              <p className="text-gray-700">
                A self-driving car breaks down the task of driving into smaller tasks: perception 
                (seeing the environment), planning (deciding what to do), and control (executing the action).
              </p>
            </div>
          </div>

          <div className="flex gap-4 bg-gray-50 rounded-lg p-4">
            <div className="bg-green-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              2
            </div>
            <div>
              <h3 className="mb-2">Pattern Recognition in Action</h3>
              <p className="text-gray-700">
                The car{"'"}s AI learns to recognize patterns: pedestrians crossing at crosswalks, cars 
                slowing down at red lights, and the typical behavior of other drivers.
              </p>
            </div>
          </div>

          <div className="flex gap-4 bg-gray-50 rounded-lg p-4">
            <div className="bg-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              3
            </div>
            <div>
              <h3 className="mb-2">Abstraction in Action</h3>
              <p className="text-gray-700">
                Instead of processing every tiny detail, the car focuses on what matters: lane markings, 
                traffic signals, and nearby objects that could pose a danger.
              </p>
            </div>
          </div>

          <div className="flex gap-4 bg-gray-50 rounded-lg p-4">
            <div className="bg-orange-600 text-white rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              4
            </div>
            <div>
              <h3 className="mb-2">Algorithm Design in Action</h3>
              <p className="text-gray-700">
                The car follows programmed algorithms: "IF the light is red THEN stop at the line," 
                "IF a pedestrian is crossing THEN wait until they pass."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Check */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h2 className="mb-4">Check Your Understanding</h2>
        <div className="bg-indigo-50 rounded-lg p-4 mb-4">
          <p className="text-gray-800 mb-4">
            <strong>Question:</strong> A self-driving car needs to recognize when it{"'"}s safe to change lanes. 
            Which computational thinking concept is it primarily using when it learns to identify the pattern 
            of "no cars in the adjacent lane for at least 3 seconds"?
          </p>
          
          <div className="space-y-2">
            {['Decomposition', 'Pattern Recognition', 'Abstraction', 'Algorithm Design'].map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={showFeedback}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedAnswer === index
                    ? index === 1
                      ? 'border-green-500 bg-green-50'
                      : 'border-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-indigo-300 bg-white'
                } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {showFeedback && selectedAnswer === index && (
                    index === 1 ? <CheckCircle className="text-green-500" /> : <AlertCircle className="text-red-500" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {showFeedback && (
            <div className={`mt-4 p-4 rounded-lg ${selectedAnswer === 1 ? 'bg-green-100' : 'bg-blue-100'}`}>
              <p className="text-gray-800">
                {selectedAnswer === 1 ? (
                  <>
                    <strong>Correct!</strong> Pattern Recognition is the ability to identify similarities 
                    and recurring patterns. The car learns to recognize the pattern of a clear lane over time.
                  </>
                ) : (
                  <>
                    <strong>Not quite.</strong> The correct answer is <strong>Pattern Recognition</strong>. 
                    The car is identifying a recurring pattern (clear lane for 3 seconds) that indicates safety.
                  </>
                )}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Key Takeaways */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl p-6 shadow-xl">
        <h2 className="mb-4">Key Takeaways</h2>
        <ul className="space-y-2">
          <li className="flex gap-3">
            <CheckCircle className="flex-shrink-0" size={24} />
            <span>Autonomous vehicles use sensors, AI, and control systems to drive without human input</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle className="flex-shrink-0" size={24} />
            <span>Computational thinking includes decomposition, pattern recognition, abstraction, and algorithm design</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle className="flex-shrink-0" size={24} />
            <span>Self-driving cars rely heavily on computational thinking to process information and make decisions</span>
          </li>
        </ul>
      </div>
    </div>
  );
}