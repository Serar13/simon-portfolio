import { FaLinkedin, FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { site } from "../data/site";
import "./SocialLinks.css";

const ICONS = {
  linkedin: FaLinkedin,
  github: FaGithub,
  x: FaXTwitter,
};

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`social-links ${className}`}>
      {site.socials.map((s) => {
        const Icon = ICONS[s.icon] ?? FaGithub;
        return (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
