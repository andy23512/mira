import { Fragment } from 'react';
import { parseRich } from './rich.ts';

interface Props {
	text: string;
	/** Where an `<a>` in the text points. */
	href?: string;
}

/** Renders a message that carries `<a>`, `<code>` and `<em>` tags. */
export function Rich({ text, href }: Props) {
	return (
		<>
			{parseRich(text).map((part, index) => {
				if (typeof part === 'string') return <Fragment key={index}>{part}</Fragment>;
				if (part.tag === 'code') return <code key={index}>{part.text}</code>;
				if (part.tag === 'em') return <em key={index}>{part.text}</em>;
				return (
					<a key={index} href={href} target="_blank" rel="noopener">
						{part.text}
					</a>
				);
			})}
		</>
	);
}
