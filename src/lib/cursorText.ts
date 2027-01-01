import { gsap } from 'gsap';
import { whenPageIntroDone } from './pageIntro';

const RADIUS = 160;
const PULL = 0.18;
const MAX_SHIFT = 14;
const MOVE_DURATION = 0.45;

const INTERACTIVE_SELECTOR = 'a, button, [role="button"]';
const BLOCK_GROUP_SELECTOR =
	'p, h1, h2, h3, h4, li, dt, dd, blockquote, figcaption, nav, header, footer, article, section, div';
const SKIP_SELECTOR = [
	'script',
	'style',
	'noscript',
	'svg',
	'canvas',
	'template',
	'pre',
	'code',
	'.sr-only',
	'.arrow',
	'.menu-arrow',
	'.link-line',
	'sup',
	'[data-approach-statement]',
	'[data-hero-name]',
	'[data-cursor-text-word]',
	'[data-cursor-text-skip]',
].join(',');

interface CursorGroup {
	el: HTMLElement;
	measured: boolean;
	movers: CursorMover[];
}

interface CursorMover {
	el: HTMLElement;
	group: CursorGroup;
	offsetX: number;
	offsetY: number;
	active: boolean;
	toX: (value: number) => void;
	toY: (value: number) => void;
}

let cleanupCurrent: (() => void) | null = null;

export function cleanupCursorText() {
	cleanupCurrent?.();
	cleanupCurrent = null;
}

