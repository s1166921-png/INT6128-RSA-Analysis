import { Target, Users, BookOpen, CheckCircle } from 'lucide-react';

export default function CourseOverview() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-white mb-4">Course Overview</h2>
        <p className="text-slate-300">
          This interactive learning module explores RSA cryptography through the STEM methodology,
          analyzing its mathematical foundations, security principles, and practical applications
          in cybersecurity education.
        </p>
      </div>

      {/* Learning Objectives */}
      <div className="bg-blue-900/30 border border-blue-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-6 h-6 text-blue-400" />
          <h3 className="text-white">Course Intended Learning Objectives (CILOs)</h3>
        </div>
        <div className="space-y-4">
          <div className="flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
            <div>
              <p className="text-blue-300">CILO2: Basic Theories and Principles</p>
              <p className="text-slate-300 text-sm mt-1">
                Understand and describe the mathematical foundations of RSA encryption, including
                modular arithmetic, prime numbers, and the Extended Euclid Algorithm.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
            <div>
              <p className="text-blue-300">CILO3: Security Solutions Analysis</p>
              <p className="text-slate-300 text-sm mt-1">
                Analyze RSA implementation strategies, key selection criteria, and their
                applications in securing educational data and communications.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
            <div>
              <p className="text-blue-300">CILO4: Solution Evaluation</p>
              <p className="text-slate-300 text-sm mt-1">
                Evaluate RSA-based authentication protocols, identify vulnerabilities such as
                man-in-the-middle attacks, and assess protocol security.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
            <div>
              <p className="text-blue-300">CILO5: Enhanced Solutions Development</p>
              <p className="text-slate-300 text-sm mt-1">
                Develop recommendations to enhance RSA security in educational contexts through
                proper key management and implementation best practices.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* STEM Approach */}
      <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-purple-400" />
          <h3 className="text-white">STEM Methodology</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-slate-800/50 rounded-lg p-4">
            <h4 className="text-purple-300 mb-2">Science</h4>
            <p className="text-slate-300 text-sm">
              Explore the mathematical theory behind RSA, including number theory, modular
              arithmetic, and cryptographic principles.
            </p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4">
            <h4 className="text-blue-300 mb-2">Technology</h4>
            <p className="text-slate-300 text-sm">
              Investigate RSA implementation in real-world systems, examining practical
              applications and technological constraints.
            </p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4">
            <h4 className="text-green-300 mb-2">Engineering</h4>
            <p className="text-slate-300 text-sm">
              Design secure communication protocols using RSA, analyzing system requirements and
              potential vulnerabilities.
            </p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4">
            <h4 className="text-yellow-300 mb-2">Mathematics</h4>
            <p className="text-slate-300 text-sm">
              Apply algorithms like Extended Euclid and Repeated Squaring to perform RSA
              encryption and decryption operations.
            </p>
          </div>
        </div>
      </div>

      {/* Module Structure */}
      <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-6 h-6 text-cyan-400" />
          <h3 className="text-white">What You Will Learn</h3>
        </div>
        <div className="space-y-3 text-slate-300">
          <div className="flex items-start gap-3">
            <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
              1
            </div>
            <p>Why RSA requires co-prime relationships and why even numbers cannot be used as public exponents</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
              2
            </div>
            <p>How to compute modular multiplicative inverses using the Extended Euclid Algorithm</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
              3
            </div>
            <p>Complete RSA encryption and decryption process with detailed computational steps</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
              4
            </div>
            <p>Security vulnerabilities in RSA-based authentication protocols and their implications</p>
          </div>
        </div>
      </div>
    </div>
  );
}
