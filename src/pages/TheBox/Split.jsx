/*
  How a single certificate verification request flows through CertiChain:
  SHA-256 hash generation -> Bloom Filter O(1) bit-array check -> Ethereum Smart Contract lookup.
*/
const STAGES = [
  { label: 'SHA-256 Hash', metric: '256-bit', to: 'bloom' },
  { label: 'Bloom Filter', metric: '8.38M bits', to: 'contract' },
  { label: 'On-Chain Verify', metric: '182 bytes', to: 'result' },
]

const NODES = {
  bloom: { name: 'Bloom Filter Index', what: '1 MB bit array · FN = (CH) mod TI' },
  contract: { name: 'Ethereum Smart Contract', what: 'Sepolia · AddCertificate & Vote()' },
  result: { name: 'Validator Consensus', what: '100% trusted issuer approval' },
}

const DESC = {
  bloom: 'Rejects forged or unregistered hashes immediately · <0.1% false positive rate',
  contract: 'Confirms immutable hash + issuer validity on-chain · 0 medium/high Slither issues',
  result: 'Returns tamper-proof VALID / INVALID status · >60% faster lookup time',
}

export default function Split() {
  const summary =
    'CertiChain verification pipeline: SHA-256 hash -> Bloom Filter (8.38M bits) -> Ethereum Smart Contract -> Trusted VALID or INVALID result.'
  return (
    <figure className="sp">
      <div className="sp__grid" role="img" aria-label={summary}>
        <div className="sp__bill" aria-hidden="true">
          <p className="sp__head">
            <span>CertiChain · Pipeline</span>
            <span>End-to-End</span>
          </p>
          {STAGES.map((s) => (
            <p key={s.label} className="sp__line">
              <span>{s.label}</span>
              <b>{s.metric}</b>
            </p>
          ))}
          <p className="sp__total">
            <span>Invalid Lookup</span>
            <b>65% Faster</b>
          </p>
        </div>

        <svg className="sp__flow" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          {[50, 150, 250].map((y) => (
            <line key={y} x1="0" x2="100" y1={y} y2={y} className="sp__main" />
          ))}
          <path className="sp__fee" d="M38 50 C 70 50, 74 150, 100 150" />
          <path className="sp__fee" d="M38 250 C 70 250, 74 150, 100 150" />
        </svg>
        <span className="sp__tag sp__tag--top" aria-hidden="true">
          O(1) check
        </span>
        <span className="sp__tag sp__tag--bottom" aria-hidden="true">
          100% votes
        </span>
        <span className="sp__down" aria-hidden="true">
          routes to
        </span>

        {STAGES.map((s, i) => (
          <div key={s.to} className={`sp__acct${s.to === 'contract' ? ' is-host' : ''}`} style={{ gridRow: i + 1 }} aria-hidden="true">
            <p className="sp__name">
              {NODES[s.to].name}
              <small>{NODES[s.to].what}</small>
            </p>
            <b className="sp__amount">{s.metric}</b>
            <p className="sp__from">{DESC[s.to]}</p>
          </div>
        ))}
      </div>
      <figcaption className="sp__cap">
        SHA-256 hashing + Bloom Filter pre-screening + Ethereum smart contract verification.<span className="sp__dash"> Dashed lines show consensus and O(1) filtering paths.</span>
      </figcaption>
    </figure>
  )
}
