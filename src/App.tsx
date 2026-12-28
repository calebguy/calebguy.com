import { Fragment } from "react";
import ColorBackground from "./components/ColorBackground";
import { useFitText } from "./hooks/useFitText";

interface Project {
	name: string;
	url: string;
}

const projects: readonly Project[] = [
	{
		name: "{parcel, wear}",
		url: "https://parcelwear.com/",
	},
	{
		name: "30shirts",
		url: "https://30shirts.cc/",
	},
	{
		name: "ascii goggles",
		url: "https://asciigoggles.calebguy.com",
	},
	{
		name: "writer",
		url: "https://writer.place/",
	},
	{
		name: "nebula",
		url: "https://nebula.calebguy.com/",
	},
	{
		name: "bloonnoise",
		url: "https://youtu.be/yKZbCIlSwHc",
	},
	{
		name: "user",
		url: "https://youtu.be/NBI_6D5yV3c",
	},
	{
		name: "decisions",
		url: "https://decisions.calebguy.com/",
	},
	{
		name: "slurpy",
		url: "https://youtu.be/ilZHbuH81FQ?si=Fh8OcVpKKVWPpvnK",
	},
	{
		name: "wordplay",
		url: "https://wordplay.calebguy.com/",
	},
	{
		name: "painthead",
		url: "https://painthead.calebguy.com/",
	},
	{
		name: "understanding nothing",
		url: "https://youtu.be/buCZf7gC-sw?si=ut4EZWxmxANMOXvB",
	},
	{
		name: "I♥︎",
		url: "https://youtu.be/gwVnfZQI8EU?si=JVYg9ObFkTZK1V87",
	},
	{
		name: "space b_w me",
		url: "https://youtu.be/EiYRrbmrIYc?si=xboWuLT5JKheijqj",
	},
];

function ProjectLink({ project }: { project: Project }) {
	return (
		<a
			target="_blank"
			rel="noopener noreferrer"
			href={project.url}
			aria-label={`${project.name} (opens in a new tab)`}
			className="inline select-none font-normal hover:text-(--text-color-hover)!"
			style={{
				color: "var(--text-color)",
				fontFamily: "'Merchant Copy', monospace",
			}}
		>
			{project.name}
		</a>
	);
}

function ProjectLinks() {
	const { containerRef, textRef } = useFitText();

	return (
		<main id="content" ref={containerRef} className="project-viewport">
			<div ref={textRef} className="project-text">
				{projects.map((project, index) => (
					<Fragment key={project.name}>
						{index > 0 && <><span aria-hidden="true">,</span><wbr /></>}
						<ProjectLink project={project} />
					</Fragment>
				))}
			</div>
		</main>
	);
}

const socialLinks = [
	{ name: "gh", label: "GitHub", url: "https://github.com/calebguy" },
	{ name: "gram", label: "Instagram", url: "https://www.instagram.com/caleb__guy/" },
	{ name: "x", label: "X", url: "https://x.com/caleb__guy" },
];

function SocialLinks() {
	return (
		<nav
			aria-label="Social links"
			className="flex items-center text-xl md:text-2xl leading-snug"
			style={{
				color: "var(--text-color)",
			}}
		>
			{socialLinks.map((link, index) => (
				<Fragment key={link.name}>
					{index > 0 && <span aria-hidden="true">,</span>}
					<a
						href={link.url}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`${link.label} (opens in a new tab)`}
						className="inline-flex min-h-11 items-center hover:text-(--text-color-hover)! focus-visible:outline-2 focus-visible:outline-offset-4"
					>
						{link.name}
					</a>
				</Fragment>
			))}
		</nav>
	);
}

export default function App() {
	return (
		<ColorBackground>
			<div className="portfolio-layout">
				<ProjectLinks />
				<SocialLinks />
			</div>
		</ColorBackground>
	);
}
