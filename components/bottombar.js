import Link from "next/link";
import { FiArrowUp } from "react-icons/fi";

export const Bottombar = () => (
  <footer className="site-footer">
    <div className="page-container footer-content">
      <Link href="/" className="wordmark">Alexander Turco</Link>
      <span>© {new Date().getFullYear()} Alexander Turco</span>
      <a className="text-link" href="#top">Back to top <FiArrowUp aria-hidden="true" /></a>
    </div>
  </footer>
);
