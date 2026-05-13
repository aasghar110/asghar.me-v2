import { GitHubIcon, LinkedInIcon, MailIcon, ArrowUpIcon } from "@/lib/icons";

export default function Footer() {
  return (
    <footer>
      <span>&copy; 2026 Ali Asghar — Engineered in Karachi</span>
      <span className="socials">
        <a
          href="https://github.com/aasghar110"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <GitHubIcon width={16} height={16} />
        </a>
        <a
          href="https://linkedin.com/in/asghar110"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedInIcon width={16} height={16} />
        </a>
        <a href="mailto:aasghar5445@gmail.com" aria-label="Email">
          <MailIcon width={16} height={16} />
        </a>
      </span>
      <a href="#home" className="to-top">
        <span>Back to top</span>
        <span className="arr">
          <ArrowUpIcon width={14} height={14} />
        </span>
      </a>
    </footer>
  );
}
