import { Calculator, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Question2() {
  const [eValue, setEValue] = useState('7');
  const [zValue, setZValue] = useState('300');

  const extendedGCD = (a: number, b: number): { gcd: number; x: number; y: number; steps: string[] } => {
    const steps: string[] = [];
    const originalA = a;
    const originalB = b;

    steps.push(`Finding modular multiplicative inverse of ${a} modulo ${b}`);
    steps.push(`Using Extended Euclid Algorithm: ax + by = gcd(a, b)`);
    steps.push('');

    let oldR = a, r = b;
    let oldS = 1, s = 0;
    let oldT = 0, t = 1;
    let iteration = 0;

    steps.push('Initial values:');
    steps.push(`r₀ = ${oldR}, r₁ = ${r}`);
    steps.push(`s₀ = ${oldS}, s₁ = ${s}`);
    steps.push(`t₀ = ${oldT}, t₁ = ${t}`);
    steps.push('');

    while (r !== 0) {
      const quotient = Math.floor(oldR / r);
      iteration++;

      steps.push(`--- Iteration ${iteration} ---`);
      steps.push(`q = ⌊${oldR} / ${r}⌋ = ${quotient}`);

      const tempR = oldR - quotient * r;
      const tempS = oldS - quotient * s;
      const tempT = oldT - quotient * t;

      steps.push(`r = ${oldR} - ${quotient} × ${r} = ${tempR}`);
      steps.push(`s = ${oldS} - ${quotient} × ${s} = ${tempS}`);
      steps.push(`t = ${oldT} - ${quotient} × ${t} = ${tempT}`);

      oldR = r; r = tempR;
      oldS = s; s = tempS;
      oldT = t; t = tempT;

      steps.push('');
    }

    steps.push('Algorithm terminates when r = 0');
    steps.push(`gcd(${originalA}, ${originalB}) = ${oldR}`);
    steps.push('');
    steps.push('Verification:');
    steps.push(`${originalA} × (${oldS}) + ${originalB} × (${oldT}) = ${originalA * oldS + originalB * oldT}`);
    steps.push('');

    if (oldR === 1) {
      let d = oldS;
      if (d < 0) {
        d = d + originalB;
      }
      steps.push(`Since gcd = 1, the numbers are co-prime.`);
      steps.push(`The modular multiplicative inverse of ${originalA} mod ${originalB} is:`);
      steps.push(`d = ${oldS} ${oldS < 0 ? `+ ${originalB} = ${d}` : ''}`);
      steps.push('');
      steps.push('Verification:');
      steps.push(`(${originalA} × ${d}) mod ${originalB} = ${(originalA * d) % originalB} ✓`);
    }

    return { gcd: oldR, x: oldS, y: oldT, steps };
  };

  const e = parseInt(eValue) || 7;
  const z = parseInt(zValue) || 300;
  const result = extendedGCD(e, z);
  const d = result.x < 0 ? result.x + z : result.x;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-white mb-4">Question 2: Extended Euclid Algorithm</h2>
        <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4 mb-6">
          <h3 className="text-blue-300 mb-2">Problem Statement</h3>
          <p className="text-slate-300">
            How do we compute the private exponent d (the modular multiplicative inverse of e) using the Extended Euclid Algorithm?
          </p>
        </div>
      </div>

      {/* Answer Section */}
      <div className="bg-gradient-to-br from-cyan-900/40 to-blue-900/40 border border-cyan-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Calculator className="w-6 h-6 text-cyan-400" />
          <h3 className="text-white">Answer & Explanation</h3>
        </div>

        <div className="space-y-6">
          {/* Algorithm Overview */}
          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-cyan-300 mb-3">Extended Euclid Algorithm Overview</h4>
            <p className="text-slate-300 mb-4">
              The Extended Euclid Algorithm finds integers x and y such that:
            </p>
            <div className="bg-slate-900/70 rounded p-4 font-mono text-center text-lg">
              <span className="text-yellow-400">a × x + b × y = gcd(a, b)</span>
            </div>
            <p className="text-slate-400 text-sm mt-3">
              When gcd(a, b) = 1 (co-prime), x becomes the modular multiplicative inverse of a modulo b.
            </p>
          </div>

          {/* Applying to RSA */}
          <div className="bg-slate-800/70 rounded-lg p-5 border-l-4 border-cyan-500">
            <h4 className="text-cyan-300 mb-3">Applying to RSA</h4>
            <div className="space-y-4 text-slate-300">
              <p>To compute d in RSA, we need to find d such that:</p>
              <div className="bg-slate-900/70 rounded p-4 font-mono text-center">
                <span className="text-green-400">(e × d) mod z = 1</span>
              </div>
              <p>This is equivalent to finding d where:</p>
              <div className="bg-slate-900/70 rounded p-4 font-mono text-center">
                <span className="text-blue-400">e × d + z × y = 1</span>
              </div>
              <p>for some integer y.</p>

              <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4 mt-4">
                <p className="text-blue-300 mb-2">
                  <strong>Setting parameters for Extended Euclid Algorithm:</strong>
                </p>
                <div className="space-y-2 font-mono text-sm">
                  <p className="text-green-400">Set a = e (the public exponent)</p>
                  <p className="text-green-400">Set b = z (which equals (p-1)(q-1))</p>
                  <p className="text-yellow-400 mt-3">
                    Then the output x becomes d (the private exponent)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Step-by-Step Algorithm */}
          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-purple-300 mb-3">Algorithm Steps</h4>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
                  1
                </div>
                <div className="text-slate-300">
                  <p>
                    <strong className="text-purple-300">Initialize:</strong> Set up the iterative
                    process with initial values
                  </p>
                  <div className="bg-slate-900/70 rounded p-3 mt-2 font-mono text-sm text-green-400">
                    r₀ = a, r₁ = b
                    <br />
                    s₀ = 1, s₁ = 0
                    <br />
                    t₀ = 0, t₁ = 1
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
                  2
                </div>
                <div className="text-slate-300">
                  <p>
                    <strong className="text-purple-300">Iterate:</strong> While r ≠ 0, compute:
                  </p>
                  <div className="bg-slate-900/70 rounded p-3 mt-2 font-mono text-sm text-green-400">
                    q = ⌊r_old / r⌋
                    <br />
                    r_new = r_old - q × r
                    <br />
                    s_new = s_old - q × s
                    <br />
                    t_new = t_old - q × t
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-purple-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
                  3
                </div>
                <div className="text-slate-300">
                  <p>
                    <strong className="text-purple-300">Result:</strong> When r = 0, the final values
                    are:
                  </p>
                  <div className="bg-slate-900/70 rounded p-3 mt-2 font-mono text-sm text-yellow-400">
                    gcd(a, b) = r_old
                    <br />x = s_old (this is d!)
                    <br />y = t_old
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">
                  4
                </div>
                <div className="text-slate-300">
                  <p>
                    <strong className="text-green-300">Adjust if needed:</strong> If x is negative,
                    add b to make it positive:
                  </p>
                  <div className="bg-slate-900/70 rounded p-3 mt-2 font-mono text-sm text-green-400">
                    if x &lt; 0: d = x + b
                    <br />
                    else: d = x
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Example Calculation */}
      <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6">
        <h3 className="text-white mb-4">Example: Computing d for e = 7, z = 300</h3>

        <div className="bg-slate-800/70 rounded-lg p-5 mb-4">
          <h4 className="text-yellow-300 mb-3">Setup</h4>
          <div className="space-y-2 font-mono text-sm text-slate-300">
            <p>
              Given: e = 7, z = 300
            </p>
            <p>
              Find: d such that (7 × d) mod 300 = 1
            </p>
            <p className="text-blue-400 mt-2">
              Apply Extended Euclid with a = 7, b = 300
            </p>
          </div>
        </div>

        <div className="bg-slate-900/70 rounded-lg p-5 font-mono text-sm overflow-x-auto">
          <div className="space-y-1 text-green-400">
            <p className="text-cyan-400">--- Iteration 1 ---</p>
            <p>q = ⌊300 / 7⌋ = 42</p>
            <p>r = 300 - 42 × 7 = 6</p>
            <p>s = 0 - 42 × 1 = -42</p>
            <p>t = 1 - 42 × 0 = 1</p>
            <p></p>
            <p className="text-cyan-400">--- Iteration 2 ---</p>
            <p>q = ⌊7 / 6⌋ = 1</p>
            <p>r = 7 - 1 × 6 = 1</p>
            <p>s = 1 - 1 × (-42) = 43</p>
            <p>t = 0 - 1 × 1 = -1</p>
            <p></p>
            <p className="text-cyan-400">--- Iteration 3 ---</p>
            <p>q = ⌊6 / 1⌋ = 6</p>
            <p>r = 6 - 6 × 1 = 0</p>
            <p className="text-yellow-400 mt-2">Algorithm stops (r = 0)</p>
            <p></p>
            <p className="text-green-400">Result: gcd = 1, x = 43, y = -1</p>
            <p></p>
            <p className="text-blue-400">Therefore: d = 43</p>
            <p></p>
            <p className="text-yellow-400">Verification: (7 × 43) mod 300 = 301 mod 300 = 1 ✓</p>
          </div>
        </div>
      </div>

      {/* Interactive Calculator */}
      <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/30 rounded-xl p-6">
        <h3 className="text-white mb-4">Interactive Extended Euclid Calculator</h3>
        <p className="text-slate-300 mb-6 text-sm">
          Enter values of e and z to compute d using the Extended Euclid Algorithm:
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-slate-400 text-sm mb-2">Public exponent e:</label>
            <input
              type="number"
              value={eValue}
              onChange={(e) => setEValue(e.target.value)}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-slate-400 text-sm mb-2">z = (p-1)(q-1):</label>
            <input
              type="number"
              value={zValue}
              onChange={(e) => setZValue(e.target.value)}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white"
            />
          </div>
        </div>

        {result.gcd === 1 ? (
          <>
            <div className="bg-green-900/40 border border-green-500/30 rounded-lg p-5 mb-4">
              <div className="flex items-center gap-3 mb-2">
                <ArrowRight className="w-5 h-5 text-green-400" />
                <h4 className="text-green-300">Result</h4>
              </div>
              <div className="space-y-2 font-mono">
                <p className="text-slate-300">
                  gcd({e}, {z}) = {result.gcd}
                </p>
                <p className="text-blue-400">
                  Private exponent d = {d}
                </p>
                <p className="text-green-400 mt-3">
                  Verification: ({e} × {d}) mod {z} = {(e * d) % z} ✓
                </p>
              </div>
            </div>

            <div className="bg-slate-800/70 rounded-lg p-5">
              <h4 className="text-cyan-300 mb-3">Detailed Steps:</h4>
              <div className="bg-slate-900/70 rounded p-4 font-mono text-xs overflow-x-auto max-h-96 overflow-y-auto">
                {result.steps.map((step, idx) => (
                  <div key={idx} className="text-green-400 whitespace-pre">
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="bg-red-900/40 border border-red-500/30 rounded-lg p-5">
            <p className="text-red-300">
              Error: e and z are not co-prime (gcd = {result.gcd}). Cannot compute modular
              multiplicative inverse.
            </p>
          </div>
        )}
      </div>

      {/* Educational Applications */}
      <div className="bg-amber-900/30 border border-amber-500/30 rounded-xl p-6">
        <h3 className="text-white mb-4">Applications in Cybersecurity Education</h3>
        <div className="space-y-3 text-slate-300 text-sm">
          <p>
            <strong className="text-amber-300">Key generation:</strong> This algorithm is essential
            for generating RSA key pairs in cryptographic systems.
          </p>
          <p>
            <strong className="text-amber-300">Time complexity:</strong> O(log min(a, b)), making
            it efficient even for large numbers.
          </p>
          <p>
            <strong className="text-amber-300">Educational value:</strong> Demonstrates the deep
            connection between number theory and practical cybersecurity.
          </p>
          <p>
            <strong className="text-amber-300">Implementation:</strong> Standard libraries (OpenSSL,
            Python's cryptography) use optimized versions of this algorithm.
          </p>
        </div>
      </div>
    </div>
  );
}