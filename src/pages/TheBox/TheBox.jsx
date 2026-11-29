import { useLayoutEffect } from 'react'
import { Link } from '../../router'
import { scrollToY } from '../../lib/smooth'
import { site } from '../../data/site'
import { Reveal } from '../../components/Motion/Reveal'
import Split from './Split'
import './TheBox.css'

/*
  End-to-end case study: CertiChain — A Faster, Integrated, and Trusted Certificate Authentication
  and Issuer Validation System Based on Blockchain.
*/
export const THEBOX = {
  path: '/studio/certichain',
  title: 'CertiChain',
  headline: 'Tamper-proof credentials, verified in milliseconds.',
  hook: 'Manual degree verification is slow, centralized, and vulnerable to forgery. We built an integrated Ethereum + SHA-256 + Bloom Filter platform that validates both the certificate and its issuing institution.',
}

const TAGS = ['Java', 'Ethereum', 'Solidity', 'Web3.js', 'SHA-256', 'Bloom Filter', 'MySQL', 'Slither']
const REPO = 'https://github.com/itzv07/CertiChain'

const ROLES = [
  ['Validator Nodes.', 'A consortium of trusted institutions that maintains the network and casts votes to approve or revoke new certificate issuers—preventing rogue authorities from entering.'],
  ['Certificate Issuer.', 'Universities and institutions approved by 100% validator consensus. Each issued document is hashed with SHA-256 and digitally signed with RSA before on-chain storage.'],
  ['Certificate Holder.', 'Students and graduates who receive tamper-proof credentials, decrypt signed hashes with their private key, and share reference keys directly with employers.'],
  ['Client / Verifier.', 'Employers, HR teams, and agencies who upload a certificate or hash to receive an instant VALID or INVALID verdict without contacting the university manually.'],
]

const BUILT = [
  ['SHA-256 + RSA privacy-preserving storage.', 'Only a 256-bit (32-byte) cryptographic hash is stored on Ethereum, keeping total transaction size to 182 bytes while ensuring raw student data stays private off-chain.'],
  ['Bloom Filter search optimization.', 'A 1 MB bit array (8,388,608 indexes, FN = CH mod TI) screens hashes in O(1) time—cutting invalid certificate lookup latency by over 60–65% with <0.1% false positives.'],
  ['Decentralized issuer voting.', 'Smart contract functions (AddCertificate, VerifyCertificate, NewInstitute, Vote) enforce 100% trusted validator approval before any new institution can issue valid records.'],
  ['Defective certificate correction.', 'Because blockchain records are immutable, wrongly issued certificates are added to an on-chain invalidation registry while the corrected SHA-256 hash is re-issued cleanly.'],
  ['Slither-audited security.', 'Static analysis on the Solidity smart contract confirmed 0 medium or high-severity vulnerabilities, alongside resilience against 51% and Sybil attacks.'],
  ['Full-stack Java + MySQL + Web3 portal.', 'Built end-to-end dashboards for Admin, Institution, Student, and Company/Verifier roles using Java, JSP, JDBC, MySQL, and Web3.js.'],
]

function Part({ id, title, children }) {
  return (
    <Reveal as="section" className="tb__part" aria-labelledby={id}>
      <h2 id={id} className="tb__h">
        {title}
      </h2>
      {children}
    </Reveal>
  )
}

