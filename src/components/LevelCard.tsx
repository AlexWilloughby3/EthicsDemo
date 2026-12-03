import { Link } from 'react-router-dom'
import type { Paper } from '../types'
import { getLevel } from '../data/papers'
import { LEVELS } from '../data/taxonomy'
import { LevelBadge } from './Badges'
import { InlineMath } from './Markdown'

function addMonths(isoDate: string, months: number): string {
  const d = new Date(`${isoDate}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return '—'
  d.setUTCMonth(d.getUTCMonth() + months)
  return d.toISOString().slice(0, 10)
}

/** Sidebar box showing the computed level and the reasons the paper is not at a higher level. */
export default function LevelCard({ paper }: { paper: Paper }) {
  const { level, issues } = getLevel(paper)
  // Review happens on submission; re-evaluation can be requested 6 months after the last review.
  const lastReviewed = paper.versions[paper.versions.length - 1]?.date || paper.submitted
  const reevalFrom = addMonths(lastReviewed, 6)
  return (
    <div className="side-box">
      <h3>Understanding level</h3>
      <LevelBadge level={level} />
      <p className="small muted">{LEVELS[level].description}</p>
      {issues.length > 0 && (
        <>
          <div className="small">
            <strong>Why not a higher level:</strong>
          </div>
          <ul className="small level-issues">
            {issues.map((issue, i) => (
              <li key={i}>
                <InlineMath>{issue}</InlineMath>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="small">
        <Link to="/guidelines">Computed from the declared results ›</Link>
      </div>
      <div className="small muted reeval">
        Last reviewed {lastReviewed}. Eligible for re-evaluation from {reevalFrom} (
        <Link to="/guidelines#re-evaluation">how this works</Link>).
      </div>
    </div>
  )
}
