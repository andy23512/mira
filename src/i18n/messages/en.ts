import { ordinal } from '../../lib/format.ts';
import type { Messages } from '../messages.ts';

const plural = (count: number, one: string, many: string) => (count === 1 ? one : many);

const en: Messages = {
	pageTitle: 'Mira — CharaChorder learning-curve percentiles',
	pageDescription:
		'An unofficial explorer for the percentile learning curves of CharaChorder devices.',
	languageLabel: 'Language',

	lead: (records) =>
		`Where a CharaChorder typing speed sits among everyone else's, at the same point in their practice. Percentile learning curves fitted to ${records} shared records.`,
	deviceLabel: 'Device',
	deviceOption: (name, records) => `${name} (${records} records)`,
	fitNote: (from, to) => `Days ${from}–${to} were fitted; no band is drawn past them.`,
	showAllRecords: (records) => `Show all ${records} records`,
	beyondFit: (day, lastDay, seriesName) =>
		`Your latest record lands on day ${day}, past day ${lastDay} — the last day ${seriesName} has any record for. There is nothing to compare it against, so no percentile is named for it here or in the table.`,
	latestRecordLabel: (seriesName, day) => `your latest record on ${seriesName}, at day ${day}`,
	wpmLabel: (day, median) => `words per minute · median at day ${day} is ${median}`,

	percentileShort: (percentile) => ordinal(percentile),
	percentileFull: (percentile) => `${ordinal(percentile)} percentile`,
	aboveP90: 'above p90',
	belowP10: 'below p10',

	curvesTitle: (seriesName) => `${seriesName} learning curve percentiles`,
	bandOuter: '10th–90th percentile',
	bandInner: '25th–75th percentile',
	median: 'Median (50th)',
	everyRecord: 'Every record',
	yourRecords: 'Your records',
	modelNote: (records) =>
		`Each curve is <code>wpm = a · days^b</code>, fitted to the ${records} records for this device by minimising pinball loss on log(wpm) — a quantile regression, so the 90th-percentile curve really is the 90th percentile of records at every day, not a shifted average.`,
	milestoneLabels: {
		40: 'Average typist',
		60: 'Professional typist',
		100: 'Top 1% typist',
		150: 'Speed of sound',
		250: 'Speed of thought',
	},
	milestoneDescriptions: {
		40: 'the speed of an average typist',
		60: 'the speed of a professional typist',
		100: 'the speed of a top-1% typist',
		150: 'average human conversational speed (above it: "Supersonic")',
		250: 'average human reading speed (above it: "Hypercerebral")',
	},
	milestoneLegend: (wpm, label) => `${wpm} wpm — ${label}`,
	milestoneNote: (items) =>
		`The dashed lines mark notable typing speeds from <a>Tangent's Speed Achievement Stats</a>: ${items}.`,
	milestoneItem: (wpm, description) => `${wpm} wpm is ${description}`,
	milestoneSeparator: '; ',
	milestoneNoteUrl:
		'https://andy23512.github.io/blog/tangent-s-unofficial-charachorder-and-forge-learning-progress-statistic/#Speed-Achievement-Stats',

	chartDay: (day) => `Day ${day}`,
	chartYou: 'You',
	chartDenseMark: '← 95% of records',
	chartXAxis: 'Days since the device arrived (log scale) →',
	chartYAxis: '↑ Words per minute (log scale)',
	chartAria: (seriesName) =>
		`Percentile learning curves for ${seriesName}: words per minute against days of practice, from the 10th to the 90th percentile. The same values are in the table below. Dashed reference lines mark notable typing speeds, explained below the chart.`,
	chartAriaRecords: (records) => ` The underlying ${records} records are also plotted as dots.`,

	tableTitle: 'Table view',
	tableCaption: (seriesName, from, to) =>
		`Fitted words per minute for ${seriesName} at each percentile. Days outside ${from}–${to} are left out because the curves were not fitted there.`,
	tableDay: 'Day',
	tableYours: 'Yours',
	tableYourPercentile: 'Your percentile',
	tableYouRow: (day) => `${day} (you)`,
	tableOutsideFit: 'outside the fit',

	forecastAllCleared: 'Your latest record already clears every milestone tracked here.',
	forecastBeyond: (lastDay, seriesName) =>
		`Every milestone ahead of your pace falls past day ${lastDay}, where ${seriesName}'s curve is no longer fitted — there is nothing to name a day from.`,
	forecastIntro: (seriesName, percentile) =>
		`Carrying your latest record forward at the growth rate of ${seriesName}'s ${ordinal(percentile)} percentile:`,
	forecastItem: (wpm, label, day) => `${wpm} wpm (${label}) around day ${day}`,

	recordsTitle: 'Your records',
	recordsNote:
		'Kept in this browser only — Mira has no account and sends nothing anywhere. The start date is the day the device arrived; the spreadsheet counts that as day 0, so the first day of practice is day 1.',
	exportRecords: 'Export records',
	importRecords: 'Import records',
	importNotMira: 'That file is not a Mira records export.',
	confirmReplace: 'Replace your current records with the ones in this file?',
	startDate: 'Start date',
	dateColumn: 'Date',
	recordDate: 'Record date',
	wpmColumn: 'Words per minute',
	remove: 'Remove',
	addRecord: 'Add a record',
	pasteRows: 'Paste rows',
	cancelPaste: 'Cancel paste',
	pasteLabel: 'Paste date,wpm rows — one per line, date as YYYY-MM-DD',
	addRows: 'Add rows',
	pasteEmpty: 'Paste some rows first.',
	pasteUnreadable: (skipped) =>
		`Could not read any of the ${skipped} pasted ${plural(skipped, 'line', 'lines')}.`,
	pasteAdded: (added, skipped) =>
		`Added ${added} ${plural(added, 'record', 'records')}.` +
		(skipped > 0
			? ` Skipped ${skipped} ${plural(skipped, 'line', 'lines')} that could not be read.`
			: ''),

	readSummary: 'How to read this, and what it does not say',
	readOneRecord:
		'One record counts as one observation. The source spreadsheet holds no identity for anyone who contributed, by design, so these curves describe the distribution of <em>records</em>, not of <em>people</em>: someone who logs their speed daily weighs more than someone who logs it twice.',
	readCombined: (combined, records) =>
		`The <code>${combined}</code> series follows someone across a device change, so it takes in the two transfer datasets as well: ${records} records, more than CC1, CC2 and M4G together. Each single-device series stops at the switch and counts nothing logged after it.`,
	readThinTail: (seriesName, denseTo, lastDay) =>
		`The tail of every series is thin — 95% of ${seriesName}'s records fall on or before day ${denseTo}, out of a fitted range that runs to day ${lastDay}. The band past that mark is drawn from few records and reads far more confident than it is.`,
	readLeftOut:
		'CCL, CCX and the two transfer series are left out: they have too few records, or they start weeks in, which leaves the exponent fixed by too short a stretch of the curve to extrapolate back to day 1.',
	footer: (date) =>
		`Curves generated ${date} from Tangent's Unofficial CharaChorder and Forge Learning Progress Statistic. Unofficial — not affiliated with CharaChorder. <a>Source on GitHub</a>.`,
};

export default en;
