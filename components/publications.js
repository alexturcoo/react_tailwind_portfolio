import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import { SiGithub } from "react-icons/si";
import { CopyButton } from "./copy-button";
import { ProfileLink } from "./profiles";

const papers = [
  {
    title: "Diversity and Genomic Organization of Non-B DNA Motifs in Haplotype-Resolved Human Genome Assemblies",
    authors: ["Alexander Turco", "Nadejda B. Boev", "Sushant Kumar"],
    date: "2026-03-07",
    doi: "10.64898/2026.03.05.709836",
    code: "https://github.com/kumarlab-compomics/PhasedHapAssembly-nonB",
    summary: "Some stretches of DNA can fold into shapes other than the familiar double helix. We mapped six classes of these sequences across 130 genome assemblies from 65 people. Both their abundance and the predicted stability of their folds varied across populations.",
    figure: "motifs",
  },
  {
    title: "Epigenome-informed Polymer Modeling Reveals Chromosome Folding Landscapes across Distinct Genetic and Epigenetic Contexts",
    authors: ["Saman Bazmi", "Alexander Turco", "Sushant Kumar"],
    date: "2026-11-06",
    doi: "10.64898/2026.11.04.764273",
    summary: "How does a chromosome fold differently across cell types? We used epigenomic data to model the range of shapes a chromosome can take. Much of the variation between cell lines came from contacts between DNA regions that formed rarely but lasted a long time.",
    figure: "folding",
  },
];

function PaperIllustration({ figure }) {
  const helix = figure === "motifs";
  return (
    <svg className={`paper-art ${figure}`} viewBox="0 0 120 96" aria-hidden="true" fill="none">
      <g transform={helix ? "rotate(-27 60 48)" : "rotate(-18 60 48)"}>
        {Array.from({ length: helix ? 37 : 26 }, (_, index) => {
          if (helix) {
            const x = (2 + index * 3.2).toFixed(1);
            const y = Math.sin(index * Math.PI / 12 + 0.5) * 17;
            return <path key={index} d={`M${x} ${(48 + y).toFixed(2)}v${(-2 * y).toFixed(2)}`} stroke="currentColor" strokeWidth="1.3" />;
          }
          const x = (6 + index * 4.1).toFixed(1);
          const y = (45 + Math.sin(index / 3) * 13).toFixed(2);
          return <ellipse key={index} cx={x} cy={y} rx="12" ry={(12 + index / 3).toFixed(2)} stroke="currentColor" strokeWidth="1.1" transform={`rotate(${index * 5} ${x} ${y})`} />;
        })}
        {helix && [1, -1].map((sign) => (
          <polyline key={sign} stroke="currentColor" strokeWidth="2.5" points={Array.from({ length: 73 }, (_, i) =>
            `${(2 + i * 1.6).toFixed(1)},${(48 + sign * Math.sin(i * Math.PI / 24 + 0.5) * 17).toFixed(2)}`
          ).join(" ")} />
        ))}
      </g>
    </svg>
  );
}

function Paper({ paper }) {
  const { title, authors, date, doi, code, summary, figure } = paper;
  const year = date.slice(0, 4);
  const href = `https://doi.org/${doi}`;
  const citation = `${authors.join(", ")} (${year}). ${title}. bioRxiv [Preprint]. ${href}`;
  return (
    <details className="paper">
      <summary>
        <PaperIllustration figure={figure} />
        <span className="paper-info">
          <span className="paper-meta">
            <span>bioRxiv</span>
            <time dateTime={date}>{year}</time>
            <span>Preprint</span>
          </span>
          <span className="paper-title">{title}</span>
          <span className="paper-authors">
            {authors.map((author, i) => (
              <span key={author}>
                {i !== 0 && ", "}
                {author === "Alexander Turco" ? <strong>{author}</strong> : author}
              </span>
            ))}
          </span>
        </span>
        <FiPlus aria-hidden="true" className="expand-icon" />
      </summary>
      <div className="paper-content">
        <p>{summary}</p>
        <div className="paper-actions">
          <a href={href} className="text-link" target="_blank" rel="noreferrer">
            Read preprint <FiArrowUpRight aria-hidden="true" className="link-arrow" />
          </a>
          {code && (
            <a href={code} className="text-link" target="_blank" rel="noreferrer">
              <SiGithub aria-hidden="true" /> Analysis code <FiArrowUpRight aria-hidden="true" className="link-arrow" />
            </a>
          )}
          <CopyButton
            text={citation}
            label="Copy citation"
            accessibleLabel={`Copy citation for ${title}`}
            className="text-link"
          />
        </div>
      </div>
    </details>
  );
}

export function Publications() {
  return (
    <section id="publications" className="section-space" aria-labelledby="paper-heading">
      <header className="section-header">
        <h2 id="paper-heading">Publications</h2>
        <ProfileLink type="Google Scholar" />
      </header>
      {papers.map((paper) => <Paper key={paper.doi} paper={paper} />)}
    </section>
  );
}
