import { useRef, useState, type ChangeEvent } from 'react';
import { useLanguage } from '../i18n/LanguageContext.ts';
import { newRecord, parsePastedRows, parseRecords, type OwnRecords, type RawRecord } from '../lib/records.ts';

interface Props {
	value: OwnRecords;
	onChange: (next: OwnRecords) => void;
}

/** Entry for the reader's own practice log. Nothing here is sent anywhere. */
export function RecordEditor({ value, onChange }: Props) {
	const { messages } = useLanguage();
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [importError, setImportError] = useState<string | null>(null);
	const [pasteOpen, setPasteOpen] = useState(false);
	const [pasteText, setPasteText] = useState('');
	const [pasteMessage, setPasteMessage] = useState<string | null>(null);

	const setRecord = (id: string, patch: Partial<RawRecord>) => {
		const records = value.records.map((record) =>
			record.id === id ? { ...record, ...patch } : record,
		);
		onChange({ ...value, records });
	};

	const addRow = () => onChange({ ...value, records: [...value.records, newRecord()] });

	const removeRow = (id: string) => {
		const records = value.records.filter((record) => record.id !== id);
		onChange({ ...value, records: records.length > 0 ? records : [newRecord()] });
	};

	const exportRecords = () => {
		const blob = new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const link = document.createElement('a');
		link.href = url;
		link.download = `mira-records-${new Date().toISOString().slice(0, 10)}.json`;
		link.click();
		URL.revokeObjectURL(url);
	};

	const hasData = value.startDate !== '' || value.records.some((r) => r.date || r.wpm);

	const importRecords = async (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		event.target.value = '';
		if (!file) return;

		const parsed = parseRecords(await file.text());
		if (!parsed) {
			setImportError(messages.importNotMira);
			return;
		}
		if (hasData && !confirm(messages.confirmReplace)) {
			return;
		}
		setImportError(null);
		onChange(parsed);
	};

	const addPastedRows = () => {
		const { rows, skipped } = parsePastedRows(pasteText);
		if (rows.length === 0) {
			setPasteMessage(skipped > 0 ? messages.pasteUnreadable(skipped) : messages.pasteEmpty);
			return;
		}
		const existing = value.records.filter((record) => record.date || record.wpm);
		const added = rows.map((row) => ({ ...newRecord(), ...row }));
		onChange({ ...value, records: [...existing, ...added] });
		setPasteMessage(messages.pasteAdded(added.length, skipped));
		setPasteText('');
		setPasteOpen(false);
	};

	return (
		<div className="card">
			<h2>{messages.recordsTitle}</h2>
			<p className="note">
				{messages.recordsNote}
			</p>

			<div className="record-actions">
				<button type="button" onClick={exportRecords}>
					{messages.exportRecords}
				</button>
				<button type="button" onClick={() => fileInputRef.current?.click()}>
					{messages.importRecords}
				</button>
				<input
					ref={fileInputRef}
					type="file"
					accept="application/json"
					className="visually-hidden"
					onChange={importRecords}
				/>
			</div>
			{importError && (
				<p className="note error" role="alert">
					{importError}
				</p>
			)}

			<label className="field">
				<span>{messages.startDate}</span>
				<input
					type="date"
					value={value.startDate}
					onChange={(event) => onChange({ ...value, startDate: event.target.value })}
				/>
			</label>

			<div className="records">
				<span className="records-head">{messages.dateColumn}</span>
				<span className="records-head">{messages.wpmColumn}</span>
				<span className="records-head" />
				{value.records.map((record) => (
					<Row
						key={record.id}
						record={record}
						onDate={(date) => setRecord(record.id, { date })}
						onWpm={(wpm) => setRecord(record.id, { wpm })}
						onRemove={() => removeRow(record.id)}
					/>
				))}
			</div>

			<div className="record-actions">
				<button type="button" onClick={addRow}>
					{messages.addRecord}
				</button>
				<button type="button" onClick={() => setPasteOpen((open) => !open)}>
					{pasteOpen ? messages.cancelPaste : messages.pasteRows}
				</button>
			</div>

			{pasteOpen && (
				<>
					<label className="field">
						<span>{messages.pasteLabel}</span>
						<textarea
							rows={4}
							value={pasteText}
							onChange={(event) => setPasteText(event.target.value)}
							placeholder={'2026-01-05, 42\n2026-01-12, 47'}
						/>
					</label>
					<div>
						<button type="button" onClick={addPastedRows}>
							{messages.addRows}
						</button>
					</div>
				</>
			)}
			{pasteMessage && <p className="note">{pasteMessage}</p>}
		</div>
	);
}

interface RowProps {
	record: RawRecord;
	onDate: (value: string) => void;
	onWpm: (value: string) => void;
	onRemove: () => void;
}

function Row({ record, onDate, onWpm, onRemove }: RowProps) {
	const { messages } = useLanguage();
	return (
		<>
			<input
				type="date"
				aria-label={messages.recordDate}
				value={record.date}
				onChange={(event) => onDate(event.target.value)}
			/>
			<input
				type="number"
				inputMode="decimal"
				min="1"
				step="0.1"
				aria-label={messages.wpmColumn}
				value={record.wpm}
				onChange={(event) => onWpm(event.target.value)}
			/>
			<button type="button" className="link" onClick={onRemove}>
				{messages.remove}
			</button>
		</>
	);
}
