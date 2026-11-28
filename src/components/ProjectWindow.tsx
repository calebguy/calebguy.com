import { type PointerEvent, useEffect, useRef } from "react";
import GrainOverlay from "./GrainOverlay";

interface ProjectWindowProps {
	project: { name: string; url: string; description: string; year: number; previewVideo?: string };
	onClose: () => void;
}

const WINDOW_MARGIN = 12;
const MOBILE_BREAKPOINT = 768;

export default function ProjectWindow({ project, onClose }: ProjectWindowProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const dragRef = useRef<{ pointerId: number; offsetX: number; offsetY: number } | null>(null);
	const url = new URL(project.url);
	const videoId = url.hostname === "youtu.be" ? url.pathname.slice(1) : null;
	const embedUrl = videoId
		? `https://www.youtube-nocookie.com/embed/${videoId}?playsinline=1&rel=0`
		: project.url;

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;
		const previouslyFocused = document.activeElement;
		const previousOverflow = document.body.style.overflow;
		dialog.showModal();
		document.body.style.overflow = "hidden";

		function resetPosition() {
			if (!dialog) return;
			dialog.style.left = "";
			dialog.style.top = "";
			dialog.style.margin = "";
		}

		window.addEventListener("resize", resetPosition);
		return () => {
			window.removeEventListener("resize", resetPosition);
			dialog.close();
			document.body.style.overflow = previousOverflow;
			if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
		};
	}, []);

	function startDrag(event: PointerEvent<HTMLElement>) {
		if (!event.isPrimary || event.button !== 0 || window.innerWidth < MOBILE_BREAKPOINT) return;
		if ((event.target as HTMLElement).closest("button, a")) return;
		const dialog = dialogRef.current;
		if (!dialog) return;
		const bounds = dialog.getBoundingClientRect();
		dragRef.current = {
			pointerId: event.pointerId,
			offsetX: event.clientX - bounds.left,
			offsetY: event.clientY - bounds.top,
		};
		event.currentTarget.setPointerCapture(event.pointerId);
		dialog.dataset.dragging = "true";
	}

	function moveDrag(event: PointerEvent<HTMLElement>) {
		event.stopPropagation();
		const drag = dragRef.current;
		const dialog = dialogRef.current;
		if (!drag || !dialog || event.pointerId !== drag.pointerId) return;
		const left = Math.max(WINDOW_MARGIN, Math.min(event.clientX - drag.offsetX, window.innerWidth - dialog.offsetWidth - WINDOW_MARGIN));
		const top = Math.max(WINDOW_MARGIN, Math.min(event.clientY - drag.offsetY, window.innerHeight - dialog.offsetHeight - WINDOW_MARGIN));
		dialog.style.margin = "0";
		dialog.style.left = `${left}px`;
		dialog.style.top = `${top}px`;
	}

	function endDrag(event: PointerEvent<HTMLElement>) {
		if (event.pointerId !== dragRef.current?.pointerId) return;
		dragRef.current = null;
		if (dialogRef.current) delete dialogRef.current.dataset.dragging;
		if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
	}

	return (
		<dialog
			ref={dialogRef}
			className={`project-window${videoId || project.previewVideo ? " project-window--video" : ""}`}
			aria-label={project.name}
			onCancel={(event) => { event.preventDefault(); onClose(); }}
			onPointerMove={(event) => event.stopPropagation()}
		>
			<div className="project-window__texture" aria-hidden="true">
				<GrainOverlay pointerPosition={null} resizeMode="element" grainScale={14} grainIntensity={0.38} className="absolute inset-0 h-full w-full pointer-events-none mix-blend-overlay" />
			</div>
			<header className="project-window__titlebar" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}>
				<button type="button" className="project-window__close" aria-label={`Close ${project.name}`} onClick={onClose} autoFocus>×</button>
			</header>
			<div className="project-window__content">
				{project.previewVideo ? (
					<video src={project.previewVideo} controls playsInline preload="metadata" aria-label={`${project.name} preview`} />
				) : <iframe
					src={embedUrl}
					title={`${project.name} ${videoId ? "video" : "website"}`}
					allow="autoplay; encrypted-media; picture-in-picture; fullscreen; camera; microphone"
					allowFullScreen
					referrerPolicy="strict-origin-when-cross-origin"
					sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads allow-presentation"
				/>}
			</div>
		</dialog>
	);
}