export function initCursorText(reduceMotion: boolean) {
	cleanupCurrent?.();
	cleanupCurrent = null;

	if (reduceMotion) return;

	const page = document.querySelector<HTMLElement>('#page-content');
	const menu = document.querySelector<HTMLElement>('#mobile-menu');
	if (!page && !menu) return;

	const groups = new Map<HTMLElement, CursorGroup>();
	const controller = new AbortController();
	let active = true;
	let frame = 0;
	let pointerX = 0;
	let pointerY = 0;
	let pointerInside = false;

	const getGroup = (el: HTMLElement) => {
		const existing = groups.get(el);
		if (existing) return existing;

		const group: CursorGroup = { el, measured: false, movers: [] };
		groups.set(el, group);
		return group;
	};

	const groupFor = (el: HTMLElement, allowSelf = true) => {
		const base = allowSelf ? el : (el.parentElement ?? el);
		return base.closest<HTMLElement>(BLOCK_GROUP_SELECTOR) ?? base;
	};

	const addMover = (groupEl: HTMLElement, el: HTMLElement) => {
		const group = getGroup(groupEl);
		if (group.movers.some((mover) => mover.el === el)) return;

		group.movers.push({
			el,
			group,
			offsetX: 0,
			offsetY: 0,
			active: false,
			toX: gsap.quickTo(el, 'x', { duration: MOVE_DURATION, ease: 'power3.out' }),
			toY: gsap.quickTo(el, 'y', { duration: MOVE_DURATION, ease: 'power3.out' }),
		});
		group.measured = false;
	};

	const resetGroup = (group: CursorGroup, immediate = false) => {
		for (const mover of group.movers) {
			if (!mover.active) continue;
			mover.active = false;

			if (immediate) gsap.set(mover.el, { x: 0, y: 0 });
			else {
				mover.toX(0);
				mover.toY(0);
			}
		}
	};

	const resetAll = (immediate = false) => {
		for (const group of groups.values()) resetGroup(group, immediate);
	};

	const removeMover = (el: HTMLElement) => {
		for (const group of groups.values()) {
			const index = group.movers.findIndex((mover) => mover.el === el);
			if (index === -1) continue;

			const [mover] = group.movers.splice(index, 1);
			mover.active = false;
			gsap.killTweensOf(el, 'x,y');
			gsap.set(el, { x: 0, y: 0 });

			if (group.movers.length === 0) groups.delete(group.el);
			return;
		}
	};

	const markDirty = () => {
		if (!active) return;

		for (const group of groups.values()) {
			group.measured = false;

			for (const mover of group.movers) {
				mover.active = false;
				gsap.set(mover.el, { x: 0, y: 0 });
			}
		}
	};

	const measureGroup = (group: CursorGroup, groupRect: DOMRect) => {
		for (const mover of group.movers) {
			const rect = mover.el.getBoundingClientRect();

			mover.offsetX = rect.left + rect.width / 2 - groupRect.left;
			mover.offsetY = rect.top + rect.height / 2 - groupRect.top;
		}

		group.measured = true;
	};

	const update = () => {
		frame = 0;
		if (!active || !pointerInside) return;

		for (const group of groups.values()) {
			if (group.movers.length === 0) continue;

			const rect = group.el.getBoundingClientRect();
			if (rect.width === 0 || rect.height === 0) {
				resetGroup(group);
				continue;
			}

			if (!group.measured) measureGroup(group, rect);

			if (
				pointerX < rect.left - RADIUS ||
				pointerX > rect.right + RADIUS ||
				pointerY < rect.top - RADIUS ||
				pointerY > rect.bottom + RADIUS
			) {
				resetGroup(group);
				continue;
			}

			for (const mover of group.movers) {
				const centerX = rect.left + mover.offsetX;
				const centerY = rect.top + mover.offsetY;
				const dx = pointerX - centerX;
				const dy = pointerY - centerY;
				const distance = Math.hypot(dx, dy);

				if (distance > RADIUS) {
					if (mover.active) {
						mover.active = false;
						mover.toX(0);
						mover.toY(0);
					}
					continue;
				}

				const falloff = 1 - distance / RADIUS;
				const strength = falloff * falloff * PULL;

				mover.active = true;
				mover.toX(gsap.utils.clamp(-MAX_SHIFT, MAX_SHIFT, dx * strength));
				mover.toY(gsap.utils.clamp(-MAX_SHIFT, MAX_SHIFT, dy * strength));
			}
		}
	};

	const onPointerMove = (event: PointerEvent) => {
		if (event.pointerType === 'touch') return;

		pointerX = event.clientX;
		pointerY = event.clientY;
		pointerInside = true;

		if (!frame) frame = window.requestAnimationFrame(update);
	};

	const onPointerLeave = () => {
		pointerInside = false;
		resetAll();
	};

	const isSkipped = (el: HTMLElement, root: HTMLElement) => {
		if (el.closest(SKIP_SELECTOR)) return true;
		if (el.closest('input, textarea, select')) return true;

		const hiddenAncestor = el.closest<HTMLElement>('[aria-hidden="true"]');
		if (hiddenAncestor && hiddenAncestor !== root) return true;

		return false;
	};

	const wrapTextNode = (textNode: Text, root: HTMLElement) => {
		const parent = textNode.parentElement;
		if (!parent || isSkipped(parent, root)) return;
		if (parent.closest(INTERACTIVE_SELECTOR)) return;
		if (parent.closest('[data-work-list]')) return;

		const value = textNode.nodeValue ?? '';
		if (!/\S/.test(value)) return;

		const groupEl = groupFor(parent);
		const parts = value.split(/(\s+)/);
		const fragment = document.createDocumentFragment();
		let wrapped = false;

		for (const part of parts) {
			if (!part) continue;

			if (/^\s+$/.test(part)) {
				fragment.appendChild(document.createTextNode(part));
				continue;
			}

			const word = document.createElement('span');
			word.className = 'inline-block whitespace-nowrap';
			word.dataset.cursorTextWord = '';
			word.textContent = part;
			fragment.appendChild(word);
			addMover(groupEl, word);
			wrapped = true;
		}

		if (wrapped) textNode.replaceWith(fragment);
	};

	const processRoot = (root: HTMLElement) => {
		if (root.dataset.cursorTextReady === 'true') return;
		root.dataset.cursorTextReady = 'true';

		root.querySelectorAll<HTMLElement>(INTERACTIVE_SELECTOR).forEach((el) => {
			if (!el.textContent?.trim()) return;
			if (isSkipped(el, root)) return;

			addMover(groupFor(el, false), el);
		});

		const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
		const textNodes: Text[] = [];
		let node = walker.nextNode();

		while (node) {
			textNodes.push(node as Text);
			node = walker.nextNode();
		}

		for (const textNode of textNodes) wrapTextNode(textNode, root);
	};

	const rootList = [page, menu].filter((root): root is HTMLElement => Boolean(root));
	for (const root of rootList) processRoot(root);

	if (page) {
		const heroName = page.querySelector<HTMLElement>('[data-hero-name]');

		if (heroName && heroName.dataset.cursorTextReady !== 'true') {
			heroName.dataset.cursorTextReady = 'true';
			const groupEl = groupFor(heroName);

			heroName.querySelectorAll<HTMLElement>('[data-hero-letter]').forEach((letter) => {
				addMover(groupEl, letter);
			});
		}
	}

	window.addEventListener('pointermove', onPointerMove, {
		passive: true,
		signal: controller.signal,
	});
	window.addEventListener('blur', onPointerLeave, { signal: controller.signal });
	document.addEventListener('pointerleave', onPointerLeave, { signal: controller.signal });
	document.documentElement.addEventListener('pointerleave', onPointerLeave, { signal: controller.signal });
	window.addEventListener(
		'cursor-text:remove',
		(event) => {
			const detail = (event as CustomEvent<{ el?: HTMLElement }>).detail;
			if (detail?.el) removeMover(detail.el);
		},
		{ signal: controller.signal },
	);
	window.addEventListener('cursor-text:refresh', markDirty, { signal: controller.signal });
	window.addEventListener('resize', markDirty, { signal: controller.signal });

	whenPageIntroDone().then(markDirty);
	document.fonts.ready.then(markDirty).catch(() => {});

	cleanupCurrent = () => {
		active = false;
		if (frame) window.cancelAnimationFrame(frame);
		controller.abort();
		resetAll(true);
		groups.clear();
	};
}
