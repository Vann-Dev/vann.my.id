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

		gsap.set(media, { scale: 1, x: 0, y: 0 });
		const toX = gsap.quickTo(media, 'x', {
			duration: reduceMotion ? 0 : 0.5,
			ease: 'power3.out',
		});
		const toY = gsap.quickTo(media, 'y', {
			duration: reduceMotion ? 0 : 0.5,
			ease: 'power3.out',
		});

		const enter = () =>
			gsap.to(media, {
				scale: 1.035,
				duration: reduceMotion ? 0 : 0.7,
				ease: 'power3.out',
				overwrite: 'auto',
			});

		const leave = () => {
			toX(0);
			toY(0);
			gsap.to(media, {
				scale: 1,
				duration: reduceMotion ? 0 : 0.55,
				ease: 'power3.out',
				overwrite: 'auto',
			});
		};

		const follow = (event: PointerEvent) => {
			if (reduceMotion || event.pointerType === 'touch') return;

			const rect = figure.getBoundingClientRect();
			if (rect.width === 0 || rect.height === 0) return;

			const normalizedX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
			const normalizedY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
			const maxShiftX = Math.min(12, rect.width * 0.014);
			const maxShiftY = Math.min(12, rect.height * 0.014);

			toX(gsap.utils.clamp(-maxShiftX, maxShiftX, normalizedX * maxShiftX));
			toY(gsap.utils.clamp(-maxShiftY, maxShiftY, normalizedY * maxShiftY));
		};

		figure.addEventListener('pointerenter', enter);
		figure.addEventListener('pointerleave', leave);
		figure.addEventListener('pointermove', follow, { passive: true });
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

	document.querySelectorAll<HTMLElement>('[data-next-link]').forEach((link) => {
		const fill = link.querySelector<HTMLElement>('[data-next-fill]');
		const copy = link.querySelector<HTMLElement>('[data-next-copy]');
		if (!fill || !copy) return;

		gsap.set(fill, { scaleY: 0 });

		const hoverIn = () => {
			gsap.to(fill, {
				scaleY: 1,
				opacity: 1,
				duration: reduceMotion ? 0 : 0.38,
				ease: 'power3.out',
				overwrite: true,
			});
			gsap.to(copy, {
				x: 6,
				duration: reduceMotion ? 0 : 0.38,
				ease: 'power3.out',
				overwrite: true,
			});
		};
		const hoverOut = () => {
			gsap.to(fill, {
				scaleY: 0,
				opacity: 0,
				duration: reduceMotion ? 0 : 0.3,
				ease: 'power2.out',
				overwrite: true,
			});
			gsap.to(copy, {
				x: 0,
				duration: reduceMotion ? 0 : 0.3,
				ease: 'power2.out',
				overwrite: true,
			});
		};

		link.addEventListener('pointerenter', hoverIn);
		link.addEventListener('pointerleave', hoverOut);
		link.addEventListener('focusin', hoverIn);
		link.addEventListener('focusout', hoverOut);
	});
}
