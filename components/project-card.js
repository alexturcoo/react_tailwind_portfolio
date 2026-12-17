import { FiArrowRight, FiArrowUpRight, FiPlus } from "react-icons/fi";
import { SiGithub, SiJupyter, SiPython } from "react-icons/si";
import { github } from "./profiles";
import { FigurePreview } from "./figure-preview";

const tools = { Python: SiPython, Jupyter: SiJupyter };

export const ProjectCard = ({ project, headingLevel = "h3" }) => {
  const href = project.repo ? `${github}/${project.repo}` : project.href;
  const isExternal = href.startsWith("https://");
  const Heading = headingLevel;
  const Tool = tools[project.tool];

  return (
    <article className="project-card">
      <FigurePreview
        image={project.image}
        original={project.original}
        title={project.title}
        alt={project.imageAlt || project.title}
      />
      <div className="project-copy">
        <div className="project-meta">
          <span>{project.category}</span>
          <time dateTime={project.dateTime}>{project.date}</time>
        </div>
        <Heading className="project-title">{project.title}</Heading>
        <p className="project-summary">{project.summary}</p>
        <details className="project-details">
          <summary>
            <span>About this project<span className="sr-only">: {project.title}</span></span>
            <FiPlus aria-hidden="true" />
          </summary>
          <p>{project.description}</p>
        </details>
        <div className="project-footer">
          <a
            href={href}
            {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
            className="text-link project-link"
          >
            {project.repo ? (
              <>
                <SiGithub aria-hidden="true" />
                <span className="sr-only">GitHub repository </span>
                {project.repo}
              </>
            ) : project.linkLabel}
            {isExternal ? <FiArrowUpRight aria-hidden="true" className="link-arrow" /> : <FiArrowRight aria-hidden="true" />}
            {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
          </a>
          {Tool && <span className="project-tool"><Tool aria-hidden="true" /> {project.tool}</span>}
        </div>
      </div>
    </article>
  );
};
