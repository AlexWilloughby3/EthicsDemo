// Infographic pages: PNG renders of the group's PDFs in public/infographics/.
// The PDF link keeps the clickable source links that the images lose.
const base = import.meta.env.BASE_URL

type Infographic = { pdf: string; pages: { src: string; alt: string }[] }

const INFOGRAPHICS: Record<'funding' | 'implications', Infographic> = {
  funding: {
    pdf: 'funding.pdf',
    pages: [
      {
        src: 'funding-1.png',
        alt: 'Mathematics Research Funding Landscape infographic: US university math and statistics R&D spending, funding sources and agencies, top recipients, growing AI-for-math funding, and relevance to this site.',
      },
    ],
  },
  implications: {
    pdf: 'implications.pdf',
    pages: [
      {
        src: 'implications-1.png',
        alt: 'Reasons for Mathematics Research infographic: pure and applied research, who is affected, survey results on AI and mathematicians, and relevance to this site.',
      },
      {
        src: 'implications-2.png',
        alt: 'Implications of AI and Mathematics Research infographic: growth in papers acknowledging AI use, the trade-off between AI efficiency and human understanding, and relevance to this site.',
      },
    ],
  },
}

export default function InfographicPage({ name }: { name: keyof typeof INFOGRAPHICS }) {
  const { pdf, pages } = INFOGRAPHICS[name]
  return (
    <div className="infographic">
      {pages.map((p) => (
        <img key={p.src} src={`${base}infographics/${p.src}`} alt={p.alt} />
      ))}
      <p className="small muted">
        <a href={`${base}infographics/${pdf}`} target="_blank" rel="noreferrer">
          Open the PDF
        </a>{' '}
        for clickable source links.
      </p>
    </div>
  )
}
