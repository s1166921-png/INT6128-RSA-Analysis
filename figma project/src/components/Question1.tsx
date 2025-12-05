import { AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

export default function Question1() {
  const [testValue, setTestValue] = useState('2');
  const [p, setP] = useState('31');
  const [q, setQ] = useState('11');

  const calculateGCD = (a: number, b: number): number => {
    while (b !== 0) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  };

  const pNum = parseInt(p) || 31;
  const qNum = parseInt(q) || 11;
  const z = (pNum - 1) * (qNum - 1);
  const eNum = parseInt(testValue) || 2;
  const gcd = calculateGCD(eNum, z);
  const isCoprime = gcd === 1;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-white mb-4">Question 1: Co-prime Requirements</h2>
        <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4 mb-6">
          <h3 className="text-blue-300 mb-2">Problem Statement</h3>
          <p className="text-slate-300">
            Why can&apos;t e be 2 or other even numbers in RSA encryption?
          </p>
        </div>
      </div>

      {/* Answer Section */}
      <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 border border-purple-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <AlertCircle className="w-6 h-6 text-purple-400" />
          <h3 className="text-white">Answer & Explanation</h3>
        </div>

        <div className="space-y-6">
          {/* Key Concept */}
          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-purple-300 mb-3">Key Concept: Co-prime Requirement</h4>
            <p className="text-slate-300 mb-4">
              In RSA, the public exponent e must be <strong className="text-blue-400">co-prime</strong> with z = (p-1)(q-1), meaning:
            </p>
            <div className="bg-slate-900/70 rounded p-4 font-mono text-center text-lg">
              <span className="text-yellow-400">gcd(e, z) = 1</span>
            </div>
            <p className="text-slate-400 text-sm mt-3">
              gcd = greatest common divisor. Co-prime means they share no common factors except 1.
            </p>
          </div>

          {/* Why Even Numbers Fail */}
          <div className="bg-slate-800/70 rounded-lg p-5 border-l-4 border-red-500">
            <h4 className="text-red-300 mb-3">Why Even Numbers Cannot Be Used</h4>
            <div className="space-y-4 text-slate-300">
              <div className="flex gap-3">
                <div className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
                  1
                </div>
                <div>
                  <p className="mb-2">
                    In RSA, we typically choose p and q as <strong className="text-blue-300">odd prime numbers</strong> (except 2, which is rarely used).
                  </p>
                  <div className="bg-slate-900/70 rounded p-3 font-mono text-sm text-green-400">
                    Example: p = 31 (odd), q = 11 (odd)
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
                  2
                </div>
                <div>
                  <p className="mb-2">
                    Since p and q are odd, both (p-1) and (q-1) are <strong className="text-orange-300">even numbers</strong>.
                  </p>
                  <div className="bg-slate-900/70 rounded p-3 font-mono text-sm text-green-400">
                    p - 1 = 31 - 1 = 30 (even)
                    <br />
                    q - 1 = 11 - 1 = 10 (even)
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
                  3
                </div>
                <div>
                  <p className="mb-2">
                    Therefore, z = (p-1) × (q-1) is the product of two even numbers, making z <strong className="text-orange-300">always even</strong>.
                  </p>
                  <div className="bg-slate-900/70 rounded p-3 font-mono text-sm text-green-400">
                    z = 30 × 10 = 300 (even, divisible by 2)
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
                  4
                </div>
                <div>
                  <p className="mb-2">
                    If e is even (like 2, 4, 6...), both e and z would be divisible by 2:
                  </p>
                  <div className="bg-slate-900/70 rounded p-3 font-mono text-sm text-red-400">
                    gcd(2, 300) = 2 ≠ 1 ❌
                    <br />
                    gcd(4, 300) = 4 ≠ 1 ❌
                  </div>
                  <p className="text-red-300 mt-2">This violates the co-prime requirement!</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
                  ✓
                </div>
                <div>
                  <p className="mb-2">
                    <strong className="text-green-300">Solution:</strong> e must be an <strong className="text-blue-300">odd number</strong> to ensure gcd(e, z) = 1.
                  </p>
                  <div className="bg-slate-900/70 rounded p-3 font-mono text-sm text-green-400">
                    gcd(3, 300) = 1 ✓
                    <br />
                    gcd(7, 300) = 1 ✓
                    <br />
                    gcd(65537, 300) = 1 ✓
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mathematical Proof */}
          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-cyan-300 mb-3">Mathematical Proof</h4>
            <div className="space-y-3 text-slate-300 text-sm">
              <p>
                <strong className="text-cyan-400">Theorem:</strong> If z is even and e is even, then gcd(e, z) ≥ 2.
              </p>
              <p>
                <strong className="text-cyan-400">Proof:</strong>
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Let z = 2k for some integer k (since z is even)</li>
                <li>Let e = 2m for some integer m (since e is even)</li>
                <li>Then gcd(2m, 2k) = 2 × gcd(m, k) ≥ 2</li>
                <li>Since gcd(e, z) ≥ 2 ≠ 1, they are not co-prime</li>
              </ul>
              <p className="text-red-300 mt-3">
                <strong>Conclusion:</strong> e cannot be even when z is even.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Demonstration */}
      <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6">
        <h3 className="text-white mb-4">Interactive Co-prime Checker</h3>
        <p className="text-slate-300 mb-6 text-sm">
          Test different values of e to see why even numbers fail the co-prime requirement:
        </p>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-slate-400 text-sm mb-2">Prime p:</label>
            <input
              type="number"
              value={p}
              onChange={(e) => setP(e.target.value)}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-2">Prime q:</label>
            <input
              type="number"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-2">Test value e:</label>
            <input
              type="number"
              value={testValue}
              onChange={(e) => setTestValue(e.target.value)}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white"
            />
          </div>
        </div>

        <div className="bg-slate-800/70 rounded-lg p-5 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-slate-400">z = (p-1) × (q-1):</span>
            <span className="text-blue-400 font-mono">{z}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Is z even?</span>
            <span className={z % 2 === 0 ? 'text-orange-400' : 'text-green-400'}>
              {z % 2 === 0 ? 'Yes' : 'No'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Is e even?</span>
            <span className={eNum % 2 === 0 ? 'text-orange-400' : 'text-green-400'}>
              {eNum % 2 === 0 ? 'Yes' : 'No'}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400">gcd(e, z):</span>
            <span className="text-yellow-400 font-mono">{gcd}</span>
          </div>
          <div className="flex justify-between items-center border-t border-slate-700 pt-3">
            <span className="text-slate-400">Co-prime (gcd = 1)?</span>
            <div className="flex items-center gap-2">
              {isCoprime ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-400">Valid ✓</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-red-400" />
                  <span className="text-red-400">Invalid ✗</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
          <p className="text-blue-300 text-sm">
            <strong>Try these values:</strong> e = 2 (fails), e = 4 (fails), e = 3 (works), e = 7
            (works), e = 65537 (works)
          </p>
        </div>
      </div>

      {/* Practical Implications */}
      <div className="bg-green-900/30 border border-green-500/30 rounded-xl p-6">
        <h3 className="text-white mb-4">Practical Implications in Cybersecurity</h3>
        <div className="space-y-3 text-slate-300">
          <div className="flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
            <p>
              <strong className="text-green-300">Common choices for e:</strong> 3, 17, or 65537
              (the most popular, being the 5th Fermat prime: 2^16 + 1)
            </p>
          </div>
          <div className="flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
            <p>
              <strong className="text-green-300">Why small odd primes:</strong> Faster encryption
              operations while maintaining security
            </p>
          </div>
          <div className="flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
            <p>
              <strong className="text-green-300">Implementation standard:</strong> Modern systems
              typically use e = 65537 as specified in RSA standards
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
