import { Fragment, type CSSProperties } from "react";

interface Project {
  name: string;
  url: string;
  icon: string;
}

const projects: readonly Project[] = [
  {
    "name": "{parcel, wear}",
    "url": "https://parcelwear.com/",
    "icon": "/project-icons/parcel-wear.svg"
  },
  {
    "name": "30shirts",
    "url": "https://30shirts.cc/",
    "icon": "/project-icons/30shirts.png"
  },
  {
    "name": "ascii goggles",
    "url": "https://asciigoggles.calebguy.com/",
    "icon": "/project-icons/ascii-goggles-plant.png"
  },
  {
    "name": "writer",
    "url": "https://writer.place/",
    "icon": "/project-icons/writer.png"
  },
  {
    "name": "nebula",
    "url": "https://nebula.calebguy.com/",
    "icon": "/project-icons/nebula-cutout.png"
  },
  {
    "name": "bloonnoise",
    "url": "https://youtu.be/yKZbCIlSwHc",
    "icon": "/project-icons/bloonnoise-cutout.png"
  },
  {
    "name": "user",
    "url": "https://youtu.be/NBI_6D5yV3c",
    "icon": "/project-icons/user-cutout.png"
  },
  {
    "name": "decisions",
    "url": "https://decisions.calebguy.com/",
    "icon": "/project-icons/decisions-cutout.png"
  },
  {
    "name": "slurpy",
    "url": "https://youtu.be/ilZHbuH81FQ",
    "icon": "/project-icons/slurpy-cutout.png"
  },
  {
    "name": "wordplay",
    "url": "https://wordplay.calebguy.com/",
    "icon": "/project-icons/wordplay-cutout.png"
  },
  {
    "name": "painthead",
    "url": "https://painthead.calebguy.com/",
    "icon": "/project-icons/painthead-original.png"
  },
  {
    "name": "understanding nothing",
    "url": "https://youtu.be/buCZf7gC-sw",
    "icon": "/project-icons/understanding-nothing-cutout.png"
  },
  {
    "name": "I♥︎",
    "url": "https://youtu.be/gwVnfZQI8EU",
    "icon": "/project-icons/i-love-cutout.png"
  },
  {
    "name": "space b_w me",
    "url": "https://youtu.be/EiYRrbmrIYc",
    "icon": "/project-icons/space-b-w-me-cutout.png"
  }
];

const socialLinks = [
  { name: "gh", label: "GitHub", url: "https://github.com/calebguy" },
  { name: "ig", label: "Instagram", url: "https://www.instagram.com/caleb__guy/" },
  { name: "x", label: "X", url: "https://x.com/caleb__guy" },
];

export default function App() {
  return (
    <div className="index-page">
      <main id="content" className="index-layout">
        <nav
          className="project-links"
          aria-label="Projects"
          style={{ "--project-count": projects.length } as CSSProperties}
        >
          {projects.map((project, index) => (
            <a key={project.url} href={project.url} target="_blank" rel="noopener noreferrer"
              style={{ "--project-index": index } as CSSProperties}
              aria-label={`${project.name} (opens in a new tab)`}>
              <img className="project-icon" src={project.icon} alt="" width="28" height="28" />
              <span>{project.name}</span>
            </a>
          ))}
        </nav>
      </main>

      <footer className="index-footer">
        <nav aria-label="Social links">
          {socialLinks.map((link, index) => (
            <Fragment key={link.name}>
              {index > 0 && <span aria-hidden="true">,</span>}
              <a href={link.url} target="_blank" rel="noopener noreferrer"
                aria-label={`${link.label} (opens in a new tab)`}>{link.name}</a>
            </Fragment>
          ))}
        </nav>
      </footer>
    </div>
  );
}
