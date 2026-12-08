import { marked } from 'marked';
import markedKatex from 'marked-katex-extension';
import DOMPurify from 'dompurify';

marked.use(
	markedKatex({
		throwOnError: false,
		nonStandard: true
	})
);

marked.setOptions({
	breaks: true,
	gfm: true
});

function normalizeLatexDelimiters(text: string): string {
	return text
		.replace(/\\\[([\s\S]*?)\\\]/g, (_match, expr: string) => `$$${expr}$$`)
		.replace(/\\\(([\s\S]*?)\\\)/g, (_match, expr: string) => `$${expr}$`);
}

export function renderMarkdown(markdownText: string): string {
	const normalized = normalizeLatexDelimiters(markdownText);
	const rawHtml = marked.parse(normalized, { async: false });
	if (typeof window === 'undefined') {
		return rawHtml;
	}
	return DOMPurify.sanitize(rawHtml);
}
