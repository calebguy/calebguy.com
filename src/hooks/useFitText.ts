import { useLayoutEffect, useRef } from "react";

const MIN_FONT_SIZE_REM = 1.5;
const FONT_SIZE_PRECISION_PX = 0.25;

function fitText(container: HTMLElement, text: HTMLElement) {
	const { width, height } = container.getBoundingClientRect();
	if (width === 0 || height === 0) return;

	const rootFontSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
	const minimumSize = MIN_FONT_SIZE_REM * rootFontSize;
	let lower = minimumSize;
	let upper = Math.max(minimumSize, width, height);
	let bestSize = minimumSize;

	while (upper - lower > FONT_SIZE_PRECISION_PX) {
		const candidate = (lower + upper) / 2;
		text.style.fontSize = `${candidate}px`;
		const fits = text.getBoundingClientRect().height <= container.clientHeight
			&& text.scrollWidth <= container.clientWidth;

		if (fits) {
			bestSize = candidate;
			lower = candidate;
		} else {
			upper = candidate;
		}
	}

	text.style.fontSize = `${bestSize}px`;
}

export function useFitText() {
	const containerRef = useRef<HTMLDivElement>(null);
	const textRef = useRef<HTMLDivElement>(null);

	useLayoutEffect(() => {
		const container = containerRef.current;
		const text = textRef.current;
		if (!container || !text) return;

		let disposed = false;
		const resize = () => {
			if (!disposed) fitText(container, text);
		};
		const resizeObserver = new ResizeObserver(resize);
		resizeObserver.observe(container);
		const contentObserver = new MutationObserver(resize);
		contentObserver.observe(text, { childList: true, characterData: true, subtree: true });
		document.fonts.addEventListener("loadingdone", resize);
		void document.fonts.ready.then(resize);
		resize();

		return () => {
			disposed = true;
			resizeObserver.disconnect();
			contentObserver.disconnect();
			document.fonts.removeEventListener("loadingdone", resize);
		};
	}, []);

	return { containerRef, textRef };
}
