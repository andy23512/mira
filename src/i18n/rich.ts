export type RichTag = 'a' | 'code' | 'em';

export type RichPart = string | { tag: RichTag; text: string };

const RICH = /<(a|code|em)>(.*?)<\/\1>/gs;

/**
 * Splits a message written with `<a>…</a>`, `<code>…</code>` and `<em>…</em>` into plain
 * text and tagged parts. Only these three tags are recognised and they cannot nest, so a
 * message can carry a link or some emphasis without translators touching any markup.
 */
export function parseRich(text: string): RichPart[] {
	const parts: RichPart[] = [];
	let last = 0;
	for (const match of text.matchAll(RICH)) {
		if (match.index > last) parts.push(text.slice(last, match.index));
		parts.push({ tag: match[1] as RichTag, text: match[2] });
		last = match.index + match[0].length;
	}
	if (last < text.length) parts.push(text.slice(last));
	return parts;
}
