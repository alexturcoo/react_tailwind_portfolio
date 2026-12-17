import { SiGithub, SiGooglescholar, SiLinkedin, SiOrcid } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";

const username = "alexturcoo";
export const github = `https://github.com/${username}`;

const profiles = {
  GitHub: { href: github, Icon: SiGithub },
  "Google Scholar": { href: "https://scholar.google.com/citations?user=H2J1BtEAAAAJ&hl=en", Icon: SiGooglescholar },
  LinkedIn: { href: "https://www.linkedin.com/in/alexander-turco-400369163/", Icon: SiLinkedin },
  ORCID: { href: "https://orcid.org/0009-0009-0147-1051", Icon: SiOrcid },
};

export function ProfileLink({ type, button = false }) {
  const { href, Icon } = profiles[type];
  return (
    <a
      className={button ? "profile-link" : "text-link profile-more"}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      <Icon aria-hidden="true" />
      {!button && type === "GitHub" ? <><span className="sr-only">GitHub </span>@{username}</> : type}
      <FiArrowUpRight aria-hidden="true" className="link-arrow" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function ProfileLinks({ includeOrcid = false }) {
  const networks = Object.keys(profiles).filter((type) => type !== "ORCID" || includeOrcid);
  return (
    <ul className="profile-links" aria-label="Online profiles">
      {networks.map((type) => (
        <li key={type}><ProfileLink type={type} button /></li>
      ))}
    </ul>
  );
}
