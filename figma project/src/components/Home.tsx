import { Target, Users, Clock, BookOpen, CheckCircle, Award } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-2xl p-8 shadow-xl">
        <h1 className="mb-4">Welcome to Autonomous Driving Learning Module</h1>
        <p className="text-xl mb-6">
          Explore the fascinating world of self-driving cars through computational thinking!
        </p>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
            <Clock size={18} />
            <span>3 Hours Online Course</span>
          </div>
          <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
            <Users size={18} />
            <span>Grades 7-9</span>
          </div>
        </div>
      </div>

      {/* Course Overview */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <Target className="text-indigo-600" size={28} />
            <h2>Learning Objectives</h2>
          </div>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
              <span>Understand the fundamentals of autonomous vehicles and their components</span>
            </li>
            <li className="flex gap-3">
              <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
              <span>Apply computational thinking to solve real-world problems</span>
            </li>
            <li className="flex gap-3">
              <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
              <span>Develop problem decomposition and pattern recognition skills</span>
            </li>
            <li className="flex gap-3">
              <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
              <span>Design and implement simple algorithms for vehicle navigation</span>
            </li>
            <li className="flex gap-3">
              <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
              <span>Create a simplified autonomous driving solution</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="text-indigo-600" size={28} />
            <h2>Prerequisites</h2>
          </div>
          <ul className="space-y-3 mb-6">
            <li className="flex gap-3">
              <CheckCircle className="text-blue-500 flex-shrink-0" size={20} />
              <span>Basic understanding of logical thinking</span>
            </li>
            <li className="flex gap-3">
              <CheckCircle className="text-blue-500 flex-shrink-0" size={20} />
              <span>Familiarity with basic mathematical concepts</span>
            </li>
            <li className="flex gap-3">
              <CheckCircle className="text-blue-500 flex-shrink-0" size={20} />
              <span>No prior programming experience required</span>
            </li>
          </ul>

          <div className="flex items-center gap-3 mb-4 pt-4 border-t">
            <Users className="text-indigo-600" size={28} />
            <h2>Target Audience</h2>
          </div>
          <p className="text-gray-700">
            This module is designed for secondary school students in Grades 7-9 who are interested in 
            technology, problem-solving, and understanding how computational thinking applies to real-world innovations.
          </p>
        </div>
      </div>

      {/* Course Description */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h2 className="mb-4">Course Description</h2>
        <p className="text-gray-700 mb-4">
          This interactive 3-hour online learning module introduces students to the exciting world of autonomous 
          vehicles through the lens of computational thinking. Students will learn how complex real-world problems 
          can be broken down into manageable components using decomposition, pattern recognition, abstraction, 
          and algorithmic thinking.
        </p>
        <p className="text-gray-700">
          Through engaging lessons, hands-on activities, and interactive challenges, students will develop 
          critical thinking skills while designing their own simplified autonomous driving solution. The module 
          combines theoretical concepts with practical applications, preparing students for future studies in 
          computer science and engineering.
        </p>
      </div>

      {/* Course Structure */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <h2 className="mb-6">Course Structure</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="border-l-4 border-indigo-600 pl-4">
            <h3 className="text-indigo-600 mb-2">Lesson 1</h3>
            <p className="text-gray-700">Introduction to Autonomous Vehicles & Computational Thinking</p>
            <p className="text-sm text-gray-500 mt-2">45 minutes</p>
          </div>
          <div className="border-l-4 border-blue-600 pl-4">
            <h3 className="text-blue-600 mb-2">Lesson 2</h3>
            <p className="text-gray-700">Problem Decomposition & Pattern Recognition</p>
            <p className="text-sm text-gray-500 mt-2">45 minutes</p>
          </div>
          <div className="border-l-4 border-purple-600 pl-4">
            <h3 className="text-purple-600 mb-2">Lesson 3</h3>
            <p className="text-gray-700">Algorithm Design & Implementation</p>
            <p className="text-sm text-gray-500 mt-2">45 minutes</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div className="border-l-4 border-green-600 pl-4">
            <h3 className="text-green-600 mb-2">Interactive Activity</h3>
            <p className="text-gray-700">Design Your Own Autonomous Vehicle</p>
            <p className="text-sm text-gray-500 mt-2">30 minutes</p>
          </div>
          <div className="border-l-4 border-orange-600 pl-4">
            <h3 className="text-orange-600 mb-2">Assessment</h3>
            <p className="text-gray-700">Quiz & Reflection</p>
            <p className="text-sm text-gray-500 mt-2">15 minutes</p>
          </div>
        </div>
      </div>

      {/* Assessment Methods */}
      <div className="bg-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Award className="text-indigo-600" size={28} />
          <h2>Assessment Methods</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="text-blue-700 mb-2">Formative Assessment</h3>
            <p className="text-gray-700 text-sm">Interactive questions throughout lessons to check understanding</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <h3 className="text-green-700 mb-2">Practical Activity</h3>
            <p className="text-gray-700 text-sm">Hands-on design challenge to apply learned concepts</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <h3 className="text-purple-700 mb-2">Final Quiz</h3>
            <p className="text-gray-700 text-sm">Comprehensive assessment covering all module topics</p>
          </div>
        </div>
      </div>

      {/* Get Started */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl p-8 shadow-xl text-center">
        <h2 className="mb-4">Ready to Start Your Journey?</h2>
        <p className="text-lg mb-6">
          Begin with Lesson 1 to explore the fundamentals of autonomous vehicles and computational thinking!
        </p>
        <button className="bg-white text-green-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
          Start Learning
        </button>
      </div>
    </div>
  );
}
