import { ArrowUpRight, Github, Mail } from "lucide-react";

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <a className="footer-brand" href="#home">
          Jeel Viradiya<span>.</span>
          <small>Full Stack Developer · Software Engineer</small>
        </a>
        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
        </nav>
        <div className="footer-socials">
          <a
            href="https://github.com/Jeelviradiya2006"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Jeel Viradiya on GitHub"
          >
            <Github size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a
            href="https://leetcode.com/u/Jeel9428/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LeetCode <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a href="mailto:jeelviradiya2005@gmail.com">
            <Mail size={14} aria-hidden="true" />
            Email
          </a>
        </div>
      </div>
      <div className="page-width footer-bottom">
        <span>© {new Date().getFullYear()} Jeel Viradiya</span>
        <a href="#home">Back to the top ↑</a>
        <span>Made with curiosity &amp; code.</span>
      </div>
    </footer>
  );
}
