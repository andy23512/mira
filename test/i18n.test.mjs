import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { detectLanguage, formatCount, isLanguage, LANGUAGES, parseStoredLanguage } from '../src/i18n/languages.ts';
import { MESSAGES } from '../src/i18n/messages.ts';
import { parseRich } from '../src/i18n/rich.ts';

describe('detectLanguage', () => {
	it('maps Japanese to ja and Traditional Chinese to zh-TW', () => {
		assert.equal(detectLanguage(['ja']), 'ja');
		assert.equal(detectLanguage(['ja-JP']), 'ja');
		assert.equal(detectLanguage(['zh-TW']), 'zh-TW');
		assert.equal(detectLanguage(['zh-Hant-HK']), 'zh-TW');
		assert.equal(detectLanguage(['en-US']), 'en');
	});

	it('does not offer Simplified Chinese, so it falls back to English', () => {
		assert.equal(detectLanguage(['zh-CN']), 'en');
		assert.equal(detectLanguage(['zh-Hans']), 'en');
	});

	it('takes the first supported language and defaults to English', () => {
		assert.equal(detectLanguage(['fr', 'ja']), 'ja');
		assert.equal(detectLanguage(['fr']), 'en');
		assert.equal(detectLanguage([]), 'en');
	});
});

describe('parseStoredLanguage', () => {
	it('reads a saved language', () => {
		assert.equal(parseStoredLanguage('zh-TW'), 'zh-TW');
		assert.equal(parseStoredLanguage('ja'), 'ja');
	});

	it('reads Japanese saved as "jp" (the old code) as "ja"', () => {
		assert.equal(parseStoredLanguage('jp'), 'ja');
	});

	it('is null for nothing or an unsupported value', () => {
		assert.equal(parseStoredLanguage(null), null);
		assert.equal(parseStoredLanguage('klingon'), null);
	});
});

describe('isLanguage / formatCount', () => {
	it('accepts only the supported codes', () => {
		for (const { id } of LANGUAGES) assert.ok(isLanguage(id));
		assert.ok(!isLanguage('jp'));
		assert.ok(!isLanguage(null));
	});

	it('groups digits', () => {
		assert.equal(formatCount('en', 12345), '12,345');
	});
});

describe('parseRich', () => {
	it('splits text around the three tags', () => {
		assert.deepEqual(parseRich('a <code>b</code> c <em>d</em> <a>e</a>'), [
			'a ',
			{ tag: 'code', text: 'b' },
			' c ',
			{ tag: 'em', text: 'd' },
			' ',
			{ tag: 'a', text: 'e' },
		]);
	});

	it('leaves plain text alone', () => {
		assert.deepEqual(parseRich('no tags'), ['no tags']);
	});
});

describe('MESSAGES', () => {
	const languages = Object.keys(MESSAGES);

	it('has the same keys in every language', () => {
		const keys = (messages) => Object.keys(messages).sort();
		for (const language of languages) assert.deepEqual(keys(MESSAGES[language]), keys(MESSAGES.en), language);
	});

	it('gives every language the same milestone speeds', () => {
		for (const language of languages) {
			assert.deepEqual(Object.keys(MESSAGES[language].milestoneLabels), Object.keys(MESSAGES.en.milestoneLabels));
			assert.deepEqual(Object.keys(MESSAGES[language].milestoneDescriptions), Object.keys(MESSAGES.en.milestoneDescriptions));
		}
	});

	it('points each language at its own blog edition', () => {
		assert.match(MESSAGES.en.milestoneNoteUrl, /\/blog\//);
		assert.match(MESSAGES['zh-TW'].milestoneNoteUrl, /\/blog-zh-tw\//);
		assert.match(MESSAGES.ja.milestoneNoteUrl, /\/blog-ja\//);
	});

	it('writes the rich messages with the tags the page expects', () => {
		for (const language of languages) {
			const m = MESSAGES[language];
			assert.ok(m.modelNote('1').includes('<code>wpm = a · days^b</code>'), language);
			assert.ok(m.milestoneNote('x').includes('<a>'), language);
			assert.ok(m.footer('2026-01-01').includes('<a>'), language);
			assert.ok(m.readOneRecord.includes('<em>'), language);
			assert.ok(m.readCombined('X', '1').includes('<code>X</code>'), language);
		}
	});

	it('handles singular and plural counts in English', () => {
		assert.equal(MESSAGES.en.pasteAdded(1, 0), 'Added 1 record.');
		assert.equal(MESSAGES.en.pasteAdded(2, 1), 'Added 2 records. Skipped 1 line that could not be read.');
		assert.equal(MESSAGES.en.pasteUnreadable(3), 'Could not read any of the 3 pasted lines.');
	});

	it('does not leave Simplified Chinese forms in the zh-TW messages', () => {
		const text = JSON.stringify(
			Object.values(MESSAGES['zh-TW']).map((value) => (typeof value === 'function' ? value(1, 2, 3) : value)),
		);
		assert.doesNotMatch(text, /[这个们为说让还从与关变数据录]/);
	});
});
