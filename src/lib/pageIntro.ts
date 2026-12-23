export const PAGE_INTRO_DONE_EVENT = 'page:intro-done';

let pageIntroDone = false;

export function markPageIntroDone() {
	pageIntroDone = true;
	document.documentElement.dataset.pageIntro = 'done';
	document.dispatchEvent(new CustomEvent(PAGE_INTRO_DONE_EVENT));
}

export function whenPageIntroDone(): Promise<void> {
	if (pageIntroDone) return Promise.resolve();

	return new Promise((resolve) => {
		document.addEventListener(PAGE_INTRO_DONE_EVENT, () => resolve(), { once: true });
	});
}
