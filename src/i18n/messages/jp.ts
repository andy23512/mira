import type { Messages } from "../messages.ts";

const jp: Messages = {
  pageTitle: "Mira — CharaChorder 学習曲線パーセンタイル",
  pageDescription:
    "CharaChorder デバイスの学習曲線パーセンタイルを調べる非公式ツールです。",
  languageLabel: "言語",

  lead: (records) =>
    `CharaChorder のタイピング速度が、同じ練習日数の他の人たちの中でどこに位置するかを調べます。学習曲線のパーセンタイルは、共有された ${records} 件の記録から求めています。`,
  deviceLabel: "デバイス",
  deviceOption: (name, records) => `${name}（${records} 件）`,
  fitNote: (from, to) =>
    `フィットした範囲は ${from}～${to} 日目です。それ以降は帯を描きません。`,
  showAllRecords: (records) => `${records} 件の記録をすべて表示`,
  beyondFit: (day, lastDay, seriesName) =>
    `あなたの最新の記録は ${day} 日目で、${seriesName} の記録がある最後の日である ${lastDay} 日目を過ぎています。比較できるものがないため、ここでも表でもパーセンタイルは示しません。`,
  latestRecordLabel: (seriesName, day) =>
    `${seriesName} でのあなたの最新の記録（${day} 日目）`,
  wpmLabel: (day, median) =>
    `1 分あたりの語数 · ${day} 日目の中央値は ${median}`,

  percentileShort: (percentile) => `${Math.round(percentile)} パーセンタイル`,
  percentileFull: (percentile) => `${Math.round(percentile)} パーセンタイル`,
  aboveP90: "p90 より上",
  belowP10: "p10 より下",

  curvesTitle: (seriesName) => `${seriesName} の学習曲線パーセンタイル`,
  bandOuter: "10～90 パーセンタイル",
  bandInner: "25～75 パーセンタイル",
  median: "中央値（50 パーセンタイル）",
  everyRecord: "すべての記録",
  yourRecords: "あなたの記録",
  modelNote: (records) =>
    `各曲線は <code>wpm = a · days^b</code> の形で、このデバイスの ${records} 件の記録に対して、log(wpm) のピンボール損失を最小化するようにフィットしています。分位点回帰なので、90 パーセンタイルの曲線は、どの日でも記録の 90 パーセンタイルそのものであり、平均をずらしたものではありません。`,
  milestoneLabels: {
    40: "平均的なタイピスト",
    60: "プロのタイピスト",
    100: "上位 1% のタイピスト",
    150: "音速",
    250: "思考の速度",
  },
  milestoneDescriptions: {
    40: "平均的なタイピストの速度",
    60: "プロのタイピストの速度",
    100: "上位 1% のタイピストの速度",
    150: "人間の平均的な会話の速度（これを超えると「超音速」）",
    250: "人間の平均的な読書の速度（これを超えると「ハイパーセレブラル速度」）",
  },
  milestoneLegend: (wpm, label) => `${wpm} WPM — ${label}`,
  milestoneNote: (items) =>
    `破線は、<a>Tangent の速度達成統計</a>にある注目すべきタイピング速度を示しています。${items}。`,
  milestoneItem: (wpm, description) => `${wpm} WPM は${description}`,
  milestoneSeparator: "、",
  milestoneNoteUrl:
    "https://andy23512.github.io/blog-ja/tangent-による非公式-charachorder・forge-習得状況統計/#速度達成統計",

  chartDay: (day) => `${day} 日目`,
  chartYou: "あなた",
  chartDenseMark: "← 記録の 95%",
  chartXAxis: "デバイスが届いてからの日数（対数目盛）→",
  chartYAxis: "↑ 1 分あたりの語数（対数目盛）",
  chartAria: (seriesName) =>
    `${seriesName} の学習曲線パーセンタイル：練習日数に対する 1 分あたりの語数で、10 から 90 パーセンタイルまでを示します。同じ数値は下の表にあります。破線は注目すべきタイピング速度を示し、説明はグラフの下にあります。`,
  chartAriaRecords: (records) =>
    `もとになった ${records} 件の記録も点として描かれています。`,

  tableTitle: "表で見る",
  tableCaption: (seriesName, from, to) =>
    `${seriesName} の各パーセンタイルにおけるフィット後の 1 分あたりの語数です。${from}～${to} 日目の外は曲線をフィットしていないため省いています。`,
  tableDay: "日数",
  tableYours: "あなたの速度",
  tableYourPercentile: "あなたのパーセンタイル",
  tableYouRow: (day) => `${day}（あなた）`,
  tableOutsideFit: "フィット範囲外",

  forecastAllCleared:
    "あなたの最新の記録は、ここで追っているすべての目安速度をすでに超えています。",
  forecastBeyond: (lastDay, seriesName) =>
    `今のペースの先にある目安速度は、どれも ${lastDay} 日目より先にあり、${seriesName} の曲線がフィットされていない範囲です。日数を示すことはできません。`,
  forecastIntro: (seriesName, percentile) =>
    `${seriesName} の ${Math.round(percentile)} パーセンタイルの伸び率で、あなたの最新の記録を先へ延ばすと：`,
  forecastItem: (wpm, label, day) => `${wpm} WPM（${label}）は ${day} 日目ごろ`,

  recordsTitle: "あなたの記録",
  recordsNote:
    "記録はこのブラウザー内だけに保存されます。Mira にはアカウントがなく、データをどこにも送信しません。開始日はデバイスが届いた日です。スプレッドシートではその日を 0 日目と数えるので、練習の初日は 1 日目になります。",
  exportRecords: "記録を書き出す",
  importRecords: "記録を読み込む",
  importNotMira: "このファイルは Mira の記録の書き出しではありません。",
  confirmReplace: "現在の記録を、このファイルの記録に置き換えますか？",
  startDate: "開始日",
  dateColumn: "日付",
  recordDate: "記録日",
  wpmColumn: "1 分あたりの語数",
  remove: "削除",
  addRecord: "記録を追加",
  pasteRows: "行を貼り付け",
  cancelPaste: "貼り付けをやめる",
  pasteLabel:
    "「日付,wpm」の行を貼り付けます。1 行に 1 件、日付は YYYY-MM-DD 形式",
  addRows: "行を追加",
  pasteEmpty: "先に行を貼り付けてください。",
  pasteUnreadable: (skipped) =>
    `貼り付けた ${skipped} 行は、どれも読み取れませんでした。`,
  pasteAdded: (added, skipped) =>
    `${added} 件の記録を追加しました。` +
    (skipped > 0 ? `読み取れなかった ${skipped} 行は飛ばしました。` : ""),

  readSummary: "この図の読み方と、わからないこと",
  readOneRecord:
    "1 件の記録を 1 つの観測として数えます。元のスプレッドシートは、設計上、提供者を特定する情報を持っていません。そのため、これらの曲線が表すのは<em>人</em>ではなく<em>記録</em>の分布です。毎日速度を記録する人は、2 回しか記録しない人より影響が大きくなります。",
  readCombined: (combined, records) =>
    `<code>${combined}</code> の系列は、デバイスの乗り換えをまたいで人を追うため、2 つの乗り換えデータセットも含みます。記録は ${records} 件で、CC1、CC2、M4G を合わせたより多くなっています。単一デバイスの系列は、乗り換えの時点で終わり、その後の記録は数えません。`,
  readThinTail: (seriesName, denseTo, lastDay) =>
    `どの系列も、後半はデータが少なくなります。${seriesName} の記録の 95% は ${denseTo} 日目までにあり、フィット範囲は ${lastDay} 日目まで続きます。その線より先の帯は少ない記録から描かれていて、実際よりずっと確かなものに見えます。`,
  readLeftOut:
    "CCL、CCX と 2 つの乗り換え系列は除いています。記録が少なすぎるか、数週間たってから始まっているため、指数が曲線のごく短い区間だけで決まり、1 日目まで遡って延ばすことができないからです。",
  footer: (date) =>
    `曲線は ${date} の「Tangent による非公式 CharaChorder・Forge 習得状況統計」から生成しました。非公式であり、CharaChorder とは関係ありません。<a>GitHub のソースコード</a>。`,
};

export default jp;