export default function TheBox() {
  useLayoutEffect(() => {
    document.title = `${THEBOX.title} — ${site.name}`
    scrollToY(0, { immediate: true })
  }, [])

  return (
    <article className="tb tone-night">
      <p className="st__crumbs label">
        <Link to="/studio" className="st__back">
          ← The studio
        </Link>
        <span aria-hidden="true">/</span> Case study
      </p>

      <header className="tb__head">
        <p className="g-meta label">
          <span className="g-square" aria-hidden="true" />
          Case study — {THEBOX.title} · B.Tech Capstone (PBR VITS, 2026)
        </p>
        <h1 className="tb__title">{THEBOX.headline}</h1>
        <p className="tb__hook">{THEBOX.hook}</p>
      </header>

      <figure className="tb__lead">
        <div className="lite" style={{ background: '#07090d' }}>
          <video
            src="/projects/certichain/case-study.mp4"
            poster="/projects/certichain/architecture.jpg"
            controls
            playsInline
            preload="metadata"
            style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
          >
            <track
              kind="captions"
              src="/projects/certichain/captions.vtt"
              srcLang="en"
              label="English"
              default
            />
          </video>
        </div>
        <figcaption className="tb__cap">
          <b>CertiChain Complete Case Study.</b> Full end-to-end walkthrough of the Blockchain Certificate Authentication &amp; Issuer Validation System—from architecture and smart contracts to live role workflows.
        </figcaption>
      </figure>

      <div className="tb__story">
        <Part id="tb-problem" title="The problem">
          <p>Educational degree and professional certificate forgery causes major hiring disruptions and trust gaps. Traditional verification depends on manual checks or centralized university databases.</p>
          <p>Centralized systems create a single point of failure: they are slow to query across institutions, prone to human error, and vulnerable to tampering or cyberattacks. Even existing blockchain prototypes often validate the certificate hash without validating whether the issuing institution itself is legitimate.</p>
        </Part>

        <Part id="tb-proposed" title="One unified platform for certificates &amp; issuers">
          <p>CertiChain combines Ethereum smart contracts, SHA-256 cryptographic hashing, RSA digital signatures, and a Bloom Filter into a single decentralized platform.</p>
          <p className="tb__turn">Every verification checks both the document’s integrity and the issuer’s consensus approval—without exposing private student records on-chain.</p>
        </Part>
      </div>

      <Reveal className="tb__wide">
        <Split />
      </Reveal>

      <div className="tb__story">
        <Reveal className="tb__part tb__part--cont">
          <p>When an institution issues a certificate, its SHA-256 hash is signed and pushed to the Ethereum smart contract, and the Bloom Filter bit array is updated. When an employer verifies a certificate, the Bloom Filter checks membership in O(1) time—immediately rejecting invalid hashes before touching the chain.</p>
          <p className="tb__eng">
            <span className="label">For the engineers</span>
            Bloom Filter index: FN = (CH) mod TI across a 1 MB bit array (8,388,608 bits). Adding a certificate consumes 50,088 execution gas (~182-byte payload), achieving 100% accuracy in detecting tampered records with &lt;0.1% false positives.
          </p>
        </Reveal>

        <Part id="tb-roles" title="Four roles in the network">
          <ul className="tb__list">
            {ROLES.map(([lead, rest]) => (
              <li key={lead}>
                <b>{lead}</b> {rest}
              </li>
            ))}
          </ul>
        </Part>

        <Part id="tb-built" title="What we engineered">
          <ul className="tb__list">
            {BUILT.map(([lead, rest]) => (
              <li key={lead}>
                <b>{lead}</b> {rest}
              </li>
            ))}
          </ul>
        </Part>
      </div>

      <Reveal className="tb__pair">
        <figure>
          <img
            src="/projects/certichain/architecture.jpg"
            alt="CertiChain System Architecture showing Group of Institutes, Smart Contract, Public Blockchain, Connection Providers, and Bloom Filter"
            loading="lazy"
            decoding="async"
            style={{ width: '100%', borderRadius: '6px', background: '#fff' }}
          />
          <figcaption className="tb__cap">
            <b>System Architecture.</b> Decentralized validator consortium, Ethereum smart contracts, Web3 connection providers, and Bloom Filter lookup.
          </figcaption>
        </figure>
        <figure>
          <img
            src="/projects/certichain/sequence.jpg"
            alt="CertiChain Sequence Diagram across Certificate Issuer, Group of Institutes, Smart Contract, Student, and Verifier"
            loading="lazy"
            decoding="async"
            style={{ width: '100%', borderRadius: '6px', background: '#fff' }}
          />
          <figcaption className="tb__cap">
            <b>Sequence Flow.</b> End-to-end interaction from institution onboarding and voting to certificate issuance and employer verification.
          </figcaption>
        </figure>
      </Reveal>

      <div className="tb__story">
        <Part id="tb-usecase" title="Use case &amp; research foundation">
          <p>Developed as our B.Tech AIML Capstone Project (Batch 2239S8: Erla Venkatesh, Yendluru Pavan, Kanteti Puneet Venkata Ranga Sainadh, and Bondikayala Muni Shankar, guided by Mr. A. Srinivasa Rao at PBR Visvodaya Institute of Technology &amp; Science, Kavali).</p>
          <p>Grounded in the IEEE Access architecture for faster, integrated, and trusted certificate authentication, eliminating centralized bottlenecks while keeping gas costs minimal.</p>
          <figure style={{ marginTop: '24px' }}>
            <img
              src="/projects/certichain/use-case.jpg"
              alt="CertiChain CAS Use Case Diagram"
              loading="lazy"
              decoding="async"
              style={{ width: '100%', maxWidth: '520px', borderRadius: '6px', background: '#fff' }}
            />
            <figcaption className="tb__cap">
              <b>CAS Use Case Diagram.</b> Core actions across Group of Institutes, Certificate Issuer, Certificate Holder, and End-User / Verifier.
            </figcaption>
          </figure>
        </Part>

        <div className="tb__meta">
          <ul className="tb__tags" aria-label="Built with">
            {TAGS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <a className="tb__yt" href={REPO} target="_blank" rel="noreferrer">
            View CertiChain on GitHub <span aria-hidden="true">↗</span>
            <span className="sr-only"> (new tab)</span>
          </a>
        </div>

        <div className="tb__end">
          <p>Want to explore the code or discuss blockchain &amp; backend architecture?</p>
          <Link to="/work#contact" className="g-btn g-btn--solid">
            Get in touch <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
