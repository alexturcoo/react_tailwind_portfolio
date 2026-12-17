import Head from "next/head";
import { ProjectCollection } from "../components/project-collection";
import { ProfileLink } from "../components/profiles";

export default function Projects() {
  return (
    <>
      <Head>
        <title>Projects | Alexander Turco</title>
        <meta name="description" content="Explore Alexander Turco’s projects in computational biology, biomedical AI, genomics tools, and interpretable machine learning." />
      </Head>
      <section className="page-container standalone-section" aria-labelledby="projects-title">
        <header className="section-header">
          <h1 className="page-title" id="projects-title">Projects</h1>
          <ProfileLink type="GitHub" />
        </header>
        <ProjectCollection headingLevel="h2" />
      </section>
    </>
  );
}
