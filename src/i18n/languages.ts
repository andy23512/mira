export type Language = 'en' | 'zh-TW' | 'jp';

export const DEFAULT_LANGUAGE: Language = 'en';

/** `name` is shown in the language's own script, so it can be found from any language. */
export const LANGUAGES: { id: Language; name: string }[] = [
	{ id: 'en', name: 'English' },
	{ id: 'zh-TW', name: '繁體中文' },
	{ id: 'jp', name: '日本語' },
];

/** The `<html lang>` value for each UI language (the UI code `jp` is not a BCP 47 tag). */
export const HTML_LANG: Record<Language, string> = {
	en: 'en',
	'zh-TW': 'zh-TW',
	jp: 'ja',
};

export const STORAGE_KEY = 'mira.language';

export function isLanguage(value: unknown): value is Language {
	return LANGUAGES.some((language) => language.id === value);
}

/** Maps browser languages such as "ja-JP" or "zh-Hant-TW" to a supported language. */
export function detectLanguage(browserLanguages: readonly string[]): Language {
	for (const tag of browserLanguages) {
		const lower = tag.toLowerCase();
		if (lower === 'ja' || lower.startsWith('ja-')) return 'jp';
		if (lower === 'zh' || lower.startsWith('zh-')) {
			// Simplified Chinese is not offered; fall back to English for it.
			return /^zh-(cn|sg|hans)/.test(lower) ? 'en' : 'zh-TW';
		}
		if (lower === 'en' || lower.startsWith('en-')) return 'en';
	}
	return DEFAULT_LANGUAGE;
}

/** A whole number with the digit grouping of the UI language, e.g. 12,345. */
export function formatCount(language: Language, value: number): string {
	return value.toLocaleString(HTML_LANG[language]);
}
