import { createContext, useContext } from 'react';
import { DEFAULT_LANGUAGE, formatCount, type Language } from './languages.ts';
import { MESSAGES, type Messages } from './messages.ts';

export interface LanguageContextValue {
	language: Language;
	setLanguage: (language: Language) => void;
	messages: Messages;
	/** A whole number with the digit grouping of the UI language. */
	count: (value: number) => string;
}

/** Without a provider the app is English, so components can be rendered on their own. */
export const LanguageContext = createContext<LanguageContextValue>({
	language: DEFAULT_LANGUAGE,
	setLanguage: () => {},
	messages: MESSAGES[DEFAULT_LANGUAGE],
	count: (value) => formatCount(DEFAULT_LANGUAGE, value),
});

export function useLanguage(): LanguageContextValue {
	return useContext(LanguageContext);
}
