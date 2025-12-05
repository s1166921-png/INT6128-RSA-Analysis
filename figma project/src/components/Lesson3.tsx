import { useState } from 'react';
import { Code, Workflow, CheckCircle, Play, AlertTriangle } from 'lucide-react';

export default function Lesson3() {
  const [algorithmSteps, setAlgorithmSteps] = useState<string[]>([]);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const runSimulation = () => {
    setSimulationRunning(true);
    setCurrentStep(0);
    
    const steps = [
      'Sensors detect pedestrian on crosswalk',
      'Distance calculated: 15 meters',
      'Decision: Begin braking',
      'Brake pressure applied',
      'Vehicle speed reducing',
      'Vehicle stopped safely',
      'Wait for pedestrian to cross',
      'Pedestrian cleared crosswalk',
      'Resume driving'
    ];

    let step = 0;
    const interval = setInterval(() => {
      if (step < steps.length) {
        setCurrentStep(step);
        step++;
      } else {
        clearInterval(interval);
        setSimulationRunning(false);
      }
    }, 800);
  };

  const simulationSteps = [
    'Sensors detect pedestrian on crosswalk',
    'Distance calculated: 15 meters',
    'Decision: Begin braking',
    'Brake pressure applied',
    'Vehicle speed reducing',
    'Vehicle stopped safely',
    'Wait for pedestrian to cross',
    'Pedestrian cleared crosswalk',
    'Resume driving'
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl p-8 shadow-xl">
        <h1 className="mb-2">Lesson 3: Algorithm Design & Implementation</h1>
        <p className="text-xl">Creating Step-by-Step Instructions for Autonomous Vehicles</p>
        <div className="mt-4 text-sm bg-white/20 inline-block px-4 py-2 rounded-lg">
          Duration: 45 minutes
        </div>
      </div>

      {/* What is an Algorithm? */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Code className="text-purple-600" size={32} />
          <h2>What is an Algorithm?</h2>
        </div>
        <p className="text-gray-700 mb-4">
          An <strong>algorithm</strong> is a step-by-step set of instructions for solving a problem or 
          completing a task. Think of it like a recipe: it tells you exactly what to do, in what order, 
          to achieve a specific result.
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="text-blue-800 mb-3">Everyday Algorithm Example:</h3>
            <h4 className="mb-2">Making a Sandwich</h4>
            <ol className="space-y-2 text-gray-700">
              <li className="flex gap-2">
                <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">1</span>
                <span>Get two slices of bread</span>
              </li>
              <li className="flex gap-2">
                <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">2</span>
                <span>Spread butter on one slice</span>
              </li>
              <li className="flex gap-2">
                <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">3</span>
                <span>Add filling (cheese, ham, etc.)</span>
              </li>
              <li className="flex gap-2">
                <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">4</span>
                <span>Place second slice on top</span>
              </li>
              <li className="flex gap-2">
                <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">5</span>
                <span>Cut in half (optional)</span>
              </li>
            </ol>
          </div>

          <div className="bg-purple-50 rounded-lg p-4">
            <h3 className="text-purple-800 mb-3">Driving Algorithm Example:</h3>
            <h4 className="mb-2">Approaching a Traffic Light</h4>
            <ol className="space-y-2 text-gray-700">
              <li className="flex gap-2">
                <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">1</span>
                <span>Detect traffic light ahead</span>
              </li>
              <li className="flex gap-2">
                <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">2</span>
                <span>Identify the light color</span>
              </li>
              <li className="flex gap-2">
                <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">3</span>
                <span>IF green THEN continue</span>
              </li>
              <li className="flex gap-2">
                <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">4</span>
                <span>IF yellow THEN slow down</span>
              </li>
              <li className="flex gap-2">
                <span className="bg-purple-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm flex-shrink-0">5</span>
                <span>IF red THEN stop at line</span>
              </li>
            </ol>
          </div>
        </div>

        <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
          <p className="text-gray-700">
            <strong>Key Point:</strong> Algorithms must be precise and unambiguous. A computer can only follow 
            exact instructions, so every step must be clearly defined!
          </p>
        </div>
      </div>

      {/* Algorithm Components */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Workflow className="text-indigo-600" size={32} />
          <h2>Key Components of Algorithms</h2>
        </div>

        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
            <h3 className="text-blue-800 mb-2">1. Sequence</h3>
            <p className="text-gray-700 mb-3">
              Instructions are executed in order, one after another
            </p>
            <div className="bg-white rounded p-3 font-mono text-sm">
              <div>Step 1: Check speed</div>
              <div>Step 2: Check distance to obstacle</div>
              <div>Step 3: Calculate braking force needed</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
            <h3 className="text-green-800 mb-2">2. Selection (Conditional Logic)</h3>
            <p className="text-gray-700 mb-3">
              Making decisions based on conditions using IF-THEN-ELSE statements
            </p>
            <div className="bg-white rounded p-3 font-mono text-sm">
              <div className="text-purple-600">IF</div>
              <div className="ml-4">obstacle detected within 10 meters</div>
              <div className="text-purple-600">THEN</div>
              <div className="ml-4">apply emergency braking</div>
              <div className="text-purple-600">ELSE</div>
              <div className="ml-4">continue at current speed</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-4">
            <h3 className="text-orange-800 mb-2">3. Iteration (Loops)</h3>
            <p className="text-gray-700 mb-3">
              Repeating actions until a condition is met
            </p>
            <div className="bg-white rounded p-3 font-mono text-sm">
              <div className="text-purple-600">WHILE</div>
              <div className="ml-4">red light is on</div>
              <div className="text-purple-600">DO</div>
              <div className="ml-4">remain stopped</div>
              <div className="ml-4">check light color every 0.5 seconds</div>
            </div>
          </div>
        </div>
      </div>

      {/* Algorithm Simulation */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h2 className="mb-4">Interactive Simulation: Pedestrian Detection Algorithm</h2>
        <p className="text-gray-700 mb-4">
          Watch how an autonomous vehicle{"'"}s algorithm responds to a pedestrian crossing:
        </p>

        <div className="bg-gray-900 text-green-400 rounded-lg p-4 font-mono text-sm mb-4 h-64 overflow-y-auto">
          <div className="mb-2 text-gray-500">// Pedestrian Detection Algorithm</div>
          {simulationSteps.map((step, index) => (
            <div
              key={index}
              className={`py-1 transition-all ${
                index <= currentStep
                  ? 'text-green-400'
                  : 'text-gray-600'
              } ${index === currentStep ? 'text-yellow-400 font-bold' : ''}`}
            >
              {index <= currentStep && '> '}
              {step}
              {index === currentStep && ' ⚡'}
            </div>
          ))}
        </div>

        <button
          onClick={runSimulation}
          disabled={simulationRunning}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
            simulationRunning
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-purple-600 hover:bg-purple-700 text-white'
          }`}
        >
          <Play size={20} />
          {simulationRunning ? 'Running Simulation...' : 'Run Simulation'}
        </button>

        <div className="mt-4 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
          <p className="text-gray-700">
            <strong>Notice:</strong> The algorithm follows a logical sequence, makes decisions based on 
            sensor data, and ensures safe operation at every step!
          </p>
        </div>
      </div>

      {/* Real Algorithm Example */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h2 className="mb-4">Real-World Algorithm: Lane Keeping</h2>
        <p className="text-gray-700 mb-4">
          Here{"'"}s a simplified algorithm for keeping an autonomous vehicle centered in its lane:
        </p>

        <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                1
              </div>
              <div>
                <h4 className="mb-1">Detect Lane Markings</h4>
                <p className="text-sm text-gray-600">Use cameras to identify white/yellow lines on both sides</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                2
              </div>
              <div>
                <h4 className="mb-1">Calculate Lane Center</h4>
                <p className="text-sm text-gray-600">Find the midpoint between left and right lane markings</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                3
              </div>
              <div>
                <h4 className="mb-1">Measure Vehicle Position</h4>
                <p className="text-sm text-gray-600">Determine where the car is relative to lane center</p>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-600">
              <div className="font-mono text-sm space-y-1">
                <div className="text-purple-700">IF</div>
                <div className="ml-4 text-gray-700">vehicle is left of center</div>
                <div className="text-purple-700">THEN</div>
                <div className="ml-4 text-gray-700">steer slightly right</div>
                <div className="text-purple-700">ELSE IF</div>
                <div className="ml-4 text-gray-700">vehicle is right of center</div>
                <div className="text-purple-700">THEN</div>
                <div className="ml-4 text-gray-700">steer slightly left</div>
                <div className="text-purple-700">ELSE</div>
                <div className="ml-4 text-gray-700">maintain current steering</div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                4
              </div>
              <div>
                <h4 className="mb-1">Apply Steering Correction</h4>
                <p className="text-sm text-gray-600">Adjust steering wheel angle to center the vehicle</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                5
              </div>
              <div>
                <h4 className="mb-1">Repeat Continuously</h4>
                <p className="text-sm text-gray-600">Loop back to step 1 and repeat every 0.1 seconds</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded flex gap-3">
          <AlertTriangle className="text-yellow-600 flex-shrink-0" size={24} />
          <p className="text-gray-700">
            <strong>Important:</strong> Real autonomous vehicle algorithms are much more complex and include 
            error handling, safety checks, and adaptation to different road conditions!
          </p>
        </div>
      </div>

      {/* Abstraction in Algorithms */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h2 className="mb-4">Abstraction: Simplifying Complexity</h2>
        <p className="text-gray-700 mb-4">
          <strong>Abstraction</strong> means hiding complex details and showing only the essential information. 
          In algorithm design, we often create high-level instructions that hide lower-level complexity.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-red-50 rounded-lg p-4">
            <h3 className="text-red-800 mb-3">❌ Without Abstraction:</h3>
            <div className="bg-white rounded p-3 font-mono text-xs space-y-1 text-gray-700">
              <div>Read camera sensor data</div>
              <div>Apply image processing filter</div>
              <div>Run edge detection algorithm</div>
              <div>Identify straight lines</div>
              <div>Calculate line angles</div>
              <div>Determine which lines are lane markings</div>
              <div>Store lane marking positions</div>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-4">
            <h3 className="text-green-800 mb-3">✅ With Abstraction:</h3>
            <div className="bg-white rounded p-3 font-mono text-xs space-y-1 text-gray-700">
              <div className="text-green-700">DetectLaneMarkings()</div>
            </div>
            <p className="text-sm text-gray-600 mt-3">
              All the complex steps are hidden inside a single function that we can simply call whenever needed!
            </p>
          </div>
        </div>
      </div>

      {/* Key Takeaways */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl p-6 shadow-xl">
        <h2 className="mb-4">Key Takeaways</h2>
        <ul className="space-y-2">
          <li className="flex gap-3">
            <CheckCircle className="flex-shrink-0" size={24} />
            <span>Algorithms are step-by-step instructions for solving problems</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle className="flex-shrink-0" size={24} />
            <span>Key components include sequence, selection (IF-THEN), and iteration (loops)</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle className="flex-shrink-0" size={24} />
            <span>Algorithms must be precise and unambiguous for computers to execute</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle className="flex-shrink-0" size={24} />
            <span>Abstraction helps manage complexity by hiding low-level details</span>
          </li>
          <li className="flex gap-3">
            <CheckCircle className="flex-shrink-0" size={24} />
            <span>Autonomous vehicles rely on sophisticated algorithms for safe operation</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
