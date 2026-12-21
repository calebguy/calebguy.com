import { preconnect } from "react-dom";

export function getProjectEmbed(projectUrl: string) {
	const url = new URL(projectUrl);
	const videoId = url.hostname === "youtu.be" ? url.pathname.slice(1) : null;
	return {
		videoId,
		src: videoId
			? `https://www.youtube-nocookie.com/embed/${videoId}?playsinline=1&rel=0`
			: projectUrl,
	};
}

export function prepareProjectConnection(projectUrl: string) {
	const { src } = getProjectEmbed(projectUrl);
	preconnect(new URL(src).origin);
}
