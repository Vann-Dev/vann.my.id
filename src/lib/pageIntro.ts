export const PAGE_INTRO_DONE_EVENT = 'page:intro-done';

export function whenPageIntroDone(): Promise<void> {
	if (document.documentElement.dataset.pageIntro === 'done') return Promise.resolve();
	if (!document.querySelector('#page-loader')) return Promise.resolve();

	return new Promise((resolve) => {
		document.addEventListener(PAGE_INTRO_DONE_EVENT, () => resolve(), { once: true });
	});
}
