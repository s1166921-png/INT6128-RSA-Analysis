import { Lock, Unlock, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Question3() {
  const [showEncryption, setShowEncryption] = useState(true);

  // Repeated Squaring Algorithm for modular exponentiation
  const repeatedSquaring = (base: number, exp: number, mod: number): { result: number; steps: string[] } => {
    const steps: string[] = [];
    steps.push(`Computing ${base}^${exp} mod ${mod} using Repeated Squaring Algorithm`);
    steps.push('');
    
    // Convert exponent to binary
    const binary = exp.toString(2);
    steps.push(`Step 1: Convert exponent to binary`);
    steps.push(`${exp} in decimal = ${binary} in binary`);
    steps.push('');
    
    steps.push(`Step 2: Process each binary digit from left to right`);
    steps.push('');
    
    let result = 1;
    let power = base % mod;
    
    const binaryDigits = binary.split('').reverse();
    
    for (let i = 0; i < binaryDigits.length; i++) {
      const bit = binaryDigits[i];
      steps.push(`--- Bit position ${i} (digit: ${bit}) ---`);
      
      if (bit === '1') {
        const oldResult = result;
        result = (result * power) % mod;
        steps.push(`Bit is 1: result = (${oldResult} × ${power}) mod ${mod} = ${result}`);
      } else {
        steps.push(`Bit is 0: result remains ${result}`);
      }
      
      if (i < binaryDigits.length - 1) {
        const oldPower = power;
        power = (power * power) % mod;
        steps.push(`Square power: power = (${oldPower} × ${oldPower}) mod ${mod} = ${power}`);
      }
      steps.push('');
    }
    
    steps.push(`Final result: ${base}^${exp} mod ${mod} = ${result}`);
    
    return { result, steps };
  };

  // Given values from the problem
  const p = 31;
  const q = 11;
  const e = 7;
  const d = 43;
  const M = 4;
  const n = p * q; // 341
  
  // Encryption: C = M^e mod n = 4^7 mod 341
  const encryptionResult = repeatedSquaring(M, e, n);
  const C = encryptionResult.result;
  
  // Decryption: M' = C^d mod n = C^43 mod 341
  const decryptionResult = repeatedSquaring(C, d, n);
  const MDecrypted = decryptionResult.result;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-white mb-4">Question 3: Encryption & Decryption</h2>
        <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4 mb-6">
          <h3 className="text-blue-300 mb-2">Problem Statement</h3>
          <p className="text-slate-300">
            Perform encryption and decryption using RSA with the following parameters:
          </p>
          <div className="mt-3 font-mono text-sm space-y-1">
            <p className="text-green-400">p = 31, q = 11, e = 7, d = 43, M = 4</p>
          </div>
          <p className="text-slate-400 text-sm mt-3">
            Calculate ciphertext C and plaintext M using the Repeated Squaring Algorithm for
            modular exponentiation.
          </p>
        </div>
      </div>

      {/* Setup and Key Information */}
      <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 border border-purple-500/30 rounded-xl p-6">
        <h3 className="text-white mb-4">RSA Parameters Setup</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-purple-300 mb-3">Given Values</h4>
            <div className="space-y-2 font-mono text-sm">
              <p className="text-slate-300">
                Prime p = <span className="text-blue-400">31</span>
              </p>
              <p className="text-slate-300">
                Prime q = <span className="text-blue-400">11</span>
              </p>
              <p className="text-slate-300">
                Public exponent e = <span className="text-green-400">7</span>
              </p>
              <p className="text-slate-300">
                Private exponent d = <span className="text-red-400">43</span>
              </p>
              <p className="text-slate-300">
                Plaintext message M = <span className="text-yellow-400">4</span>
              </p>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-cyan-300 mb-3">Computed Values</h4>
            <div className="space-y-2 font-mono text-sm">
              <p className="text-slate-300">
                n = p × q = 31 × 11 = <span className="text-blue-400">341</span>
              </p>
              <p className="text-slate-300">
                z = (p-1) × (q-1) = 30 × 10 = <span className="text-purple-400">300</span>
              </p>
              <p className="text-slate-300 mt-3">
                Public Key = <span className="text-green-400">(n, e) = (341, 7)</span>
              </p>
              <p className="text-slate-300">
                Private Key = <span className="text-red-400">(n, d) = (341, 43)</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
          <p className="text-blue-300 text-sm">
            <strong>Verification:</strong> (e × d) mod z = (7 × 43) mod 300 = 301 mod 300 = 1 ✓
          </p>
        </div>
      </div>

      {/* Toggle Between Encryption and Decryption */}
      <div className="flex gap-4">
        <button
          onClick={() => setShowEncryption(true)}
          className={`flex-1 py-3 rounded-lg transition-all ${
            showEncryption
              ? 'bg-green-600 text-white shadow-lg shadow-green-500/50'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <Lock className="w-5 h-5" />
            <span>Encryption Process</span>
          </div>
        </button>
        <button
          onClick={() => setShowEncryption(false)}
          className={`flex-1 py-3 rounded-lg transition-all ${
            !showEncryption
              ? 'bg-red-600 text-white shadow-lg shadow-red-500/50'
              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <Unlock className="w-5 h-5" />
            <span>Decryption Process</span>
          </div>
        </button>
      </div>

      {/* Encryption Process */}
      {showEncryption && (
        <div className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 border border-green-500/30 rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <Lock className="w-6 h-6 text-green-400" />
            <h3 className="text-white">Encryption: Computing Ciphertext C</h3>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-green-300 mb-3">Formula</h4>
            <div className="bg-slate-900/70 rounded p-4 font-mono text-center text-xl">
              <span className="text-green-400">C = M^e mod n = 4^7 mod 341</span>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-cyan-300 mb-3">Repeated Squaring Algorithm</h4>
            <p className="text-slate-300 mb-4 text-sm">
              To efficiently compute large exponentiations, we use the repeated squaring method
              based on the binary representation of the exponent.
            </p>

            <div className="bg-slate-900/70 rounded-lg p-5 font-mono text-sm overflow-x-auto max-h-96 overflow-y-auto">
              {encryptionResult.steps.map((step, idx) => (
                <div key={idx} className="text-green-400 whitespace-pre-wrap mb-1">
                  {step}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-green-900/40 border border-green-500/40 rounded-lg p-5">
            <div className="flex items-center gap-3 mb-3">
              <ArrowRight className="w-5 h-5 text-green-400" />
              <h4 className="text-green-300">Encryption Result</h4>
            </div>
            <div className="space-y-2">
              <p className="text-slate-300">
                Plaintext: M = <span className="text-yellow-400 font-mono text-lg">4</span>
              </p>
              <p className="text-slate-300">
                Ciphertext: C = <span className="text-green-400 font-mono text-lg">{C}</span>
              </p>
              <div className="mt-4 pt-4 border-t border-green-500/30">
                <p className="text-green-400 text-sm">
                  ✓ The plaintext message &quot;4&quot; has been encrypted to &quot;{C}&quot; using the public key
                  (341, 7)
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
            <p className="text-blue-300 text-sm">
              <strong>Note:</strong> The ciphertext {C} can now be safely transmitted over an
              insecure channel. Only someone with the private key (341, 43) can decrypt it.
            </p>
          </div>
        </div>
      )}

      {/* Decryption Process */}
      {!showEncryption && (
        <div className="bg-gradient-to-br from-red-900/40 to-orange-900/40 border border-red-500/30 rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-3">
            <Unlock className="w-6 h-6 text-red-400" />
            <h3 className="text-white">Decryption: Recovering Plaintext M</h3>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-red-300 mb-3">Formula</h4>
            <div className="bg-slate-900/70 rounded p-4 font-mono text-center text-xl">
              <span className="text-red-400">M = C^d mod n = {C}^43 mod 341</span>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-cyan-300 mb-3">Repeated Squaring Algorithm</h4>
            <p className="text-slate-300 mb-4 text-sm">
              We apply the same repeated squaring method to compute the large exponentiation
              efficiently. Note that d = 43 is much larger than e = 7, requiring more steps.
            </p>

            <div className="bg-slate-900/70 rounded-lg p-5 font-mono text-sm overflow-x-auto max-h-96 overflow-y-auto">
              {decryptionResult.steps.map((step, idx) => (
                <div key={idx} className="text-orange-400 whitespace-pre-wrap mb-1">
                  {step}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-red-900/40 border border-red-500/40 rounded-lg p-5">
            <div className="flex items-center gap-3 mb-3">
              <ArrowRight className="w-5 h-5 text-red-400" />
              <h4 className="text-red-300">Decryption Result</h4>
            </div>
            <div className="space-y-2">
              <p className="text-slate-300">
                Ciphertext: C = <span className="text-orange-400 font-mono text-lg">{C}</span>
              </p>
              <p className="text-slate-300">
                Decrypted Plaintext: M = <span className="text-green-400 font-mono text-lg">{MDecrypted}</span>
              </p>
              <div className="mt-4 pt-4 border-t border-red-500/30">
                {MDecrypted === M ? (
                  <p className="text-green-400 text-sm">
                    ✓ Successfully decrypted! The original message &quot;{M}&quot; has been recovered
                    using the private key (341, 43)
                  </p>
                ) : (
                  <p className="text-red-400 text-sm">
                    ✗ Decryption error: Expected {M}, got {MDecrypted}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
            <p className="text-blue-300 text-sm">
              <strong>Security Note:</strong> Only the holder of the private key d = 43 can perform
              this decryption. Anyone with only the public key (341, 7) cannot feasibly compute d
              without factoring n = 341 into p = 31 and q = 11.
            </p>
          </div>
        </div>
      )}

      {/* Complete Process Overview */}
      <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6">
        <h3 className="text-white mb-4">Complete RSA Process Overview</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="bg-yellow-500 text-slate-900 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
              1
            </div>
            <div>
              <p className="text-yellow-300 mb-1">Original Message</p>
              <div className="bg-slate-800/70 rounded p-3 font-mono text-green-400">M = {M}</div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowRight className="w-6 h-6 text-slate-500" />
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
              2
            </div>
            <div className="flex-1">
              <p className="text-green-300 mb-1">Encryption with Public Key (341, 7)</p>
              <div className="bg-slate-800/70 rounded p-3 font-mono text-sm">
                <p className="text-slate-300">C = {M}^{e} mod {n} = {C}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowRight className="w-6 h-6 text-slate-500" />
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
              3
            </div>
            <div>
              <p className="text-blue-300 mb-1">Transmitted Ciphertext</p>
              <div className="bg-slate-800/70 rounded p-3 font-mono text-orange-400">C = {C}</div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowRight className="w-6 h-6 text-slate-500" />
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
              4
            </div>
            <div className="flex-1">
              <p className="text-red-300 mb-1">Decryption with Private Key (341, 43)</p>
              <div className="bg-slate-800/70 rounded p-3 font-mono text-sm">
                <p className="text-slate-300">M = {C}^{d} mod {n} = {MDecrypted}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowRight className="w-6 h-6 text-slate-500" />
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
              ✓
            </div>
            <div>
              <p className="text-green-300 mb-1">Recovered Message</p>
              <div className="bg-slate-800/70 rounded p-3 font-mono text-green-400">
                M = {MDecrypted} (Original: {M})
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Educational Insights */}
      <div className="bg-indigo-900/30 border border-indigo-500/30 rounded-xl p-6">
        <h3 className="text-white mb-4">Educational Insights</h3>
        <div className="space-y-3 text-slate-300 text-sm">
          <p>
            <strong className="text-indigo-300">Repeated Squaring Efficiency:</strong> This
            algorithm reduces the number of multiplications from O(n) to O(log n), making RSA
            practical for large numbers.
          </p>
          <p>
            <strong className="text-indigo-300">Asymmetric Nature:</strong> Notice that encryption
            (with e=7) requires fewer steps than decryption (with d=43), though both are
            computationally efficient.
          </p>
          <p>
            <strong className="text-indigo-300">Security Foundation:</strong> The security relies
            on the difficulty of computing d from e and n without knowing p and q (the prime
            factors).
          </p>
          <p>
            <strong className="text-indigo-300">Practical Application:</strong> In real systems,
            RSA typically uses 2048-bit or 4096-bit keys, making factorization computationally
            infeasible with current technology.
          </p>
        </div>
      </div>
    </div>
  );
}
