import { BookOpen, ExternalLink, CheckCircle, FileText } from 'lucide-react';

export default function SummaryReferences() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-white mb-4">Summary & References</h2>
        <p className="text-slate-300">
          A comprehensive overview of key concepts covered in this RSA cryptography module, along
          with academic references and additional resources for further study.
        </p>
      </div>

      {/* Key Takeaways */}
      <div className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-blue-500/30 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <CheckCircle className="w-6 h-6 text-blue-400" />
          <h3 className="text-white">Key Takeaways</h3>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-blue-300 mb-3">Question 1: Co-prime Requirements</h4>
            <p className="text-slate-300 text-sm">
              The public exponent e cannot be even because z = (p-1)(q-1) is always even when p and
              q are odd primes. If both e and z are even, their greatest common divisor would be at
              least 2, violating the co-prime requirement (gcd(e, z) = 1) necessary for RSA to
              function correctly.
            </p>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-purple-300 mb-3">Question 2: Extended Euclid Algorithm</h4>
            <p className="text-slate-300 text-sm">
              To compute the private exponent d, we use the Extended Euclid Algorithm with a = e
              and b = z. The algorithm finds integers x and y such that e×x + z×y = gcd(e, z) = 1.
              The output value x (adjusted to be positive) becomes our private exponent d, satisfying
              (e × d) mod z = 1.
            </p>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-green-300 mb-3">Question 3: Encryption & Decryption</h4>
            <p className="text-slate-300 text-sm mb-2">
              With p=31, q=11, e=7, d=43, and M=4:
            </p>
            <ul className="text-slate-300 text-sm space-y-1 ml-4">
              <li>• n = 341, z = 300</li>
              <li>
                • Encryption: C = 4^7 mod 341 = 283 (using repeated squaring algorithm)
              </li>
              <li>• Decryption: M = 283^43 mod 341 = 4 (successfully recovered)</li>
              <li>
                • The repeated squaring algorithm efficiently computes modular exponentiation in
                O(log n) time
              </li>
            </ul>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-red-300 mb-3">Question 4: Protocol Security Analysis</h4>
            <p className="text-slate-300 text-sm">
              The double-encryption protocol fails when n_s {'>'} n_r because the intermediate
              ciphertext c₁ (which can be as large as n_s - 1) undergoes modular reduction by the
              smaller n_r, causing information loss. The receiver cannot recover the original c₁,
              making it impossible to decrypt the message correctly. The solution requires n_r {'>'}{' '}
              n_s or using proper sign-then-encrypt schemes.
            </p>
          </div>
        </div>
      </div>

      {/* Learning Objectives Met */}
      <div className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 border border-green-500/30 rounded-xl p-6">
        <h3 className="text-white mb-6">Course Learning Objectives Achieved</h3>

        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
              ✓
            </div>
            <div>
              <h4 className="text-green-300 mb-2">CILO2: Basic Theories and Principles</h4>
              <p className="text-slate-300 text-sm">
                Demonstrated understanding of RSA mathematical foundations including modular
                arithmetic, prime number theory, co-prime relationships, and the Extended Euclid
                Algorithm for computing modular multiplicative inverses.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
              ✓
            </div>
            <div>
              <h4 className="text-green-300 mb-2">CILO3: Security Solutions Analysis</h4>
              <p className="text-slate-300 text-sm">
                Analyzed RSA implementation requirements, explored why specific parameters (like odd
                exponents) are necessary, and examined how RSA applies to educational security
                scenarios such as protecting student records and securing online assessments.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
              ✓
            </div>
            <div>
              <h4 className="text-green-300 mb-2">CILO4: Solution Evaluation</h4>
              <p className="text-slate-300 text-sm">
                Evaluated the flawed double-encryption protocol, identified the critical modulus
                size vulnerability, and assessed why the protocol fails to achieve its intended
                security goals of confidentiality and authentication.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
              ✓
            </div>
            <div>
              <h4 className="text-green-300 mb-2">CILO5: Enhanced Solutions Development</h4>
              <p className="text-slate-300 text-sm">
                Developed comprehensive recommendations for RSA security enhancement including
                proper key sizes (minimum 2048 bits), padding schemes (OAEP/PSS), key rotation
                policies, and preparation for post-quantum cryptography in educational contexts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* References */}
      <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <BookOpen className="w-6 h-6 text-cyan-400" />
          <h3 className="text-white">References</h3>
        </div>

        <div className="space-y-4 text-sm">
          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-cyan-300 mb-4">Academic References (APA Format)</h4>
            <div className="space-y-3 text-slate-300">
              <div className="border-l-4 border-blue-500 pl-4">
                <p className="mb-1">
                  Rivest, R. L., Shamir, A., & Adleman, L. (1978). A method for obtaining digital
                  signatures and public-key cryptosystems. <em>Communications of the ACM, 21</em>(2),
                  120-126. https://doi.org/10.1145/359340.359342
                </p>
                <p className="text-xs text-slate-400">
                  [Original RSA paper introducing the algorithm]
                </p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <p className="mb-1">
                  Bellare, M., & Rogaway, P. (1995). Optimal asymmetric encryption. In{' '}
                  <em>Advances in Cryptology—EUROCRYPT &apos;94</em> (pp. 92-111). Springer.
                  https://doi.org/10.1007/BFb0053428
                </p>
                <p className="text-xs text-slate-400">
                  [OAEP padding scheme for secure RSA encryption]
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <p className="mb-1">
                  Boneh, D. (1999). Twenty years of attacks on the RSA cryptosystem.{' '}
                  <em>Notices of the American Mathematical Society, 46</em>(2), 203-213.
                </p>
                <p className="text-xs text-slate-400">
                  [Comprehensive survey of RSA security and attacks]
                </p>
              </div>

              <div className="border-l-4 border-yellow-500 pl-4">
                <p className="mb-1">
                  National Institute of Standards and Technology. (2013).{' '}
                  <em>
                    FIPS PUB 186-4: Digital Signature Standard (DSS)
                  </em>
                  . U.S. Department of Commerce. https://doi.org/10.6028/NIST.FIPS.186-4
                </p>
                <p className="text-xs text-slate-400">
                  [Official standard for RSA digital signatures]
                </p>
              </div>

              <div className="border-l-4 border-red-500 pl-4">
                <p className="mb-1">
                  Shor, P. W. (1997). Polynomial-time algorithms for prime factorization and
                  discrete logarithms on a quantum computer. <em>SIAM Journal on Computing, 26</em>
                  (5), 1484-1509. https://doi.org/10.1137/S0097539795293172
                </p>
                <p className="text-xs text-slate-400">
                  [Quantum computing threat to RSA security]
                </p>
              </div>

              <div className="border-l-4 border-orange-500 pl-4">
                <p className="mb-1">
                  Barker, E. (2020). <em>Recommendation for key management: Part 1 – General</em>{' '}
                  (NIST Special Publication 800-57 Part 1 Rev. 5). National Institute of Standards
                  and Technology. https://doi.org/10.6028/NIST.SP.800-57pt1r5
                </p>
                <p className="text-xs text-slate-400">
                  [Key management guidelines and recommendations]
                </p>
              </div>

              <div className="border-l-4 border-indigo-500 pl-4">
                <p className="mb-1">
                  Kaliski, B., & Staddon, J. (1998). PKCS #1: RSA Cryptography Specifications
                  Version 2.0. <em>RFC 2437</em>. Internet Engineering Task Force.
                  https://doi.org/10.17487/RFC2437
                </p>
                <p className="text-xs text-slate-400">
                  [RSA implementation specifications and standards]
                </p>
              </div>

              <div className="border-l-4 border-cyan-500 pl-4">
                <p className="mb-1">
                  Chen, L., et al. (2016). <em>Report on post-quantum cryptography</em> (NIST IR
                  8105). National Institute of Standards and Technology.
                  https://doi.org/10.6028/NIST.IR.8105
                </p>
                <p className="text-xs text-slate-400">
                  [Post-quantum cryptography and future of RSA]
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-cyan-300 mb-4">Educational Resources</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <ExternalLink className="w-4 h-4 text-blue-400 flex-shrink-0 mt-1" />
                <div className="text-slate-300">
                  <p className="mb-1">
                    <strong className="text-blue-300">Cryptography I - Stanford University</strong>
                  </p>
                  <p className="text-xs text-slate-400">
                    Free online course by Dan Boneh covering RSA and modern cryptography
                    <br />
                    Available at: https://www.coursera.org/learn/crypto
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ExternalLink className="w-4 h-4 text-purple-400 flex-shrink-0 mt-1" />
                <div className="text-slate-300">
                  <p className="mb-1">
                    <strong className="text-purple-300">Applied Cryptography by Bruce Schneier</strong>
                  </p>
                  <p className="text-xs text-slate-400">
                    Comprehensive textbook on cryptographic protocols and algorithms
                    <br />
                    ISBN: 978-1119096726
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ExternalLink className="w-4 h-4 text-green-400 flex-shrink-0 mt-1" />
                <div className="text-slate-300">
                  <p className="mb-1">
                    <strong className="text-green-300">Khan Academy - Cryptography</strong>
                  </p>
                  <p className="text-xs text-slate-400">
                    Interactive lessons on RSA and public-key cryptography
                    <br />
                    Available at: https://www.khanacademy.org/computing/computer-science/cryptography
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/70 rounded-lg p-5">
            <h4 className="text-cyan-300 mb-4">Implementation Tools & Libraries</h4>
            <div className="space-y-3 text-slate-300">
              <div className="flex items-start gap-3">
                <FileText className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-1" />
                <div>
                  <p>
                    <strong className="text-yellow-300">OpenSSL:</strong> Industry-standard
                    cryptographic library implementing RSA
                  </p>
                  <p className="text-xs text-slate-400 mt-1">https://www.openssl.org/</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="w-4 h-4 text-orange-400 flex-shrink-0 mt-1" />
                <div>
                  <p>
                    <strong className="text-orange-300">Python Cryptography Library:</strong>{' '}
                    High-level cryptographic recipes and primitives
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    https://cryptography.io/
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="w-4 h-4 text-red-400 flex-shrink-0 mt-1" />
                <div>
                  <p>
                    <strong className="text-red-300">Bouncy Castle:</strong> Java and C#
                    cryptographic APIs with RSA support
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    https://www.bouncycastle.org/
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conclusion */}
      <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/30 rounded-xl p-6">
        <h3 className="text-white mb-4">Conclusion</h3>
        <div className="space-y-4 text-slate-300">
          <p>
            This interactive module has explored RSA cryptography through a STEM-based approach,
            addressing fundamental mathematical requirements, algorithmic implementations, security
            vulnerabilities, and practical defense solutions. Through the four questions examined,
            we have demonstrated the deep connection between mathematical theory and cybersecurity
            practice.
          </p>
          <p>
            The co-prime requirement for public exponents, the Extended Euclid Algorithm for key
            generation, the efficiency of repeated squaring in encryption/decryption, and the
            critical importance of proper protocol design all illustrate how theoretical concepts
            directly impact real-world security systems.
          </p>
          <p>
            In educational contexts, proper implementation of RSA and related cryptographic
            techniques is essential for protecting student data, securing online assessments, and
            maintaining the integrity of academic communications. As we move toward a post-quantum
            era, understanding these classical foundations remains crucial for developing and
            evaluating next-generation security solutions.
          </p>
          <p className="text-indigo-300 mt-6">
            <strong>For Further Study:</strong> Explore the interactive calculator and references
            provided to deepen your understanding of RSA cryptography and its applications in
            cybersecurity education.
          </p>
        </div>
      </div>

      {/* Citation Note */}
      <div className="bg-amber-900/30 border border-amber-500/30 rounded-xl p-4">
        <p className="text-amber-300 text-sm">
          <strong>Citation Note:</strong> All references in this module follow the APA (American
          Psychological Association) 7th edition format as required by The Education University of
          Hong Kong. When using information from this module in your own work, please cite
          appropriately.
        </p>
      </div>
    </div>
  );
}
