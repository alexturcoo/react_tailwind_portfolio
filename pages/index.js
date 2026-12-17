import Head from "next/head";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { SiCplusplus, SiGit, SiGnubash, SiLatex, SiPython, SiR } from "react-icons/si";
import { FigurePreview } from "../components/figure-preview";
import { ProjectCollection } from "../components/project-collection";
import { ProfileLink, ProfileLinks } from "../components/profiles";
import { Publications } from "../components/publications";
import { GenomePortrait } from "../components/genome-portrait";
import phdOverview from "../public/optimized/phd-overview.webp";

const skills = [
  { name: "Python", Icon: SiPython, use: "Data analysis" },
  { name: "R", Icon: SiR, use: "Statistics" },
  { name: "C++", Icon: SiCplusplus, use: "Simulations" },
  { name: "Bash", Icon: SiGnubash, use: "Pipelines" },
  { name: "Git", Icon: SiGit, use: "Version control" },
  { name: "LaTeX", Icon: SiLatex, use: "Writing" },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Alexander Turco | Computational Genomics</title>
        <meta name="description" content="Alexander Turco is a PhD researcher at the University of Toronto studying repetitive DNA, genome instability, and cancer. Explore his publications and code." />
      </Head>
      <div className="page-container">
        <section id="home" className="hero" aria-labelledby="name">
          <div className="hero-copy">
            <p className="eyebrow">Computational genomics</p>
            <h1 id="name">Alexander<br /><em>Turco.</em></h1>
            <p className="hero-intro">
              I’m a PhD researcher in Medical Biophysics at the <strong>University of Toronto</strong>. I study how repetitive DNA shapes genome instability in cancer.
            </p>
            <ProfileLinks />
          </div>
          <GenomePortrait />
        </section>

        <Publications />

        <section id="projects" className="section-space projects-section" aria-labelledby="project-heading">
          <header className="section-header">
            <h2 id="project-heading">Projects</h2>
            <ProfileLink type="GitHub" />
          </header>
          <ProjectCollection featured />
        </section>

        <section id="about" className="about-section section-space" aria-labelledby="about-heading">
          <div className="about-copy">
            <h2 id="about-heading">About me</h2>
            <p>In my first year of undergrad, I got curious about the stretches of DNA that researchers often filter out of their analyses. I’ve been studying them ever since.</p>
            <p>Today I’m part of the Kumar Lab at Princess Margaret Cancer Centre. I use computational genomics and machine learning to study how DNA folds, how repeats expand in tumours, and how repetitive regions affect protein function.</p>
            <p>Outside the lab, I play soccer and video games, snowboard, travel, and solve Rubik’s cubes.</p>
            <a className="text-link" href="https://nerdvana.blog/" target="_blank" rel="noreferrer">
              Read my blog <FiArrowUpRight className="link-arrow" aria-hidden="true" />
            </a>
          </div>
          <figure className="research-figure">
            <FigurePreview
              image={phdOverview}
              original="/research/phd-overview.png"
              title="My PhD research"
              alt="Three PhD research aims covering non-B DNA structures and genome instability, tandem repeat expansions in cancer, and low-complexity regions in proteins."
              caption
            />
          </figure>
        </section>

        <section id="skills" className="skills-section section-space" aria-labelledby="skills-heading">
          <h2 id="skills-heading">My toolkit</h2>
          <ul className="skill-list" aria-label="Programming languages and tools">
            {skills.map(({ name, Icon, use }) => (
              <li key={name} data-tool={name}>
                <Icon aria-hidden="true" />
                <strong>{name}</strong>
                <span>{use}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="connect-section section-space" aria-labelledby="connect-title">
          <div>
            <h2 id="connect-title">Get in touch</h2>
            <p>Questions about a project or an idea for a collaboration?</p>
          </div>
          <Link href="/contact" className="button button-primary">Contact me <FiArrowRight aria-hidden="true" /></Link>
        </section>
      </div>
    </>
  );
}
