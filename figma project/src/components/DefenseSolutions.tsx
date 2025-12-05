import { Shield, CheckCircle, AlertTriangle, Lock, Key, Eye } from 'lucide-react';

export default function DefenseSolutions() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-white mb-4">Defense Solutions & Best Practices</h2>
        <p className="text-slate-300">
          Learn how to enhance RSA security in educational contexts through proper implementation,
          key management, and awareness of potential vulnerabilities.
        </p>
      </div>

      {/* Current Threats */}
      <div className="bg-gradient-to-br from-red-900/40 to-orange-900/40 border border-red-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-red-400" />
          <h3 className="text-white">Current Threats to RSA</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-slate-800/70 rounded-lg p-5 space-y-3">
            <h4 className="text-red-300">Factorization Attacks</h4>
            <p className="text-slate-300 text-sm">
              Attackers attempt to factor n into p and q. With modern computing power, keys smaller
              than 2048 bits are vulnerable.
            </p>
            <div className="bg-red-900/30 border border-red-500/30 rounded p-3 text-xs">
              <p className="text-red-400">Threat Level: High for keys {'<'} 2048 bits</p>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5 space-y-3">
            <h4 className="text-red-300">Side-Channel Attacks</h4>
            <p className="text-slate-300 text-sm">
              Timing attacks, power analysis, and electromagnetic emanations can leak information
              about the private key during decryption.
            </p>
            <div className="bg-orange-900/30 border border-orange-500/30 rounded p-3 text-xs">
              <p className="text-orange-400">Threat Level: Medium (requires physical access)</p>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5 space-y-3">
            <h4 className="text-red-300">Chosen Ciphertext Attacks</h4>
            <p className="text-slate-300 text-sm">
              Attackers manipulate ciphertexts to gain information about the plaintext or private
              key, especially with improper padding.
            </p>
            <div className="bg-orange-900/30 border border-orange-500/30 rounded p-3 text-xs">
              <p className="text-orange-400">Threat Level: Medium (mitigated by padding)</p>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5 space-y-3">
            <h4 className="text-red-300">Quantum Computing Threat</h4>
            <p className="text-slate-300 text-sm">
              Shor&apos;s algorithm on quantum computers could factor large numbers efficiently,
              breaking RSA entirely.
            </p>
            <div className="bg-yellow-900/30 border border-yellow-500/30 rounded p-3 text-xs">
              <p className="text-yellow-400">Threat Level: Future (not yet practical)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Defense Strategies */}
      <div className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 border border-green-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-6 h-6 text-green-400" />
          <h3 className="text-white">Defense Strategies</h3>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800/70 rounded-lg p-5 border-l-4 border-green-500">
            <div className="flex items-center gap-3 mb-3">
              <Key className="w-5 h-5 text-green-400" />
              <h4 className="text-green-300">1. Proper Key Size Selection</h4>
            </div>
            <div className="space-y-3 text-slate-300 text-sm">
              <p>
                <strong className="text-green-400">Minimum Standard:</strong> Use at least 2048-bit
                keys for current security
              </p>
              <p>
                <strong className="text-green-400">Recommended:</strong> 3072-bit keys for
                long-term security (valid until 2030)
              </p>
              <p>
                <strong className="text-green-400">High Security:</strong> 4096-bit keys for
                protecting highly sensitive data
              </p>
              <div className="bg-slate-900/70 rounded p-3 mt-3">
                <p className="font-mono text-xs text-green-400">
                  Educational Systems: Minimum 2048 bits
                  <br />
                  Student Records: Recommended 3072 bits
                  <br />
                  Research Data: High security 4096 bits
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5 border-l-4 border-blue-500">
            <div className="flex items-center gap-3 mb-3">
              <Lock className="w-5 h-5 text-blue-400" />
              <h4 className="text-blue-300">2. Implement Proper Padding Schemes</h4>
            </div>
            <div className="space-y-3 text-slate-300 text-sm">
              <p>
                <strong className="text-blue-400">OAEP (Optimal Asymmetric Encryption Padding):</strong>{' '}
                Prevents chosen ciphertext attacks
              </p>
              <p>
                <strong className="text-blue-400">PSS (Probabilistic Signature Scheme):</strong>{' '}
                For digital signatures, provides provable security
              </p>
              <div className="bg-red-900/30 border border-red-500/30 rounded p-3 mt-3">
                <p className="text-red-400 text-xs">
                  ⚠️ Never use textbook RSA (raw encryption without padding) in production!
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5 border-l-4 border-purple-500">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle className="w-5 h-5 text-purple-400" />
              <h4 className="text-purple-300">3. Regular Key Rotation</h4>
            </div>
            <div className="space-y-2 text-slate-300 text-sm">
              <p>
                • Rotate keys annually or when staff changes occur
              </p>
              <p>
                • Maintain key escrow for emergency access to educational records
              </p>
              <p>
                • Use separate key pairs for different purposes (signing vs. encryption)
              </p>
              <p>
                • Archive old keys securely for historical data decryption
              </p>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5 border-l-4 border-cyan-500">
            <div className="flex items-center gap-3 mb-3">
              <Eye className="w-5 h-5 text-cyan-400" />
              <h4 className="text-cyan-300">4. Secure Key Storage</h4>
            </div>
            <div className="space-y-2 text-slate-300 text-sm">
              <p>
                <strong className="text-cyan-400">Hardware Security Modules (HSM):</strong> Store
                private keys in tamper-resistant hardware
              </p>
              <p>
                <strong className="text-cyan-400">Key Management Systems:</strong> Centralized key
                management with access control
              </p>
              <p>
                <strong className="text-cyan-400">Encrypted Storage:</strong> Encrypt private keys
                when stored on disk
              </p>
              <p>
                <strong className="text-cyan-400">Access Control:</strong> Limit who can access
                private keys using role-based permissions
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Educational Context Implementation */}
      <div className="bg-gradient-to-br from-indigo-900/40 to-blue-900/40 border border-indigo-500/30 rounded-xl p-6">
        <h3 className="text-white mb-6">Implementation in Educational Settings</h3>

        <div className="space-y-4">
          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-indigo-300 mb-3">Student Authentication Systems</h4>
            <div className="space-y-3 text-sm">
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div className="text-slate-300">
                  <strong className="text-indigo-300">Use Case:</strong> Single sign-on (SSO) for
                  learning management systems
                  <br />
                  <strong className="text-indigo-300">Implementation:</strong> RSA keys for
                  authentication tokens, 2048-bit minimum
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div className="text-slate-300">
                  <strong className="text-indigo-300">Security Measure:</strong> Multi-factor
                  authentication with RSA SecurID tokens
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-indigo-300 mb-3">Protecting Student Records</h4>
            <div className="space-y-3 text-sm">
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div className="text-slate-300">
                  <strong className="text-indigo-300">Compliance:</strong> FERPA (US) and GDPR (EU)
                  require strong encryption
                  <br />
                  <strong className="text-indigo-300">Solution:</strong> Hybrid encryption with RSA
                  for key exchange, AES for data
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div className="text-slate-300">
                  <strong className="text-indigo-300">Key Management:</strong> Separate keys for
                  different data classifications
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-indigo-300 mb-3">Secure Online Assessments</h4>
            <div className="space-y-3 text-sm">
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div className="text-slate-300">
                  <strong className="text-indigo-300">Digital Signatures:</strong> Verify exam
                  integrity and prevent tampering
                  <br />
                  <strong className="text-indigo-300">Implementation:</strong> Sign exam files with
                  RSA private key, verify with public key
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div className="text-slate-300">
                  <strong className="text-indigo-300">Answer Encryption:</strong> Encrypt student
                  submissions to maintain confidentiality
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-indigo-300 mb-3">Email Security for Faculty</h4>
            <div className="space-y-3 text-sm">
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div className="text-slate-300">
                  <strong className="text-indigo-300">S/MIME:</strong> Email encryption and signing
                  using RSA certificates
                  <br />
                  <strong className="text-indigo-300">Benefit:</strong> Secure communication of
                  sensitive student information
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div className="text-slate-300">
                  <strong className="text-indigo-300">PGP/GPG:</strong> Alternative for research
                  collaboration and data sharing
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Best Practices Checklist */}
      <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6">
        <h3 className="text-white mb-6">Security Checklist for Educational Institutions</h3>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="bg-green-500 text-white rounded w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                ✓
              </div>
              <p className="text-slate-300 text-sm">
                Use minimum 2048-bit RSA keys (preferably 3072-bit)
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-green-500 text-white rounded w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                ✓
              </div>
              <p className="text-slate-300 text-sm">
                Implement OAEP padding for encryption, PSS for signatures
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-green-500 text-white rounded w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                ✓
              </div>
              <p className="text-slate-300 text-sm">Store private keys in HSM or encrypted storage</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-green-500 text-white rounded w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                ✓
              </div>
              <p className="text-slate-300 text-sm">
                Rotate keys annually or when staff changes
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-green-500 text-white rounded w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                ✓
              </div>
              <p className="text-slate-300 text-sm">
                Use separate key pairs for different purposes
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="bg-green-500 text-white rounded w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                ✓
              </div>
              <p className="text-slate-300 text-sm">
                Implement proper access control for key management
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-green-500 text-white rounded w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                ✓
              </div>
              <p className="text-slate-300 text-sm">Use TLS 1.3 for network communications</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-green-500 text-white rounded w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                ✓
              </div>
              <p className="text-slate-300 text-sm">
                Monitor for and patch known vulnerabilities (e.g., ROBOT attack)
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-green-500 text-white rounded w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                ✓
              </div>
              <p className="text-slate-300 text-sm">Train staff on cryptographic best practices</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="bg-green-500 text-white rounded w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                ✓
              </div>
              <p className="text-slate-300 text-sm">
                Plan for post-quantum cryptography transition
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Future Considerations */}
      <div className="bg-amber-900/30 border border-amber-500/30 rounded-xl p-6">
        <h3 className="text-white mb-4">Future Considerations: Post-Quantum Cryptography</h3>
        <div className="space-y-3 text-slate-300 text-sm">
          <p>
            <strong className="text-amber-300">NIST Standardization:</strong> The National Institute
            of Standards and Technology is finalizing post-quantum cryptographic standards.
          </p>
          <p>
            <strong className="text-amber-300">Timeline:</strong> Organizations should begin
            planning hybrid approaches (classical + post-quantum) by 2025.
          </p>
          <p>
            <strong className="text-amber-300">Educational Impact:</strong> Institutions must
            prepare to migrate sensitive long-term data to quantum-resistant algorithms.
          </p>
          <p>
            <strong className="text-amber-300">Recommended Action:</strong> Maintain crypto-agility
            - design systems that can easily swap cryptographic algorithms.
          </p>
        </div>
      </div>
    </div>
  );
}
