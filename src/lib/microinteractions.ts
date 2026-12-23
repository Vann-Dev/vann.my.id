import { gsap } from 'gsap';

export function initMicrointeractions(reduceMotion: boolean) {
	document.querySelectorAll<HTMLElement>('[data-link-underline]').forEach((link) => {
		gsap.set(link, { textDecorationThickness: '1px', textUnderlineOffset: '0.18em' });

		const enter = () =>
			gsap.to(link, {
				textDecorationThickness: '2px',
				textUnderlineOffset: '0.3em',
				duration: reduceMotion ? 0 : 0.22,
				ease: 'power2.out',
				overwrite: true,
			});
		const leave = () =>
			gsap.to(link, {
				textDecorationThickness: '1px',
				textUnderlineOffset: '0.18em',
				duration: reduceMotion ? 0 : 0.28,
				ease: 'power2.out',
				overwrite: true,
			});

		link.addEventListener('pointerenter', enter);
		link.addEventListener('pointerleave', leave);
		link.addEventListener('focusin', enter);
		link.addEventListener('focusout', leave);
	});

	document.querySelectorAll<HTMLElement>('[data-media-hover]').forEach((figure) => {
		const media = figure.querySelector<HTMLElement>('img');
		if (!media) return;

		gsap.set(media, { scale: 1 });

		const enter = () =>
			gsap.to(media, {
				scale: 1.035,
				duration: reduceMotion ? 0 : 0.7,
				ease: 'power3.out',
				overwrite: true,
			});
		const leave = () =>
			gsap.to(media, {
				scale: 1,
				duration: reduceMotion ? 0 : 0.55,
				ease: 'power3.out',
				overwrite: true,
			});

		figure.addEventListener('pointerenter', enter);
		figure.addEventListener('pointerleave', leave);
	});

	document.querySelectorAll<HTMLElement>('[data-hover-scale]').forEach((element) => {
		const scale = Number(element.dataset.hoverScale) || 1.05;

		gsap.set(element, { scale: 1 });

		const enter = () =>
			gsap.to(element, {
				scale,
				duration: reduceMotion ? 0 : 0.35,
				ease: 'power2.out',
				overwrite: true,
			});
		const leave = () =>
			gsap.to(element, {
				scale: 1,
				duration: reduceMotion ? 0 : 0.3,
				ease: 'power2.out',
				overwrite: true,
			});

		element.addEventListener('pointerenter', enter);
		element.addEventListener('pointerleave', leave);
	});
}
