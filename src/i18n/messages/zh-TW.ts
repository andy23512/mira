import type { Messages } from '../messages.ts';

const zhTw: Messages = {
	pageTitle: 'Mira — CharaChorder 學習曲線百分位',
	pageDescription: '非官方的 CharaChorder 裝置學習曲線百分位探索工具。',
	languageLabel: '語言',

	lead: (records) =>
		`看看你的 CharaChorder 打字速度，在練習到同一天的所有人當中排在哪裡。學習曲線百分位是以 ${records} 筆共享紀錄擬合而成。`,
	deviceLabel: '裝置',
	deviceOption: (name, records) => `${name}（${records} 筆紀錄）`,
	fitNote: (from, to) => `擬合範圍是第 ${from}–${to} 天，超過這個範圍就不畫色帶。`,
	showAllRecords: (records) => `顯示全部 ${records} 筆紀錄`,
	beyondFit: (day, lastDay, seriesName) =>
		`你最新的一筆紀錄落在第 ${day} 天，超過第 ${lastDay} 天，也就是 ${seriesName} 最後一筆紀錄所在的那天。沒有可以比較的對象，所以這裡和表格都不顯示它的百分位。`,
	latestRecordLabel: (seriesName, day) => `你在 ${seriesName} 的最新紀錄，第 ${day} 天`,
	wpmLabel: (day, median) => `每分鐘字數 · 第 ${day} 天的中位數是 ${median}`,

	percentileShort: (percentile) => `第 ${Math.round(percentile)} 百分位`,
	percentileFull: (percentile) => `第 ${Math.round(percentile)} 百分位`,
	aboveP90: '高於 p90',
	belowP10: '低於 p10',

	curvesTitle: (seriesName) => `${seriesName} 學習曲線百分位`,
	bandOuter: '第 10–90 百分位',
	bandInner: '第 25–75 百分位',
	median: '中位數（第 50 百分位）',
	everyRecord: '每一筆紀錄',
	yourRecords: '你的紀錄',
	modelNote: (records) =>
		`每條曲線都是 <code>wpm = a · days^b</code>，用這個裝置的 ${records} 筆紀錄，對 log(wpm) 最小化 pinball loss 擬合而成。這是分位數迴歸，所以第 90 百分位曲線在每一天都真的是紀錄的第 90 百分位，而不是平移後的平均值。`,
	milestoneLabels: {
		40: '一般打字員',
		60: '專業打字員',
		100: '前 1% 的打字員',
		150: '音速',
		250: '思考速度',
	},
	milestoneDescriptions: {
		40: '一般打字員的速度',
		60: '專業打字員的速度',
		100: '前 1% 的打字員的速度',
		150: '一般人的講話速度（超過就是「超音速」）',
		250: '一般人的閱讀速度（超過就是「超腦速」）',
	},
	milestoneLegend: (wpm, label) => `每分鐘 ${wpm} 字 — ${label}`,
	milestoneNote: (items) =>
		`虛線標示的是 <a>Tangent 的速度成就統計</a>中的指標性打字速度：${items}。`,
	milestoneItem: (wpm, description) => `每分鐘 ${wpm} 字是${description}`,
	milestoneSeparator: '；',
	milestoneNoteUrl:
		'https://andy23512.github.io/blog-zh-tw/tangent-的非官方-charachorder-和-forge-學習進度統計/#速度成就統計',

	chartDay: (day) => `第 ${day} 天`,
	chartYou: '你',
	chartDenseMark: '← 95% 的紀錄',
	chartXAxis: '裝置到手後的天數（對數刻度）→',
	chartYAxis: '↑ 每分鐘字數（對數刻度）',
	chartAria: (seriesName) =>
		`${seriesName} 的學習曲線百分位：每分鐘字數與練習天數的關係，涵蓋第 10 到第 90 百分位。相同的數值在下方的表格中。虛線標示指標性的打字速度，說明在圖表下方。`,
	chartAriaRecords: (records) => `作為依據的 ${records} 筆紀錄也以圓點畫在圖上。`,

	tableTitle: '表格檢視',
	tableCaption: (seriesName, from, to) =>
		`${seriesName} 在各百分位的擬合每分鐘字數。第 ${from}–${to} 天以外沒有擬合曲線，所以不列出。`,
	tableDay: '天數',
	tableYours: '你的速度',
	tableYourPercentile: '你的百分位',
	tableYouRow: (day) => `${day}（你）`,
	tableOutsideFit: '超出擬合範圍',

	forecastAllCleared: '你最新的紀錄已經超過這裡追蹤的所有指標速度。',
	forecastBeyond: (lastDay, seriesName) =>
		`你目前的步調之後的指標速度，都落在第 ${lastDay} 天之後，而 ${seriesName} 的曲線在那之後沒有擬合，所以無法推算是第幾天。`,
	forecastIntro: (seriesName, percentile) =>
		`依照 ${seriesName} 第 ${Math.round(percentile)} 百分位的成長速率，把你最新的紀錄往後推算：`,
	forecastItem: (wpm, label, day) => `每分鐘 ${wpm} 字（${label}）約在第 ${day} 天`,

	recordsTitle: '你的紀錄',
	recordsNote:
		'紀錄只存放在這個瀏覽器中。Mira 沒有帳號，也不會把任何資料送到任何地方。開始日期是裝置到手的那天；試算表把那天算作第 0 天，所以第一天練習就是第 1 天。',
	exportRecords: '匯出紀錄',
	importRecords: '匯入紀錄',
	importNotMira: '這個檔案不是 Mira 匯出的紀錄。',
	confirmReplace: '要用這個檔案裡的紀錄取代目前的紀錄嗎？',
	startDate: '開始日期',
	dateColumn: '日期',
	recordDate: '紀錄日期',
	wpmColumn: '每分鐘字數',
	remove: '移除',
	addRecord: '新增一筆紀錄',
	pasteRows: '貼上多筆紀錄',
	cancelPaste: '取消貼上',
	pasteLabel: '貼上「日期,wpm」的資料，每行一筆，日期格式為 YYYY-MM-DD',
	addRows: '加入這些資料',
	pasteEmpty: '請先貼上一些資料。',
	pasteUnreadable: (skipped) => `貼上的 ${skipped} 行都無法讀取。`,
	pasteAdded: (added, skipped) =>
		`已新增 ${added} 筆紀錄。` + (skipped > 0 ? `有 ${skipped} 行無法讀取，已略過。` : ''),

	readSummary: '如何解讀，以及這些資料沒有告訴你的事',
	readOneRecord:
		'一筆紀錄算作一次觀察。來源試算表依設計不含任何提供者的身分資料，所以這些曲線描述的是<em>紀錄</em>的分布，而不是<em>人</em>的分布：每天記錄速度的人，影響力比只記錄兩次的人大。',
	readCombined: (combined, records) =>
		`<code>${combined}</code> 系列會追蹤換裝置的人，因此也納入兩份轉換裝置的資料集，共 ${records} 筆紀錄，比 CC1、CC2 和 M4G 加起來還多。各單一裝置系列在換裝置時就結束，換了之後的紀錄不計入。`,
	readThinTail: (seriesName, denseTo, lastDay) =>
		`每個系列的尾端資料都很稀少：${seriesName} 有 95% 的紀錄落在第 ${denseTo} 天或之前，但擬合範圍一直到第 ${lastDay} 天。超過那條線的色帶是根據很少的紀錄畫出來的，看起來比實際上可靠得多。`,
	readLeftOut:
		'CCL、CCX 和兩個轉換裝置系列沒有納入：它們的紀錄太少，或是從好幾週之後才開始，指數只由曲線上太短的一段決定，無法往回推算到第 1 天。',
	footer: (date) =>
		`曲線於 ${date} 由「Tangent 的非官方 CharaChorder 和 Forge 學習進度統計」產生。非官方，與 CharaChorder 無關。<a>GitHub 原始碼</a>。`,
};

export default zhTw;
