import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LanguageContext } from './LanguageContext.ts';
import { HTML_LANG, STORAGE_KEY, detectLanguage, formatCount, isLanguage, type Language } from './languages.ts';
import { MESSAGES } from './messages.ts';

function readStoredLanguage(): Language | null {
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		return isLanguage(stored) ? stored : null;
	} catch {
		// Storage can be blocked (private mode, strict cookie settings).
		return null;
	}
}

function initialLanguage(): Language {
	return (
		readStoredLanguage() ??
		detectLanguage(navigator.languages?.length ? navigator.languages : [navigator.language])
	);
}

function setMeta(selector: string, value: string) {
	document.querySelector(selector)?.setAttribute('content', value);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
	const [language, setLanguageState] = useState<Language>(initialLanguage);

	const setLanguage = useCallback((next: Language) => {
		setLanguageState(next);
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// The choice still applies for this visit.
		}
	}, []);

	useEffect(() => {
		const messages = MESSAGES[language];
		document.documentElement.lang = HTML_LANG[language];
		document.title = messages.pageTitle;
		setMeta('meta[name="description"]', messages.pageDescription);
		setMeta('meta[property="og:title"]', messages.pageTitle);
		setMeta('meta[property="og:description"]', messages.pageDescription);
	}, [language]);

	const value = useMemo(
		() => ({
			language,
			setLanguage,
			messages: MESSAGES[language],
			count: (count: number) => formatCount(language, count),
		}),
		[language, setLanguage],
	);
	return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
