import { Fragment } from "react";
import ColorBackground from "./components/ColorBackground";

const socialLinks = [
	{ name: "gh", label: "GitHub", url: "https://github.com/calebguy" },
	{ name: "ig", label: "Instagram", url: "https://www.instagram.com/caleb__guy/" },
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
				<SocialLinks />
			</div>
		</ColorBackground>
	);
}
