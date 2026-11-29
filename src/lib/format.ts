import type { Messages } from '../i18n/messages.ts';
import type { Placement } from './curves.ts';

/** 1st, 2nd, 3rd, 4th … 11th, 21st. The English wording of a percentile. */
export function ordinal(value: number) {
	const rounded = Math.round(value);
	const teen = rounded % 100 >= 11 && rounded % 100 <= 13;
	const suffix = teen ? 'th' : (['th', 'st', 'nd', 'rd'][rounded % 10] ?? 'th');
	return `${rounded}${suffix}`;
}

/**
 * Outside the fitted p10-p90 span there is no percentile to name, only a bound.
 * `full` is the form that follows other text ("38th percentile") rather than standing alone.
 */
export function rankLabel(messages: Messages, placed: Placement, full = false) {
	if (placed.percentile !== null) {
		return full ? messages.percentileFull(placed.percentile) : messages.percentileShort(placed.percentile);
	}
	if (placed.beyond === 'above') return messages.aboveP90;
	if (placed.beyond === 'below') return messages.belowP10;
	return '—';
}
