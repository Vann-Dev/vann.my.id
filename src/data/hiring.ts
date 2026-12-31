export interface HiringFact {
	label: string;
	value: string;
}

export interface HiringFaq {
	question: string;
	answer: string;
}

export const CV_URL = 'https://cv.vann.my.id';
export const CV_PDF_URL =
	'https://cv.vann.my.id/api/resumes/vann-dev/cv-desember-2026/pdf?download';
export const HIRING_EMAIL = 'me@vann.my.id';
export const HIRING_EMAIL_HREF = `mailto:${HIRING_EMAIL}?subject=${encodeURIComponent(
	'Full-time Software Engineer (Fullstack) role — Stevan Vincent',
)}`;

export const hiring = {
	role: 'Software Engineer (Fullstack)',
	availability: 'Open to full-time roles',
	email: HIRING_EMAIL,
	emailHref: HIRING_EMAIL_HREF,
	cvUrl: CV_URL,
	cvPdfUrl: CV_PDF_URL,
	facts: [
		{ label: 'Role', value: 'Software Engineer (Fullstack)' },
		{ label: 'Work mode', value: 'Onsite Jakarta / Tangerang · Hybrid Jakarta · Remote Indonesia' },
		{ label: 'Based in', value: 'BSD, Tangerang Selatan, Indonesia (GMT+7)' },
		{ label: 'Availability', value: 'Open to full-time offers' },
	] as HiringFact[],
	faq: [
		{
			question: 'What role is Stevan looking for?',
			answer:
				'Full-time Software Engineer (Fullstack) roles, with frontend depth in React and TypeScript and backend experience in Go, Laravel and Node.js.',
		},
		{
			question: 'Which work arrangements are available?',
			answer:
				'Onsite in Jakarta or Tangerang, hybrid in Jakarta, or remote from Tangerang Selatan, Indonesia.',
		},
		{
			question: 'Where is Stevan based?',
			answer: 'BSD, Tangerang Selatan, Indonesia (GMT+7).',
		},
		{
			question: "How can I get Stevan's CV?",
			answer: `Download the PDF from cv.vann.my.id, or email ${HIRING_EMAIL}.`,
		},
	] as HiringFaq[],
};
