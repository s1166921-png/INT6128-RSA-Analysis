import { useState } from 'react';
import { Car, Sensor, Brain, Settings, CheckCircle, AlertCircle, Lightbulb, Radio } from 'lucide-react';

interface VehicleDesign {
  sensors: string[];
  obstacles: string[];
  decisions: string[];
  features: string[];
}

export default function Activity() {
  const [vehicleDesign, setVehicleDesign] = useState<VehicleDesign>({
    sensors: [],
    obstacles: [],
    decisions: [],
    features: []
  });

  const [completionStatus, setCompletionStatus] = useState({
    sensors: false,
    obstacles: false,
    decisions: false,
    features: false
  });

  const sensorOptions = [
    { id: 'camera', name: 'Front Camera', icon: '📷', desc: 'Detects lane markings and traffic signals' },
    { id: 'radar', name: 'Radar Sensor', icon: '📡', desc: 'Measures distance to objects' },
    { id: 'lidar', name: 'LIDAR', icon: '🔦', desc: 'Creates 3D map of surroundings' },
    { id: 'ultrasonic', name: 'Ultrasonic Sensors', icon: '🔊', desc: 'Detects nearby obstacles when parking' },
  ];

  const obstacleOptions = [
    { id: 'pedestrian', name: 'Pedestrians', icon: '🚶' },
    { id: 'vehicles', name: 'Other Vehicles', icon: '🚗' },
    { id: 'traffic-lights', name: 'Traffic Lights', icon: '🚦' },
    { id: 'road-signs', name: 'Road Signs', icon: '🛑' },
  ];

  const decisionOptions = [
    { id: 'stop', name: 'Emergency Stop', desc: 'IF obstacle < 5m THEN stop immediately' },
    { id: 'lane-keep', name: 'Lane Keeping', desc: 'IF drifting THEN adjust steering' },
    { id: 'traffic-light', name: 'Traffic Light Response', desc: 'IF red light THEN stop at line' },
    { id: 'speed', name: 'Speed Control', desc: 'IF speed limit changes THEN adjust speed' },
  ];

  const featureOptions = [
    { id: 'parking', name: 'Auto Parking', icon: '🅿️' },
    { id: 'cruise', name: 'Adaptive Cruise Control', icon: '🎯' },
    { id: 'warning', name: 'Collision Warning', icon: '⚠️' },
    { id: 'navigation', name: 'GPS Navigation', icon: '🗺️' },
  ];

  const toggleSelection = (category: keyof VehicleDesign, item: string) => {
    setVehicleDesign(prev => {
      const currentItems = prev[category];
      const newItems = currentItems.includes(item)
        ? currentItems.filter(i => i !== item)
        : [...currentItems, item];
      
      return { ...prev, [category]: newItems };
    });

    setCompletionStatus(prev => ({
      ...prev,
      [category]: true
    }));
  };

  const allCompleted = Object.values(completionStatus).every(status => status);
  const designScore = 
    vehicleDesign.sensors.length + 
    vehicleDesign.obstacles.length + 
    vehicleDesign.decisions.length + 
    vehicleDesign.features.length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl p-8 shadow-xl">
        <h1 className="mb-2">Interactive Activity: Design Your Autonomous Vehicle</h1>
        <p className="text-xl">Apply computational thinking to create your own self-driving car solution!</p>
        <div className="mt-4 text-sm bg-white/20 inline-block px-4 py-2 rounded-lg">
          Duration: 30 minutes
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Lightbulb className="text-yellow-600" size={32} />
          <h2>Your Mission</h2>
        </div>
        <p className="text-gray-700 mb-4">
          You are an engineer tasked with designing a simplified autonomous vehicle for a school campus. 
          The vehicle needs to navigate safely at low speeds (10-15 mph) while avoiding pedestrians and 
          following basic traffic rules.
        </p>
        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="text-blue-800 mb-3">Design Requirements:</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex gap-2">
              <CheckCircle className="text-blue-600 flex-shrink-0" size={20} />
              <span>Select sensors for your vehicle (choose at least 2)</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle className="text-blue-600 flex-shrink-0" size={20} />
              <span>Identify obstacles your vehicle must detect (choose at least 2)</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle className="text-blue-600 flex-shrink-0" size={20} />
              <span>Design decision algorithms (choose at least 2)</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle className="text-blue-600 flex-shrink-0" size={20} />
              <span>Add special features (choose at least 1)</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Progress Tracker */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h2>Design Progress</h2>
          <div className="text-2xl font-bold text-indigo-600">{designScore} components selected</div>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {[
            { key: 'sensors', label: 'Sensors', icon: Radio },
            { key: 'obstacles', label: 'Obstacles', icon: AlertCircle },
            { key: 'decisions', label: 'Decisions', icon: Brain },
            { key: 'features', label: 'Features', icon: Settings },
          ].map((item) => (
            <div
              key={item.key}
              className={`p-4 rounded-lg border-2 transition-all ${
                completionStatus[item.key as keyof typeof completionStatus]
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <item.icon 
                className={completionStatus[item.key as keyof typeof completionStatus] ? 'text-green-600' : 'text-gray-400'} 
                size={24} 
              />
              <p className="text-sm mt-2">{item.label}</p>
              {completionStatus[item.key as keyof typeof completionStatus] && (
                <CheckCircle className="text-green-600 mt-1" size={16} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Sensor Selection */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Radio className="text-purple-600" size={28} />
          <h2>Step 1: Choose Your Sensors</h2>
        </div>
        <p className="text-gray-700 mb-4">
          Select the sensors your autonomous vehicle will use to perceive its environment:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {sensorOptions.map((sensor) => (
            <button
              key={sensor.id}
              onClick={() => toggleSelection('sensors', sensor.id)}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                vehicleDesign.sensors.includes(sensor.id)
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 bg-white hover:border-purple-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{sensor.icon}</span>
                    <h3>{sensor.name}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{sensor.desc}</p>
                </div>
                {vehicleDesign.sensors.includes(sensor.id) && (
                  <CheckCircle className="text-purple-600 flex-shrink-0" size={24} />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Obstacle Detection */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="text-red-600" size={28} />
          <h2>Step 2: Identify Obstacles to Detect</h2>
        </div>
        <p className="text-gray-700 mb-4">
          What types of obstacles should your vehicle be able to detect and avoid?
        </p>
        <div className="grid md:grid-cols-4 gap-4">
          {obstacleOptions.map((obstacle) => (
            <button
              key={obstacle.id}
              onClick={() => toggleSelection('obstacles', obstacle.id)}
              className={`p-4 rounded-lg border-2 text-center transition-all ${
                vehicleDesign.obstacles.includes(obstacle.id)
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-200 bg-white hover:border-red-300'
              }`}
            >
              <div className="text-4xl mb-2">{obstacle.icon}</div>
              <p className="text-sm">{obstacle.name}</p>
              {vehicleDesign.obstacles.includes(obstacle.id) && (
                <CheckCircle className="text-red-600 mx-auto mt-2" size={20} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Decision Algorithms */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Brain className="text-blue-600" size={28} />
          <h2>Step 3: Design Decision Algorithms</h2>
        </div>
        <p className="text-gray-700 mb-4">
          Select the decision-making algorithms your vehicle will use:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {decisionOptions.map((decision) => (
            <button
              key={decision.id}
              onClick={() => toggleSelection('decisions', decision.id)}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                vehicleDesign.decisions.includes(decision.id)
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3>{decision.name}</h3>
                {vehicleDesign.decisions.includes(decision.id) && (
                  <CheckCircle className="text-blue-600 flex-shrink-0" size={24} />
                )}
              </div>
              <div className="bg-gray-100 rounded p-2 font-mono text-xs text-gray-700">
                {decision.desc}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Special Features */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Settings className="text-green-600" size={28} />
          <h2>Step 4: Add Special Features</h2>
        </div>
        <p className="text-gray-700 mb-4">
          Choose additional features to enhance your autonomous vehicle:
        </p>
        <div className="grid md:grid-cols-4 gap-4">
          {featureOptions.map((feature) => (
            <button
              key={feature.id}
              onClick={() => toggleSelection('features', feature.id)}
              className={`p-4 rounded-lg border-2 text-center transition-all ${
                vehicleDesign.features.includes(feature.id)
                  ? 'border-green-500 bg-green-50'
                  : 'border-gray-200 bg-white hover:border-green-300'
              }`}
            >
              <div className="text-4xl mb-2">{feature.icon}</div>
              <p className="text-sm">{feature.name}</p>
              {vehicleDesign.features.includes(feature.id) && (
                <CheckCircle className="text-green-600 mx-auto mt-2" size={20} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Design Summary */}
      {allCompleted && (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <Car className="text-white" size={32} />
            <h2>Your Vehicle Design Summary</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/10 rounded-lg p-4">
              <h3 className="mb-3 flex items-center gap-2">
                <Radio size={20} />
                Sensors ({vehicleDesign.sensors.length})
              </h3>
              <ul className="space-y-1 text-sm">
                {vehicleDesign.sensors.map((id) => {
                  const sensor = sensorOptions.find(s => s.id === id);
                  return <li key={id}>• {sensor?.name}</li>;
                })}
              </ul>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <h3 className="mb-3 flex items-center gap-2">
                <AlertCircle size={20} />
                Obstacles ({vehicleDesign.obstacles.length})
              </h3>
              <ul className="space-y-1 text-sm">
                {vehicleDesign.obstacles.map((id) => {
                  const obstacle = obstacleOptions.find(o => o.id === id);
                  return <li key={id}>• {obstacle?.name}</li>;
                })}
              </ul>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <h3 className="mb-3 flex items-center gap-2">
                <Brain size={20} />
                Decision Algorithms ({vehicleDesign.decisions.length})
              </h3>
              <ul className="space-y-1 text-sm">
                {vehicleDesign.decisions.map((id) => {
                  const decision = decisionOptions.find(d => d.id === id);
                  return <li key={id}>• {decision?.name}</li>;
                })}
              </ul>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <h3 className="mb-3 flex items-center gap-2">
                <Settings size={20} />
                Special Features ({vehicleDesign.features.length})
              </h3>
              <ul className="space-y-1 text-sm">
                {vehicleDesign.features.map((id) => {
                  const feature = featureOptions.find(f => f.id === id);
                  return <li key={id}>• {feature?.name}</li>;
                })}
              </ul>
            </div>
          </div>

          <div className="mt-6 bg-white/20 rounded-lg p-4">
            <h3 className="mb-2">Computational Thinking Applied:</h3>
            <ul className="space-y-2 text-sm">
              <li>✅ <strong>Decomposition:</strong> Broke down vehicle design into sensors, obstacles, decisions, and features</li>
              <li>✅ <strong>Pattern Recognition:</strong> Identified common obstacles and driving scenarios</li>
              <li>✅ <strong>Abstraction:</strong> Focused on essential components without implementation details</li>
              <li>✅ <strong>Algorithm Design:</strong> Created decision-making rules for various situations</li>
            </ul>
          </div>

          <div className="mt-4 text-center">
            <p className="text-xl">🎉 Congratulations! Your autonomous vehicle design is complete!</p>
            <p className="mt-2">Design Score: <strong>{designScore}</strong> components</p>
          </div>
        </div>
      )}
    </div>
  );
}