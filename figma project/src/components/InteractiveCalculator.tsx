import { Calculator, Play, RotateCcw } from 'lucide-react';
import { useState } from 'react';

export default function InteractiveCalculator() {
  const [p, setP] = useState('61');
  const [q, setQ] = useState('53');
  const [e, setE] = useState('17');
  const [message, setMessage] = useState('42');
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const isPrime = (num: number): boolean => {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    for (let i = 5; i * i <= num; i += 6) {
      if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
  };

  const gcd = (a: number, b: number): number => {
    while (b !== 0) {
      const temp = b;
      b = a % b;
      a = temp;
    }
    return a;
  };

  const extendedGCD = (a: number, b: number): { x: number; y: number } => {
    let oldR = a, r = b;
    let oldS = 1, s = 0;
    let oldT = 0, t = 1;

    while (r !== 0) {
      const quotient = Math.floor(oldR / r);
      const tempR = oldR - quotient * r;
      const tempS = oldS - quotient * s;
      const tempT = oldT - quotient * t;

      oldR = r; r = tempR;
      oldS = s; s = tempS;
      oldT = t; t = tempT;
    }

    return { x: oldS, y: oldT };
  };

  const modPow = (base: number, exp: number, mod: number): number => {
    let result = 1;
    base = base % mod;
    while (exp > 0) {
      if (exp % 2 === 1) {
        result = (result * base) % mod;
      }
      exp = Math.floor(exp / 2);
      base = (base * base) % mod;
    }
    return result;
  };

  const calculate = () => {
    setError('');
    setResult(null);

    const pNum = parseInt(p);
    const qNum = parseInt(q);
    const eNum = parseInt(e);
    const mNum = parseInt(message);

    // Validation
    if (isNaN(pNum) || isNaN(qNum) || isNaN(eNum) || isNaN(mNum)) {
      setError('Please enter valid numbers for all fields');
      return;
    }

    if (!isPrime(pNum)) {
      setError(`p = ${pNum} is not a prime number`);
      return;
    }

    if (!isPrime(qNum)) {
      setError(`q = ${qNum} is not a prime number`);
      return;
    }

    if (pNum === qNum) {
      setError('p and q must be different primes');
      return;
    }

    const n = pNum * qNum;
    const z = (pNum - 1) * (qNum - 1);

    if (mNum >= n) {
      setError(`Message ${mNum} must be less than n = ${n}`);
      return;
    }

    if (eNum <= 1 || eNum >= z) {
      setError(`e must be between 1 and z = ${z}`);
      return;
    }

    const gcdValue = gcd(eNum, z);
    if (gcdValue !== 1) {
      setError(`e and z are not co-prime (gcd = ${gcdValue})`);
      return;
    }

    // Calculate d
    const { x } = extendedGCD(eNum, z);
    let d = x;
    if (d < 0) d = d + z;

    // Encrypt
    const ciphertext = modPow(mNum, eNum, n);

    // Decrypt
    const decrypted = modPow(ciphertext, d, n);

    setResult({
      p: pNum,
      q: qNum,
      n,
      z,
      e: eNum,
      d,
      message: mNum,
      ciphertext,
      decrypted,
      publicKey: `(${n}, ${eNum})`,
      privateKey: `(${n}, ${d})`,
    });
  };

  const reset = () => {
    setP('61');
    setQ('53');
    setE('17');
    setMessage('42');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-white mb-4">Interactive RSA Calculator</h2>
        <p className="text-slate-300">
          Experiment with different values to see RSA encryption and decryption in action. Enter
          your own prime numbers and messages to understand how the algorithm works.
        </p>
      </div>

      {/* Input Section */}
      <div className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-blue-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Calculator className="w-6 h-6 text-blue-400" />
          <h3 className="text-white">Input Parameters</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-slate-300 mb-2">
                Prime p: <span className="text-slate-500 text-sm">(must be prime)</span>
              </label>
              <input
                type="number"
                value={p}
                onChange={(e) => setP(e.target.value)}
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none"
                placeholder="Enter a prime number"
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-2">
                Prime q: <span className="text-slate-500 text-sm">(must be prime, different from p)</span>
              </label>
              <input
                type="number"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none"
                placeholder="Enter a prime number"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-slate-300 mb-2">
                Public exponent e: <span className="text-slate-500 text-sm">(co-prime with z)</span>
              </label>
              <input
                type="number"
                value={e}
                onChange={(e) => setE(e.target.value)}
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none"
                placeholder="Enter public exponent"
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-2">
                Message M: <span className="text-slate-500 text-sm">(must be {'<'} n)</span>
              </label>
              <input
                type="number"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none"
                placeholder="Enter message to encrypt"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4 mt-6">
          <button
            onClick={calculate}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5" />
            Calculate RSA
          </button>
          <button
            onClick={reset}
            className="bg-slate-600 hover:bg-slate-700 text-white px-6 py-3 rounded-lg transition-colors flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </button>
        </div>

        {error && (
          <div className="mt-4 bg-red-900/40 border border-red-500/40 rounded-lg p-4">
            <p className="text-red-300">{error}</p>
          </div>
        )}
      </div>

      {/* Results Section */}
      {result && (
        <div className="space-y-6">
          {/* Key Generation Results */}
          <div className="bg-gradient-to-br from-purple-900/40 to-indigo-900/40 border border-purple-500/30 rounded-xl p-6">
            <h3 className="text-white mb-4">Key Generation Results</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-800/70 rounded-lg p-5 space-y-3">
                <h4 className="text-purple-300 mb-3">Computed Values</h4>
                <div className="space-y-2 font-mono text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-400">n = p × q:</span>
                    <span className="text-blue-400">{result.n}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">z = (p-1) × (q-1):</span>
                    <span className="text-purple-400">{result.z}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">gcd(e, z):</span>
                    <span className="text-green-400">1 ✓</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Private exponent d:</span>
                    <span className="text-red-400">{result.d}</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/70 rounded-lg p-5 space-y-3">
                <h4 className="text-cyan-300 mb-3">Generated Keys</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-green-300 text-sm mb-1">Public Key (for encryption):</p>
                    <div className="bg-slate-900/70 rounded p-3 font-mono text-green-400">
                      {result.publicKey}
                    </div>
                  </div>
                  <div>
                    <p className="text-red-300 text-sm mb-1">Private Key (for decryption):</p>
                    <div className="bg-slate-900/70 rounded p-3 font-mono text-red-400">
                      {result.privateKey}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
              <p className="text-blue-300 text-sm">
                Verification: (e × d) mod z = ({result.e} × {result.d}) mod {result.z} ={' '}
                {(result.e * result.d) % result.z} ✓
              </p>
            </div>
          </div>

          {/* Encryption Results */}
          <div className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 border border-green-500/30 rounded-xl p-6">
            <h3 className="text-white mb-4">Encryption Process</h3>
            <div className="space-y-4">
              <div className="bg-slate-800/70 rounded-lg p-5">
                <h4 className="text-green-300 mb-3">Formula</h4>
                <div className="bg-slate-900/70 rounded p-4 font-mono text-center">
                  <p className="text-green-400">
                    C = M^e mod n = {result.message}^{result.e} mod {result.n}
                  </p>
                </div>
              </div>

              <div className="bg-slate-800/70 rounded-lg p-5">
                <h4 className="text-cyan-300 mb-3">Result</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm mb-2">Plaintext Message:</p>
                    <div className="bg-slate-900/70 rounded p-4 text-center">
                      <p className="text-yellow-400 font-mono text-2xl">{result.message}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-2">Encrypted Ciphertext:</p>
                    <div className="bg-slate-900/70 rounded p-4 text-center">
                      <p className="text-green-400 font-mono text-2xl">{result.ciphertext}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Decryption Results */}
          <div className="bg-gradient-to-br from-red-900/40 to-orange-900/40 border border-red-500/30 rounded-xl p-6">
            <h3 className="text-white mb-4">Decryption Process</h3>
            <div className="space-y-4">
              <div className="bg-slate-800/70 rounded-lg p-5">
                <h4 className="text-red-300 mb-3">Formula</h4>
                <div className="bg-slate-900/70 rounded p-4 font-mono text-center">
                  <p className="text-red-400">
                    M = C^d mod n = {result.ciphertext}^{result.d} mod {result.n}
                  </p>
                </div>
              </div>

              <div className="bg-slate-800/70 rounded-lg p-5">
                <h4 className="text-cyan-300 mb-3">Result</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm mb-2">Received Ciphertext:</p>
                    <div className="bg-slate-900/70 rounded p-4 text-center">
                      <p className="text-orange-400 font-mono text-2xl">{result.ciphertext}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm mb-2">Decrypted Message:</p>
                    <div className="bg-slate-900/70 rounded p-4 text-center">
                      <p className="text-green-400 font-mono text-2xl">{result.decrypted}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`${
                result.decrypted === result.message
                  ? 'bg-green-900/40 border-green-500/40'
                  : 'bg-red-900/40 border-red-500/40'
              } border rounded-lg p-4`}>
                {result.decrypted === result.message ? (
                  <p className="text-green-300">
                    ✓ Success! Decrypted message ({result.decrypted}) matches original message (
                    {result.message})
                  </p>
                ) : (
                  <p className="text-red-300">
                    ✗ Error: Decrypted message ({result.decrypted}) does not match original (
                    {result.message})
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Helpful Tips */}
      <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6">
        <h3 className="text-white mb-4">Helpful Tips</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-slate-800/50 rounded-lg p-4">
            <h4 className="text-blue-300 mb-2">Common Prime Numbers</h4>
            <p className="text-slate-300 text-sm mb-2">Try these primes:</p>
            <p className="font-mono text-xs text-slate-400">
              3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97
            </p>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4">
            <h4 className="text-purple-300 mb-2">Common e Values</h4>
            <p className="text-slate-300 text-sm mb-2">Typically used:</p>
            <p className="font-mono text-xs text-slate-400">
              e = 3 (smallest Fermat prime)
              <br />
              e = 17 (4th Fermat prime)
              <br />
              e = 65537 (5th Fermat prime, most common)
            </p>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4">
            <h4 className="text-green-300 mb-2">Example 1: Small Numbers</h4>
            <p className="font-mono text-xs text-slate-400">
              p = 7, q = 11, e = 3, M = 5
              <br />
              Result: n = 77, d = 27, C = 47
            </p>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4">
            <h4 className="text-cyan-300 mb-2">Example 2: Larger Numbers</h4>
            <p className="font-mono text-xs text-slate-400">
              p = 61, q = 53, e = 17, M = 42
              <br />
              Result: n = 3233, d = 2753, C = 2557
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
