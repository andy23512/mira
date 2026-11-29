import type { Language } from './languages.ts';
import en from './messages/en.ts';
import ja from './messages/ja.ts';
import zhTw from './messages/zh-TW.ts';

/**
 * Every piece of text the page shows. A message that carries numbers or names is a
 * function, so each language can order the words and handle plurals its own way.
 * A message marked "rich" may contain `<a>`, `<code>` and `<em>` tags, which `<Rich>`
 * turns into elements. Counts arrive already formatted as strings.
 */
export interface Messages {
	pageTitle: string;
	pageDescription: string;
	languageLabel: string;

	lead: (records: string) => string;
	deviceLabel: string;
	deviceOption: (name: string, records: string) => string;
	fitNote: (from: number, to: number) => string;
	showAllRecords: (records: string) => string;
	beyondFit: (day: number, lastDay: number, seriesName: string) => string;
	latestRecordLabel: (seriesName: string, day: number) => string;
	wpmLabel: (day: number, median: string) => string;

	/** The rank on its own, as in a stat tile or a table cell: "38th". */
	percentileShort: (percentile: number) => string;
	/** The rank inside a sentence or a tooltip: "38th percentile". */
	percentileFull: (percentile: number) => string;
	aboveP90: string;
	belowP10: string;

	curvesTitle: (seriesName: string) => string;
	bandOuter: string;
	bandInner: string;
	median: string;
	everyRecord: string;
	yourRecords: string;
	/** Rich: the formula sits in `<code>`. */
	modelNote: (records: string) => string;
	/** The name of each milestone speed, keyed by wpm. */
	milestoneLabels: Record<number, string>;
	/** What each milestone speed is, as a clause after "N wpm is …". */
	milestoneDescriptions: Record<number, string>;
	milestoneLegend: (wpm: number, label: string) => string;
	/** Rich: the link text sits in `<a>`; `items` is the joined milestoneItem list. */
	milestoneNote: (items: string) => string;
	milestoneItem: (wpm: number, description: string) => string;
	milestoneSeparator: string;
	/** The section about these speeds in the blog edition that matches the language. */
	milestoneNoteUrl: string;

	chartDay: (day: number) => string;
	chartYou: string;
	chartDenseMark: string;
	chartXAxis: string;
	chartYAxis: string;
	chartAria: (seriesName: string) => string;
	chartAriaRecords: (records: string) => string;

	tableTitle: string;
	tableCaption: (seriesName: string, from: number, to: number) => string;
	tableDay: string;
	tableYours: string;
	tableYourPercentile: string;
	tableYouRow: (day: number) => string;
	tableOutsideFit: string;

	forecastAllCleared: string;
	forecastBeyond: (lastDay: number, seriesName: string) => string;
	forecastIntro: (seriesName: string, percentile: number) => string;
	forecastItem: (wpm: number, label: string, day: number) => string;

	recordsTitle: string;
	recordsNote: string;
	exportRecords: string;
	importRecords: string;
	importNotMira: string;
	confirmReplace: string;
	startDate: string;
	dateColumn: string;
	recordDate: string;
	wpmColumn: string;
	remove: string;
	addRecord: string;
	pasteRows: string;
	cancelPaste: string;
	pasteLabel: string;
	addRows: string;
	pasteEmpty: string;
	pasteUnreadable: (skipped: number) => string;
	pasteAdded: (added: number, skipped: number) => string;

	readSummary: string;
	/** Rich: `<em>` around "records" and "people". */
	readOneRecord: string;
	/** Rich: `<code>` around the series name. */
	readCombined: (combined: string, records: string) => string;
	readThinTail: (seriesName: string, denseTo: number, lastDay: number) => string;
	readLeftOut: string;
	/** Rich: `<a>` around the link to the source code. */
	footer: (date: string) => string;
}

export const MESSAGES: Record<Language, Messages> = {
	en,
	'zh-TW': zhTw,
	ja,
};
