/**
 * Notable typing speeds from Tangent's Speed Achievement Stats, drawn as reference lines
 * on the curve chart. What each one is called lives in the UI messages, keyed by speed,
 * so every language names them its own way.
 */
export interface SpeedMilestone {
	wpm: number;
}

export const SPEED_MILESTONES: SpeedMilestone[] = [
	{ wpm: 40 },
	{ wpm: 60 },
	{ wpm: 100 },
	{ wpm: 150 },
	{ wpm: 250 },
];
