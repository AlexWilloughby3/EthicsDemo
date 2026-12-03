import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { LevelBadge } from '../components/Badges'
import { LEVEL_ORDER, LEVELS } from '../data/taxonomy'
import { UnderstandingChip } from '../components/ResultsList'
import Markdown from '../components/Markdown'
import { getReport } from '../data/reports'

const STAGES = [
  { name: 'Upload', detail: 'Lean results + authors’ declarations' },
  { name: 'Peer review', detail: 'Referees test the declarations' },
  { name: 'Listed', detail: 'Level computed; readers can claim' },
  { name: 'Re-evaluation', detail: 'At most every 6 months' },
]

/** Submission guidelines and the review lifecycle, on one page. */
export default function GuidelinesPage() {
  const { hash } = useLocation()

  // HashRouter doesn't scroll to in-page anchors on its own.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <div className="report">
      <h1>Guidelines &amp; Review</h1>

      <h2 id="labels">How each result is labeled</h2>
      <table className="levels-table">
        <tbody>
          <tr>
            <td>
              <span className="chip chip-lean">✓ Lean-verified · 3 independent kernels · 42 institutions</span>
            </td>
            <td>
              <strong>Correctness.</strong> The number of <em>independent</em> Lean kernel implementations that accepted
              the proof, and the number of institutions that re-checked it on their own trusted infrastructure.
              Independent kernels guard against checker bugs. Institutional re-checks guard against a tampered or
              misreported result.
            </td>
          </tr>
          <tr>
            <td>
              <UnderstandingChip axis="spec" people={['A. Researcher']} />
            </td>
            <td>
              <strong>Who understands the specification.</strong> These people declare that the statement, including its
              Lean formalization, says what the paper claims. If a verified result turns out to prove the wrong
              statement, responsibility lies with the people named here.
            </td>
          </tr>
          <tr>
            <td>
              <UnderstandingChip axis="impl" people={['B. Researcher']} />
            </td>
            <td>
              <strong>Who understands the proof.</strong> These people declare they understand <em>why</em> the proof
              works, not just that Lean accepts it.
            </td>
          </tr>
        </tbody>
      </table>

      <h2 id="levels">Understanding levels</h2>
      <p>
        Levels are <strong>computed</strong> from the declarations, not chosen by authors. The rule is strict: citing a
        result whose proof no one understands keeps a paper out of Level 1.
      </p>
      <table className="levels-table">
        <tbody>
          {LEVEL_ORDER.map((lvl) => (
            <tr key={lvl}>
              <td>
                <LevelBadge level={lvl} />
              </td>
              <td>{LEVELS[lvl].description}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Markdown anchors>{getReport('guidelines')}</Markdown>

      <h2 id="lifecycle">Review &amp; lifecycle</h2>
      <ol className="lifecycle">
        {STAGES.map((s) => (
          <li key={s.name}>
            <strong>{s.name}</strong>
            <span className="small muted">{s.detail}</span>
          </li>
        ))}
      </ol>
      <p className="small muted lifecycle-note">
        Levels can move up or down at any stage after listing, as declarations are added, withdrawn, or
        successfully challenged.
      </p>
      <Markdown anchors>{getReport('lifecycle')}</Markdown>
    </div>
  )
}
