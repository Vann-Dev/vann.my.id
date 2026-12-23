import { gsap } from 'gsap';

export function initActionHover(reduceMotion: boolean) {
	document.querySelectorAll<HTMLElement>('.action').forEach((action) => {
		const arrow = action.querySelector<HTMLElement>('.arrow');
		if (!arrow) return;

		const shift = action.dataset.actionDirection === 'left' ? '-0.25em' : '0.25em';

		gsap.set(arrow, { x: 0 });
		const enter = () =>
			gsap.to(arrow, { x: shift, duration: reduceMotion ? 0 : 0.3, ease: 'power2.out', overwrite: true });
		const leave = () =>
			gsap.to(arrow, { x: 0, duration: reduceMotion ? 0 : 0.3, ease: 'power2.out', overwrite: true });

		action.addEventListener('pointerenter', enter);
		action.addEventListener('pointerleave', leave);
		action.addEventListener('focusin', enter);
		action.addEventListener('focusout', leave);
	});
}
