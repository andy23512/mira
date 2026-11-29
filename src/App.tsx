import { useEffect, useMemo, useState } from 'react';
import { CurveChart } from './components/CurveChart.tsx';
import { CurveTable } from './components/CurveTable.tsx';
import { Forecast } from './components/Forecast.tsx';
import { RecordEditor } from './components/RecordEditor.tsx';
import { Rich } from './i18n/Rich.tsx';
import { useLanguage } from './i18n/LanguageContext.ts';
import { LANGUAGES, isLanguage } from './i18n/languages.ts';
import { curves, isWithinFit, placePoint, usableSeries } from './lib/curves.ts';
import { rankLabel } from './lib/format.ts';
import { loadRecords, saveRecords, toPoints } from './lib/records.ts';
import { SPEED_MILESTONES } from './lib/speedMilestones.ts';

/** The combined series is not simply the three device series added together. */
const COMBINED = 'CC1 & CC2 & M4G';

export function App() {
	const { language, setLanguage, messages, count } = useLanguage();
	const [own, setOwn] = useState(loadRecords);
	const [seriesName, setSeriesName] = useState(usableSeries[0]?.name ?? '');
	const [showScatter, setShowScatter] = useState(false);

	useEffect(() => saveRecords(own), [own]);

	const series = usableSeries.find((candidate) => candidate.name === seriesName) ?? usableSeries[0];
	const points = useMemo(() => toPoints(own), [own]);

	const latest = points.at(-1);
	const placed =
		latest && isWithinFit(series, latest.days)
			? placePoint(series, latest.days, latest.wpm)
			: null;

	const combinedRecords = count(curves.series.find((s) => s.name === COMBINED)?.n ?? 0);
	const milestoneItems = SPEED_MILESTONES.map((milestone) =>
		messages.milestoneItem(milestone.wpm, messages.milestoneDescriptions[milestone.wpm]),
	).join(messages.milestoneSeparator);

	return (
		<div className="page">
			<header className="masthead">
				<div className="masthead-top">
					<h1>Mira</h1>
					<label className="field language-field">
						<span>{messages.languageLabel}</span>
						<select
							value={language}
							onChange={(event) => {
								if (isLanguage(event.target.value)) setLanguage(event.target.value);
							}}
						>
							{LANGUAGES.map((option) => (
								<option key={option.id} value={option.id}>
									{option.name}
								</option>
							))}
						</select>
					</label>
				</div>
				<p>{messages.lead(combinedRecords)}</p>
			</header>

			<div className="filters">
				<label className="field">
					<span>{messages.deviceLabel}</span>
					<select value={series.name} onChange={(event) => setSeriesName(event.target.value)}>
						{usableSeries.map((candidate) => (
							<option key={candidate.name} value={candidate.name}>
								{messages.deviceOption(candidate.name, count(candidate.n))}
							</option>
						))}
					</select>
				</label>
				<p className="note">{messages.fitNote(series.daysRange[0], series.daysRange[1])}</p>
				<label className="field field-checkbox">
					<input
						type="checkbox"
						checked={showScatter}
						onChange={(event) => setShowScatter(event.target.checked)}
					/>
					<span>{messages.showAllRecords(count(series.n))}</span>
				</label>
			</div>

			{latest && !placed && (
				<div className="card">
					<p className="note">
						{messages.beyondFit(latest.days, series.daysRange[1], series.name)}
					</p>
				</div>
			)}

			{latest && placed && (
				<div className="card">
					<div className="readout">
						<div className="stat">
							<span className="stat-value">{rankLabel(messages, placed)}</span>
							<span className="stat-label">
								{messages.latestRecordLabel(series.name, latest.days)}
							</span>
						</div>
						<div className="stat">
							<span className="stat-value">{latest.wpm.toFixed(1)}</span>
							<span className="stat-label">
								{messages.wpmLabel(latest.days, placed.at[0.5].toFixed(1))}
							</span>
						</div>
					</div>
					<Forecast series={series} latest={latest} placed={placed} />
				</div>
			)}

			<div className="card">
				<h2>{messages.curvesTitle(series.name)}</h2>
				<CurveChart series={series} points={points} records={showScatter ? series.points : []} />
				<div className="legend">
					<span className="legend-item">
						<span className="swatch" style={{ background: 'var(--band-outer)' }} />
						{messages.bandOuter}
					</span>
					<span className="legend-item">
						<span className="swatch" style={{ background: 'var(--band-inner)' }} />
						{messages.bandInner}
					</span>
					<span className="legend-item">
						<span className="swatch line" style={{ background: 'var(--band-median)' }} />
						{messages.median}
					</span>
					{showScatter && (
						<span className="legend-item">
							<span className="swatch dot" style={{ background: 'var(--text-muted)' }} />
							{messages.everyRecord}
						</span>
					)}
					{points.length > 0 && (
						<span className="legend-item">
							<span className="swatch line" style={{ background: 'var(--accent)' }} />
							{messages.yourRecords}
						</span>
					)}
				</div>
				<p className="note">
					<Rich text={messages.modelNote(count(series.n))} />
				</p>
				<div className="legend">
					{SPEED_MILESTONES.map((milestone) => (
						<span className="legend-item" key={milestone.wpm}>
							<span
								className="swatch line"
								style={{ background: `var(--speed-${milestone.wpm})` }}
							/>
							{messages.milestoneLegend(milestone.wpm, messages.milestoneLabels[milestone.wpm])}
						</span>
					))}
				</div>
				<p className="note">
					<Rich text={messages.milestoneNote(milestoneItems)} href={messages.milestoneNoteUrl} />
				</p>
			</div>

			<RecordEditor value={own} onChange={setOwn} />

			<div className="card">
				<h2>{messages.tableTitle}</h2>
				<CurveTable series={series} points={points} />
			</div>

			<footer>
				<details>
					<summary>{messages.readSummary}</summary>
					<p className="note">
						<Rich text={messages.readOneRecord} />
					</p>
					<p className="note">
						<Rich text={messages.readCombined(COMBINED, combinedRecords)} />
					</p>
					<p className="note">
						{messages.readThinTail(series.name, series.denseTo, series.daysRange[1])}
					</p>
					<p className="note">{messages.readLeftOut}</p>
				</details>
				<p className="note">
					<Rich
						text={messages.footer(new Date(curves.generatedAt).toISOString().slice(0, 10))}
						href="https://github.com/andy23512/mira"
					/>
				</p>
			</footer>
		</div>
	);
}
