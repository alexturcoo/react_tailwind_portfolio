import Head from "next/head";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { CopyButton } from "../components/copy-button";
import { ProfileLinks } from "../components/profiles";

const contacts = [
  { label: "Academic", email: "alexander.turco@mail.utoronto.ca" },
  { label: "Personal", email: "alexanderturco1@gmail.com" },
];

function ContactCard({ label, email }) {
  return (
    <article className="contact-card">
      <div className="contact-card-heading"><FiMail aria-hidden="true" /><h2 className="eyebrow">{label}</h2></div>
      <a href={`mailto:${email}`} className="contact-email">{email}</a>
      <div className="contact-actions">
        <a href={`mailto:${email}`} className="text-link" aria-label={`Send an email to ${email}`}>Send an email <FiArrowUpRight className="link-arrow" aria-hidden="true" /></a>
        <CopyButton
          text={email}
          label="Copy email"
          accessibleLabel={`Copy ${label.toLowerCase()} email address`}
          className="copy-button"
        />
      </div>
    </article>
  );
}

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact | Alexander Turco</title>
        <meta name="description" content="Get in touch with Alexander Turco about research, collaborations, computational genomics, and machine learning." />
      </Head>
      <section className="page-container standalone-section contact-section">
        <h1 className="page-title">Get in <em>touch.</em></h1>
        <p className="section-description">I’m happy to talk about my research, code, or a potential collaboration.</p>
        <div className="contact-grid">{contacts.map((contact) => <ContactCard key={contact.email} {...contact} />)}</div>
        <ProfileLinks includeOrcid />
      </section>
    </>
  );
}
