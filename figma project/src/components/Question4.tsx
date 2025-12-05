import { AlertTriangle, Shield, XCircle, Users } from 'lucide-react';

export default function Question4() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-white mb-4">Question 4: Protocol Security Analysis</h2>
        <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4 mb-6">
          <h3 className="text-blue-300 mb-2">Problem Statement</h3>
          <p className="text-slate-300 mb-3">
            Analyze the following RSA-based protocol that attempts to achieve both message
            authentication and encryption. Explain why this protocol does not work as intended.
          </p>
          <div className="bg-slate-800/70 rounded p-4 font-mono text-sm space-y-2">
            <p className="text-green-400">Given: n_s {'>'} n_r (sender&apos;s modulus {'>'} receiver&apos;s modulus)</p>
            <p className="text-slate-300">Sender&apos;s keys: (n_s, e_s) public, d_s private</p>
            <p className="text-slate-300">Receiver&apos;s keys: (n_r, e_r) public, d_r private</p>
          </div>
        </div>
      </div>

      {/* Protocol Description */}
      <div className="bg-gradient-to-br from-purple-900/40 to-indigo-900/40 border border-purple-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-6 h-6 text-purple-400" />
          <h3 className="text-white">Protocol Description</h3>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-purple-300 mb-4">Intended Process</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                  1
                </div>
                <div className="flex-1">
                  <p className="text-blue-300 mb-2">Sender encrypts with private key (signing)</p>
                  <div className="bg-slate-900/70 rounded p-3 font-mono text-sm">
                    <p className="text-green-400">
                      c₁ = m^d_s mod n_s
                    </p>
                  </div>
                  <p className="text-slate-400 text-sm mt-2">
                    This should provide <strong>authentication</strong> - proving the message came from the sender
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                  2
                </div>
                <div className="flex-1">
                  <p className="text-blue-300 mb-2">Sender encrypts again with receiver&apos;s public key</p>
                  <div className="bg-slate-900/70 rounded p-3 font-mono text-sm">
                    <p className="text-green-400">
                      c = (c₁)^e_r mod n_r = ((m^d_s) mod n_s)^e_r mod n_r
                    </p>
                  </div>
                  <p className="text-slate-400 text-sm mt-2">
                    This should provide <strong>confidentiality</strong> - only the receiver can decrypt
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                  3
                </div>
                <div className="flex-1">
                  <p className="text-green-300 mb-2">Receiver decrypts with private key</p>
                  <div className="bg-slate-900/70 rounded p-3 font-mono text-sm">
                    <p className="text-green-400">
                      c₁ = c^d_r mod n_r
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                  4
                </div>
                <div className="flex-1">
                  <p className="text-green-300 mb-2">Receiver decrypts again with sender&apos;s public key</p>
                  <div className="bg-slate-900/70 rounded p-3 font-mono text-sm">
                    <p className="text-green-400">
                      m = (c₁)^e_s mod n_s
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The Problem */}
      <div className="bg-gradient-to-br from-red-900/40 to-orange-900/40 border border-red-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-red-400" />
          <h3 className="text-white">Why This Protocol Fails</h3>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800/70 rounded-lg p-5 border-l-4 border-red-500">
            <h4 className="text-red-300 mb-3">Critical Flaw: Modulus Size Mismatch</h4>
            <p className="text-slate-300 mb-4">
              The protocol fails because <strong className="text-red-400">n_s {'>'} n_r</strong>, causing
              information loss during modular reduction.
            </p>

            <div className="space-y-4">
              <div className="bg-slate-900/70 rounded-lg p-4">
                <h5 className="text-orange-300 mb-2">Step-by-Step Breakdown:</h5>
                <div className="space-y-3 text-sm">
                  <div className="flex gap-3">
                    <div className="bg-red-500 text-white rounded w-6 h-6 flex items-center justify-center flex-shrink-0">
                      1
                    </div>
                    <div className="text-slate-300">
                      <p className="mb-2">Sender computes:</p>
                      <p className="font-mono text-green-400">c₁ = m^d_s mod n_s</p>
                      <p className="mt-2 text-slate-400">
                        Result c₁ is in range [0, n_s - 1]
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="bg-red-500 text-white rounded w-6 h-6 flex items-center justify-center flex-shrink-0">
                      2
                    </div>
                    <div className="text-slate-300">
                      <p className="mb-2">Sender then computes:</p>
                      <p className="font-mono text-yellow-400">c = (c₁)^e_r mod n_r</p>
                      <p className="mt-2 text-red-400">
                        <strong>Problem:</strong> Since n_s {'>'} n_r, the value c₁ (which can be as large as n_s - 1) 
                        is much larger than n_r!
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="bg-red-500 text-white rounded w-6 h-6 flex items-center justify-center flex-shrink-0">
                      3
                    </div>
                    <div className="text-slate-300">
                      <p className="mb-2">When taking mod n_r:</p>
                      <p className="font-mono text-red-400">c₁ mod n_r loses information!</p>
                      <p className="mt-2 text-slate-400">
                        The modular reduction wraps c₁ into range [0, n_r - 1], discarding the higher-order bits.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="bg-red-500 text-white rounded w-6 h-6 flex items-center justify-center flex-shrink-0">
                      4
                    </div>
                    <div className="text-slate-300">
                      <p className="mb-2">When receiver decrypts:</p>
                      <p className="font-mono text-red-400">
                        The recovered value ≠ original c₁
                      </p>
                      <p className="mt-2 text-slate-400">
                        The final step (c₁)^e_s mod n_s cannot recover m because c₁ is corrupted.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mathematical Example */}
          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-yellow-300 mb-3">Numerical Example</h4>
            <div className="space-y-3 text-sm">
              <p className="text-slate-300">Suppose:</p>
              <div className="bg-slate-900/70 rounded p-4 font-mono text-green-400 space-y-1">
                <p>n_s = 1000 (sender&apos;s modulus)</p>
                <p>n_r = 100 (receiver&apos;s modulus)</p>
                <p>c₁ = 850 (intermediate ciphertext after first encryption)</p>
              </div>

              <div className="bg-red-900/30 border border-red-500/30 rounded p-4 mt-3">
                <p className="text-red-300 mb-2"><strong>The Problem:</strong></p>
                <div className="font-mono text-sm space-y-1">
                  <p className="text-slate-300">c₁ = 850</p>
                  <p className="text-yellow-400">850 mod 100 = 50</p>
                  <p className="text-red-400 mt-2">Lost information: 850 → 50</p>
                  <p className="text-slate-400 mt-2">
                    When receiver decrypts, they get 50, not 850. Cannot recover original message!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Correct Solution */}
      <div className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 border border-green-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-6 h-6 text-green-400" />
          <h3 className="text-white">Correct Approaches</h3>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-green-300 mb-3">Solution 1: Ensure n_r {'>'} n_s</h4>
            <p className="text-slate-300 mb-3">
              Reverse the relationship: make the receiver&apos;s modulus larger than the sender&apos;s.
            </p>
            <div className="bg-slate-900/70 rounded p-4 font-mono text-sm">
              <p className="text-green-400">If n_r {'>'} n_s:</p>
              <p className="text-slate-300 mt-2">c₁ = m^d_s mod n_s (result &lt; n_s &lt; n_r)</p>
              <p className="text-slate-300">c = (c₁)^e_r mod n_r (no information loss!)</p>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-green-300 mb-3">Solution 2: Sign-then-Encrypt (Proper Method)</h4>
            <p className="text-slate-300 mb-3">
              Use separate operations for signing and encryption, not nested RSA operations:
            </p>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="bg-green-500 text-white rounded w-6 h-6 flex items-center justify-center flex-shrink-0">
                  1
                </div>
                <div className="text-slate-300 text-sm">
                  <p className="mb-1"><strong className="text-green-300">Sign:</strong> Create a hash of the message and sign it</p>
                  <p className="font-mono text-xs bg-slate-900/70 rounded p-2 text-green-400">
                    signature = hash(m)^d_s mod n_s
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-500 text-white rounded w-6 h-6 flex items-center justify-center flex-shrink-0">
                  2
                </div>
                <div className="text-slate-300 text-sm">
                  <p className="mb-1"><strong className="text-green-300">Encrypt:</strong> Encrypt the message and signature together</p>
                  <p className="font-mono text-xs bg-slate-900/70 rounded p-2 text-green-400">
                    c = (m || signature)^e_r mod n_r
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="bg-green-500 text-white rounded w-6 h-6 flex items-center justify-center flex-shrink-0">
                  3
                </div>
                <div className="text-slate-300 text-sm">
                  <p className="mb-1"><strong className="text-green-300">Decrypt & Verify:</strong> Receiver decrypts and verifies signature</p>
                  <p className="font-mono text-xs bg-slate-900/70 rounded p-2 text-green-400">
                    (m || signature) = c^d_r mod n_r
                    <br />
                    Verify: hash(m) = signature^e_s mod n_s
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-green-300 mb-3">Solution 3: Use Hybrid Cryptography</h4>
            <p className="text-slate-300 mb-3">
              Modern systems use RSA for key exchange and symmetric encryption for actual data:
            </p>
            <ul className="space-y-2 text-slate-300 text-sm">
              <li className="flex gap-2">
                <span className="text-green-400">•</span>
                <span>Generate a random symmetric key (e.g., AES key)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-400">•</span>
                <span>Encrypt the message with the symmetric key</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-400">•</span>
                <span>Encrypt the symmetric key with RSA public key</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-400">•</span>
                <span>Sign the message hash with RSA private key</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Security Implications */}
      <div className="bg-indigo-900/30 border border-indigo-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-6 h-6 text-indigo-400" />
          <h3 className="text-white">Security Implications for Education</h3>
        </div>
        <div className="space-y-3 text-slate-300 text-sm">
          <p>
            <strong className="text-indigo-300">Lesson 1 - Protocol Design:</strong> Cryptographic
            protocols must be carefully designed. Even with strong primitives (like RSA), improper
            composition can lead to vulnerabilities.
          </p>
          <p>
            <strong className="text-indigo-300">Lesson 2 - Parameter Selection:</strong> The
            relationship between different parties&apos; key sizes matters. In this case, n_r must be
            larger than n_s to avoid information loss.
          </p>
          <p>
            <strong className="text-indigo-300">Lesson 3 - Standard Practices:</strong> Modern
            systems use established standards (like TLS 1.3) that have been thoroughly analyzed,
            rather than inventing custom protocols.
          </p>
          <p>
            <strong className="text-indigo-300">Lesson 4 - Defense in Depth:</strong> Real systems
            combine multiple techniques (hybrid encryption, digital signatures, hash functions) to
            achieve security goals.
          </p>
        </div>
      </div>

      {/* Educational Context */}
      <div className="bg-amber-900/30 border border-amber-500/30 rounded-xl p-6">
        <h3 className="text-white mb-4">Application in Educational Cybersecurity</h3>
        <div className="space-y-3 text-slate-300 text-sm">
          <p>
            <strong className="text-amber-300">Learning Management Systems:</strong> When
            implementing secure communication in educational platforms, proper protocol design is
            essential to protect student data and maintain authentication.
          </p>
          <p>
            <strong className="text-amber-300">Online Assessments:</strong> Digital exam systems
            must ensure both confidentiality (encrypted questions/answers) and authentication
            (verified student identity) without the flaws demonstrated here.
          </p>
          <p>
            <strong className="text-amber-300">Teaching Value:</strong> This example demonstrates
            how mathematical properties (modular arithmetic with different moduli) have real security
            implications, bridging theory and practice.
          </p>
        </div>
      </div>
    </div>
  );
}