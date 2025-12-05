import { Key, Lock, Unlock, Shield } from 'lucide-react';

export default function RSAFundamentals() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-white mb-4">RSA Fundamentals</h2>
        <p className="text-slate-300">
          RSA (Rivest-Shamir-Adleman) is one of the first public-key cryptosystems and is widely
          used for secure data transmission. Understanding its mathematical foundation is essential
          for cybersecurity professionals.
        </p>
      </div>

      {/* Key Generation Process */}
      <div className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-blue-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Key className="w-6 h-6 text-blue-400" />
          <h3 className="text-white">RSA Key Generation Process</h3>
        </div>
        <div className="space-y-6">
          <div className="bg-slate-800/70 rounded-lg p-5 border-l-4 border-blue-500">
            <h4 className="text-blue-300 mb-3">Step 1: Choose Two Prime Numbers</h4>
            <p className="text-slate-300 mb-2">Select two large prime numbers: p and q</p>
            <div className="bg-slate-900/70 rounded p-3 font-mono text-sm text-green-400">
              Example: p = 31, q = 11
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5 border-l-4 border-purple-500">
            <h4 className="text-purple-300 mb-3">Step 2: Compute n and z</h4>
            <p className="text-slate-300 mb-3">
              • n = p × q (used in both public and private keys)
              <br />• z = (p-1) × (q-1) (Euler's totient function)
            </p>
            <div className="bg-slate-900/70 rounded p-3 font-mono text-sm text-green-400">
              n = 31 × 11 = 341
              <br />z = 30 × 10 = 300
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5 border-l-4 border-cyan-500">
            <h4 className="text-cyan-300 mb-3">Step 3: Choose Public Exponent e</h4>
            <p className="text-slate-300 mb-2">
              Select e such that: 1 &lt; e &lt; z and gcd(e, z) = 1
            </p>
            <div className="bg-slate-900/70 rounded p-3 font-mono text-sm text-green-400">
              e = 7 (commonly 3, 17, or 65537)
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5 border-l-4 border-yellow-500">
            <h4 className="text-yellow-300 mb-3">Step 4: Compute Private Exponent d</h4>
            <p className="text-slate-300 mb-2">
              Find d such that: (e × d) mod z = 1
              <br />
              (d is the modular multiplicative inverse of e modulo z)
            </p>
            <div className="bg-slate-900/70 rounded p-3 font-mono text-sm text-green-400">
              d = 43
              <br />
              Verify: (7 × 43) mod 300 = 301 mod 300 = 1 ✓
            </div>
          </div>
        </div>
      </div>

      {/* Public and Private Keys */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-green-900/30 border border-green-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Unlock className="w-6 h-6 text-green-400" />
            <h3 className="text-white">Public Key</h3>
          </div>
          <p className="text-slate-300 mb-4">
            Shared publicly for encryption and signature verification
          </p>
          <div className="bg-slate-800/70 rounded-lg p-4 font-mono text-sm">
            <p className="text-green-400">Public Key = {'(n, e)'}</p>
            <p className="text-slate-300 mt-2">Example: (341, 7)</p>
          </div>
          <div className="mt-4 p-3 bg-slate-800/50 rounded text-sm text-slate-300">
            Anyone can use this key to encrypt messages that only the private key holder can
            decrypt.
          </div>
        </div>

        <div className="bg-red-900/30 border border-red-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="w-6 h-6 text-red-400" />
            <h3 className="text-white">Private Key</h3>
          </div>
          <p className="text-slate-300 mb-4">Kept secret for decryption and signing</p>
          <div className="bg-slate-800/70 rounded-lg p-4 font-mono text-sm">
            <p className="text-red-400">Private Key = {'(n, d)'}</p>
            <p className="text-slate-300 mt-2">Example: (341, 43)</p>
          </div>
          <div className="mt-4 p-3 bg-slate-800/50 rounded text-sm text-slate-300">
            Only the key holder can use this to decrypt messages encrypted with the public key.
          </div>
        </div>
      </div>

      {/* Encryption and Decryption Formulas */}
      <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-6 h-6 text-indigo-400" />
          <h3 className="text-white">Encryption & Decryption Formulas</h3>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-indigo-300">Encryption</h4>
            <p className="text-slate-300 text-sm">Convert plaintext M to ciphertext C:</p>
            <div className="bg-slate-900/70 rounded-lg p-4 font-mono text-center">
              <p className="text-xl text-blue-400">C = M^e mod n</p>
            </div>
            <p className="text-slate-400 text-sm">
              Uses the public key (n, e) to encrypt the message
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-indigo-300">Decryption</h4>
            <p className="text-slate-300 text-sm">Convert ciphertext C back to plaintext M:</p>
            <div className="bg-slate-900/70 rounded-lg p-4 font-mono text-center">
              <p className="text-xl text-red-400">M = C^d mod n</p>
            </div>
            <p className="text-slate-400 text-sm">
              Uses the private key (n, d) to decrypt the message
            </p>
          </div>
        </div>
      </div>

      {/* Security Foundation */}
      <div className="bg-amber-900/30 border border-amber-500/30 rounded-xl p-6">
        <h3 className="text-white mb-4">Security Foundation</h3>
        <p className="text-slate-300 mb-4">
          RSA security relies on the computational difficulty of factoring large composite numbers:
        </p>
        <ul className="space-y-2 text-slate-300">
          <li className="flex gap-2">
            <span className="text-amber-400">•</span>
            <span>
              <strong className="text-amber-300">Easy to compute:</strong> Multiplying two large
              primes (p × q = n)
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-amber-400">•</span>
            <span>
              <strong className="text-amber-300">Hard to reverse:</strong> Factoring n back into p
              and q
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-amber-400">•</span>
            <span>
              <strong className="text-amber-300">Key size matters:</strong> Larger primes (2048+
              bits) provide stronger security
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-amber-400">•</span>
            <span>
              <strong className="text-amber-300">Mathematical guarantee:</strong> Without knowing
              p and q, finding d from e is computationally infeasible
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}