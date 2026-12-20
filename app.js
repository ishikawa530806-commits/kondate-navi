// =====================================================================
// 献立ナビ：アプリの動き
// =====================================================================

const SEASON_NAMES = { spring: "春", summer: "夏", autumn: "秋", winter: "冬" };
const GENRE_NAMES = { washoku: "和食", chuka: "中華", yoshoku: "洋食" };
const SUGGEST_COUNT = 5;        // 提案する献立の数
const BASE_SERVINGS = 2;        // レシピの材料は2人分で書いてある

// 特売の食材を使う料理に足す点数。旬の料理（2〜3点）より必ず上に来るよう 3 にする
const SALE_BONUS = 3;
const SALE_BONUS_EXTRA = 0.5;   // 特売の食材を2つ以上使う場合、1つ増えるごとに足す点数

// 5つの献立が同じ食材に偏らないよう、料理の「主な食材」を分類する（上から順に調べ、最初に当てはまったもの）
// match / exclude の使い方は特売の食材（SALE_ITEMS）と同じ。どれにも当てはまらない料理は「その他」で、数を制限しない
const MAIN_FOODS = [
  { id: "chicken",   label: "鶏肉", match: ["鶏"], exclude: ["鶏がら"] },
  { id: "pork",      label: "豚肉", match: ["豚"] },
  { id: "beef",      label: "牛肉", match: ["牛"], exclude: ["牛乳", "牛蒡", "牛脂"] },
  { id: "minced",    label: "合いびき肉", match: ["合いびき", "挽肉"] },
  { id: "fish",      label: "魚", match: ["鮭", "サーモン", "さば", "あじ", "ぶり", "たら", "さんま", "いわし", "鯛",
    "まぐろ", "かつお", "さわら", "かれい", "ほっけ", "うなぎ", "白身魚", "ツナ"], exclude: ["かつお節"] },
  { id: "seafood",   label: "えび・いか・貝など", match: ["えび", "いか", "たこ", "だこ", "あさり", "はまぐり",
    "かき（", "ほたて", "シーフード"], exclude: ["桜えび"] },
  { id: "processed", label: "ハム・ベーコン・ウインナー", match: ["ハム", "ベーコン", "ウインナー", "ソーセージ"] },
  { id: "egg",       label: "卵", match: ["卵"] },
  { id: "soy",       label: "豆腐・大豆製品", match: ["豆腐", "厚揚げ", "油揚げ", "がんもどき", "納豆", "大豆", "おから"] },
];
const MAX_SAME_MAIN = 2;        // 同じ主な食材の料理は、5つのうちこの数まで（足りないときだけ超える）

// 入力した条件をこの端末（ブラウザ）に保存して、次に開いたときも使う
const STORAGE_KEY = "kondate-navi-conditions";
const SALE_KEEP_DAYS = 7;       // 特売の食材のチェックは、この日数を過ぎたら戻さない（チラシの期間が終わるため）
// 特売の食材をリンクで受け取る（例：?sale=pork,chicken&until=2026-12-20）。チラシを読んだ結果をスマホに渡すため
const SALE_LINK_PARAM = "sale";   // チェックする特売の食材の id（カンマ区切り）
const UNTIL_LINK_PARAM = "until"; // 特売の最終日（この日が終わるとチェックを戻さない）
const UNTIL_MAX_DAYS = 31;        // 最終日はこの日数より先なら無視する（7日で消える通常の扱いにする）
// 品ごとの期間つきでも受け取れる（例：?sale=pork:2026-12-16~2026-12-18,chicken:2026-12-17）。
// そのときは「献立を作る日」を選べるようにし、その日に特売の品だけで提案する
const MENU_DAY_MAX = 7;           // 「献立を作る日」は今日からこの日数の中で選べる
const DAY_MS = 24 * 60 * 60 * 1000;

// Claude アプリでチラシを読んでもらうときの設定（画像を分けて共有し、依頼文をコピーする）
const SHARE_MAX_FILES = 10;       // 共有する画像の数の上限（Chrome などは1回に10ファイルまでしか共有できない）
const TILE_MIN_SIZE = 1600;       // 縦も横もこれ以下の小さな画像は分けない
const TILE_OVERLAP = 0.04;        // 分けた境目で文字が切れないよう、となりの画像と重ねる割合

// チラシ画像の読み取り（文字認識）の設定
const MAX_IMAGES = 5;             // アップロードできる画像の数
// 文字認識の部品の置き場所。アプリと一緒に置いた vendor/tesseract/ を使う。
// ただしファイルを直接開いた場合（file://）は、ブラウザの制限で同梱の部品を読み込めないため、配布元（CDN）から読み込む
const TESSERACT_CDN_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
const TESSERACT_DIR = "vendor/tesseract/";
const USE_BUNDLED_OCR = location.protocol !== "file:";
const OCR_MIN_WIDTH = 3000;       // 横幅がこれより小さい画像は拡大して読む（最大2倍。試験では2倍で精度が上がった）
const OCR_MAX_WIDTH = 4000;       // 横幅がこれより大きくならないようにする（スマホのメモリと処理時間を抑えるため）
const CONF_GOOD = 60;             // 信頼度がこれ以上なら「良い」
const CONF_FAIR = 40;             // これ以上なら「ふつう」、未満なら「低い」
const MIN_READ_CHARS = 20;        // 読み取れた文字がこれより少なければ「読み取れなかった」とみなす
const SNIPPET_CHARS = 8;          // 根拠として、見つかった言葉の前後に表示する文字数
// 文字認識の結果は文字だけ受け取る（位置などの細かい情報まで作らせると、試験では時間が約2倍になった）
const OCR_OUTPUT = { text: true, blocks: false, hocr: false, tsv: false };
const OCR_PARALLEL = 2;           // 画像を同時に読む数（メモリに余裕があるときだけ）
const OCR_PARALLEL_MIN_MEMORY = 4; // 同時に読むのは、ブラウザが知らせるメモリがこの GB 以上のとき

// 画面の部品をまとめて取得しておく
const $ = (id) => document.getElementById(id);

// アプリの状態
let lastConditions = null; // 最後に提案したときの条件（レシピの人数分の計算に使う）
let currentPicks = [];   // いま表示している5つの献立
let flyerImages = [];    // 選んだチラシ画像 { id, file, url }
let nextImageId = 1;
let ocrResult = null;    // まだ反映していない読み取り結果（反映・破棄すると null に戻す）
let shownIds = [];       // 「ほかの献立を見る」で、これまでに出した料理の id（同じ料理を続けて出さないため）
let pendingReshuffle = false; // 提案前の確認を出したとき、押されたのが「ほかの献立を見る」だったか
let salePeriods = null;  // 品ごとの期間つきの特売 { 食材の id: [[始めの時刻, 終わりの時刻], ...] }。なければ null
let shareFiles = [];     // Claude アプリに共有するため、チラシの画像を分けたもの（File）
let tileUrls = [];       // 分けた画像を表示・保存するための URL（作り直すときに解放する）

// ---------------------------------------------------------------------
// 季節：今日の日付から判定する（3〜5月:春、6〜8月:夏、9〜11月:秋、12〜2月:冬）
// ---------------------------------------------------------------------
function getSeason(date) {
  const month = date.getMonth() + 1;
  if (month >= 3 && month <= 5) return "spring";
  if (month >= 6 && month <= 8) return "summer";
  if (month >= 9 && month <= 11) return "autumn";
  return "winter";
}

function showToday() {
  const now = new Date();
  const text = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
  $("today").textContent = `今日は ${text}（${SEASON_NAMES[getSeason(now)]}）です`;
}

// ---------------------------------------------------------------------
// チラシの画像：選ぶ・撮る（最大5枚）、一覧表示、削除
// ---------------------------------------------------------------------

function addImages(fileList) {
  const status = $("imageStatus");
  status.textContent = "";
  status.classList.remove("error");

  const files = [...fileList];
  const images = files.filter((f) => f.type.startsWith("image/"));
  const room = MAX_IMAGES - flyerImages.length;
  const messages = [];
  if (images.length < files.length) messages.push("画像ではないファイルは追加しませんでした。");
  if (images.length > room) messages.push(`チラシの画像は${MAX_IMAGES}枚までです。${images.length - room}枚は追加しませんでした。`);

  for (const file of images.slice(0, Math.max(0, room))) {
    flyerImages.push({ id: nextImageId++, file, url: URL.createObjectURL(file) });
  }
  if (messages.length) {
    status.textContent = messages.join("");
    status.classList.add("error");
  }
  discardOcrResult(); // 画像が変わったら、前の読み取り結果は使わない
  renderImages();
}

function removeImage(id) {
  const img = flyerImages.find((x) => x.id === id);
  if (img) URL.revokeObjectURL(img.url);
  flyerImages = flyerImages.filter((x) => x.id !== id);
  $("imageStatus").textContent = "";
  discardOcrResult();
  renderImages();
}

function renderImages() {
  const list = $("imageList");
  list.innerHTML = "";
  flyerImages.forEach((img, i) => {
    const li = document.createElement("li");
    const pic = document.createElement("img");
    pic.src = img.url;
    pic.alt = `チラシ画像${i + 1}`;
    // ファイル名は利用者の端末から来た文字なので textContent で表示する
    const name = document.createElement("span");
    name.className = "thumb-name";
    name.textContent = `画像${i + 1}：${img.file.name}`;
    const del = document.createElement("button");
    del.type = "button";
    del.className = "thumb-remove";
    del.textContent = "✕";
    del.setAttribute("aria-label", `画像${i + 1}を削除`);
    del.addEventListener("click", () => removeImage(img.id));
    li.append(pic, name, del);
    list.append(li);
  });

  const full = flyerImages.length >= MAX_IMAGES;
  $("imageCount").textContent = `チラシの画像：${flyerImages.length} / ${MAX_IMAGES}枚`;
  $("ocrBtn").disabled = flyerImages.length === 0;
  $("makeTilesBtn").disabled = flyerImages.length === 0;
  clearShareFiles(); // 画像が変わったら、前に分けた画像は使わない
  $("imageInput").disabled = full;
  $("cameraInput").disabled = full;
  document.querySelectorAll(".upload-btn").forEach((b) => b.classList.toggle("disabled", full));
}

// ---------------------------------------------------------------------
// チラシの画像：文字認識で読み取り、特売の食材を探す
// ---------------------------------------------------------------------

// 同梱の部品の場所を、ページの場所をもとにした完全な URL にする（ワーカーの中からも正しく参照できるように）
const bundledUrl = (path) => new URL(TESSERACT_DIR + path, location.href).href;

// 文字認識の部品（Tesseract.js）は、読み取るときに初めて読み込む
let tesseractPromise = null;
function loadTesseract() {
  if (window.Tesseract) return Promise.resolve(window.Tesseract);
  if (!tesseractPromise) {
    tesseractPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = USE_BUNDLED_OCR ? bundledUrl("tesseract.min.js") : TESSERACT_CDN_URL;
      script.onload = () => resolve(window.Tesseract);
      script.onerror = () => { tesseractPromise = null; script.remove(); reject(new Error("load")); };
      document.head.append(script);
    });
  }
  return tesseractPromise;
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("decode")); };
    img.src = url;
  });
}

// 読み取りやすいよう、大きさをそろえて白黒にする
async function imageToCanvas(file) {
  const img = await loadImage(file);
  const w = img.naturalWidth;
  let scale = 1;
  if (w < OCR_MIN_WIDTH) scale = Math.min(2, OCR_MAX_WIDTH / w);
  else if (w > OCR_MAX_WIDTH) scale = OCR_MAX_WIDTH / w;

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(img.naturalHeight * scale);
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const p = data.data;
  for (let i = 0; i < p.length; i += 4) {
    const v = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];
    p[i] = p[i + 1] = p[i + 2] = v;
  }
  ctx.putImageData(data, 0, 0);
  return canvas;
}

// 読み取った文字の中から特売の食材を探し、見つけた言葉と前後の文字（根拠）を返す
function findFlyerItems(rawText) {
  const text = rawText.replace(/\s+/g, ""); // 文字認識は文字の間に空白を入れることがあるので取り除く
  const found = [];
  for (const item of SALE_ITEMS) {
    let t = text;
    for (const ex of item.flyerExclude || []) t = t.split(ex).join("／");
    for (const word of item.flyer) {
      const i = t.indexOf(word);
      if (i >= 0) {
        const snippet = t.slice(Math.max(0, i - SNIPPET_CHARS), i + word.length + SNIPPET_CHARS);
        found.push({ id: item.id, word, snippet });
        break;
      }
    }
  }
  return found;
}

function accuracyLevel(conf) {
  if (conf >= CONF_GOOD) return { key: "good", text: "良い" };
  if (conf >= CONF_FAIR) return { key: "fair", text: "ふつう" };
  return { key: "low", text: "低い" };
}

function setProgress(percent, text) {
  $("ocrBar").value = Math.round(percent);
  $("ocrProgressText").textContent = text;
}

// 使える読み取りの部品の数。2枚以上で、ブラウザが「メモリ4GB以上」と知らせるときだけ2つ同時に読む
// （同時に読むとメモリを多く使うため。iPhone の Safari などメモリを知らせないブラウザでは1つずつ）
function ocrWorkerCount(total) {
  const memory = navigator.deviceMemory;
  return total >= 2 && typeof memory === "number" && memory >= OCR_PARALLEL_MIN_MEMORY ? OCR_PARALLEL : 1;
}

// 進み具合を表示する。progress は画像ごとの進み具合（0〜1）、active は今読んでいる画像の番号の一覧
function showOcrProgress(progress, active) {
  const total = progress.length;
  const overall = (progress.reduce((sum, p) => sum + p, 0) / total) * 100;
  const names = `画像${active.map((i) => i + 1).join("・")} / ${total}枚目`;
  let text;
  if (!active.length) text = "読み取り結果をまとめています…";
  else if (active.every((i) => progress[i] >= 1)) text = `${names}の読み取り結果をまとめています…`;
  else if (active.some((i) => progress[i] > 0)) text = `${names}を読み取っています…`;
  else text = `${names}を準備しています…`;
  // バーと文字の % はどちらも全体の進み具合にする
  setProgress(overall, `${text}（全体 ${Math.round(overall)}%）`);
}

async function readFlyers() {
  const error = $("ocrError");
  error.textContent = "";
  discardOcrResult();
  const total = flyerImages.length;
  if (total === 0) return;

  $("ocrBtn").disabled = true;
  $("ocrProgress").hidden = false;
  setProgress(0, "文字認識の準備をしています…（初めての場合は数十秒かかることがあります）");

  const images = [...flyerImages];          // 読み取り中に画像が変わっても、始めたときの画像を読む
  const progress = new Array(total).fill(0); // 画像ごとの進み具合（0〜1）
  const active = new Set();                  // 今読んでいる画像の番号
  const workers = [];
  try {
    try {
      const Tesseract = await loadTesseract();
      // 同梱の部品を使うときは、処理部品・日本語データも同梱のものを読む（外部へのデータ取得をしない）
      const paths = USE_BUNDLED_OCR
        ? { workerPath: bundledUrl("worker.min.js"), corePath: bundledUrl("core/"), langPath: bundledUrl("lang"), workerBlobURL: false }
        : {};
      const count = ocrWorkerCount(total);
      for (let k = 0; k < count; k++) {
        const slot = { image: -1 }; // この部品が今読んでいる画像の番号
        const worker = await Tesseract.createWorker("jpn", 1, {
          ...paths,
          logger: (m) => {
            if (m.status === "recognizing text" && slot.image >= 0) {
              progress[slot.image] = m.progress;
              showOcrProgress(progress, [...active].sort((a, b) => a - b));
            }
          },
        });
        // まばらに並んだ文字を探す読み方（チラシに向いている）
        await worker.setParameters({ tessedit_pageseg_mode: "11" });
        workers.push({ worker, slot });
      }
    } catch (err) {
      throw new Error("文字認識の部品を読み込めませんでした。インターネットに接続して、もう一度お試しください。");
    }

    // 部品ごとに、まだ読んでいない画像を順に取って読む
    const perImage = new Array(total);
    let next = 0;
    const run = async ({ worker, slot }) => {
      while (next < total) {
        const i = next++;
        slot.image = i;
        active.add(i);
        showOcrProgress(progress, [...active].sort((a, b) => a - b));
        const img = images[i];
        try {
          const canvas = await imageToCanvas(img.file);
          // 文字だけを受け取る（位置などの細かい情報を作らせないと、結果をまとめる時間が大きく減る）
          const { data } = await worker.recognize(canvas, {}, OCR_OUTPUT);
          perImage[i] = {
            no: i + 1, name: img.file.name,
            conf: Math.round(data.confidence),
            chars: data.text.replace(/\s+/g, "").length,
            found: findFlyerItems(data.text),
          };
        } catch (err) {
          perImage[i] = { no: i + 1, name: img.file.name, failed: true, conf: 0, chars: 0, found: [] };
        }
        progress[i] = 1;
        active.delete(i);
        slot.image = -1;
      }
    };
    await Promise.all(workers.map(run));
    ocrResult = buildOcrResult(perImage);
    renderOcrResult();
  } catch (err) {
    error.textContent = err.message;
  } finally {
    await Promise.all(workers.map(({ worker }) => worker.terminate()));
    $("ocrProgress").hidden = true;
    $("ocrBtn").disabled = flyerImages.length === 0;
  }
}

// 画像ごとの結果をまとめ、食材ごとの根拠と、全体の精度を求める
function buildOcrResult(perImage) {
  const items = new Map();
  for (const img of perImage) {
    for (const f of img.found) {
      if (!items.has(f.id)) items.set(f.id, []);
      items.get(f.id).push({ no: img.no, word: f.word, snippet: f.snippet });
    }
  }
  const avgConf = Math.round(perImage.reduce((sum, x) => sum + x.conf, 0) / perImage.length);
  return { perImage, items, avgConf, skipped: false };
}

// 読み取り結果をアプリ内で確認してもらう欄を作る
function renderOcrResult() {
  const box = $("ocrResult");
  box.innerHTML = "";
  const { perImage, items, avgConf } = ocrResult;
  const level = accuracyLevel(avgConf);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };

  box.append(el("h3", "", "読み取り結果の確認"));

  // 精度のまとめ
  const summary = el("div", `accuracy level-${level.key}`);
  summary.append(el("p", "accuracy-main", `読み取りの精度：${level.text}（平均 ${avgConf}%）`));
  summary.append(el("p", "", `画像${perImage.length}枚から、特売の食材が${items.size}品目見つかりました。`));
  box.append(summary);

  const imgList = el("ul", "per-image");
  for (const img of perImage) {
    const text = img.failed
      ? `画像${img.no}（${img.name}）：画像を開けませんでした`
      : `画像${img.no}（${img.name}）：信頼度 ${img.conf}%（${accuracyLevel(img.conf).text}）・読み取った文字 ${img.chars.toLocaleString()}字・見つかった食材 ${img.found.length}品目`;
    imgList.append(el("li", "", text));
  }
  box.append(imgList);

  // 確認事項
  const checks = [];
  for (const img of perImage) {
    if (img.failed) {
      checks.push(`画像${img.no}（${img.name}）は開けませんでした。別の画像を選んでください。`);
    } else if (img.conf < CONF_FAIR || img.chars < MIN_READ_CHARS) {
      checks.push(`画像${img.no}（${img.name}）はうまく読み取れませんでした（信頼度 ${img.conf}%）。明るい場所で、チラシに近づいてピントを合わせて撮り直すと、読み取れることがあります。`);
    } else if (img.found.length === 0) {
      checks.push(`画像${img.no}（${img.name}）からは特売の食材が見つかりませんでした。食料品のページであれば、下の「特売の食材を手で選ぶ・直す」から選んでください。`);
    }
  }
  if (items.size === 0) {
    checks.push("特売の食材が1つも見つかりませんでした。撮り直すか、下の「特売の食材を手で選ぶ・直す」から選んでください。");
  } else {
    checks.push("チラシの言葉を探して見つけているため、惣菜・飲み物・お寿司などの名前を食材と取り違えることがあります。根拠を見て、違うものはチェックを外してください。");
    checks.push("見つからなかった特売の食材は、反映したあとで「特売の食材を手で選ぶ・直す」から追加できます。");
  }
  const checkBox = el("div", "ocr-checks");
  checkBox.append(el("p", "ocr-checks-title", "⚠️ 確認してください"));
  const checkList = el("ul");
  checks.forEach((c) => checkList.append(el("li", "", c)));
  checkBox.append(checkList);
  box.append(checkBox);

  // 見つかった食材（根拠つき、チェックで選ぶ）
  if (items.size > 0) {
    box.append(el("p", "found-title", "見つかった特売の食材（違うものはチェックを外してください）"));
    const list = el("ul", "found-list");
    for (const item of SALE_ITEMS.filter((x) => items.has(x.id))) {
      const ev = items.get(item.id)[0];
      const li = el("li");
      const label = el("label");
      const cb = el("input");
      cb.type = "checkbox";
      cb.name = "ocrItem";
      cb.value = item.id;
      cb.checked = true;
      label.append(cb, " " + item.label);
      const more = items.get(item.id).length > 1 ? ` ほか${items.get(item.id).length - 1}枚` : "";
      li.append(label, el("small", "evidence", `根拠：「…${ev.snippet}…」（画像${ev.no}${more}）`));
      list.append(li);
    }
    box.append(list);
  }

  // ボタン：精度が低くても、ユーザーが判断して反映できる
  const buttons = el("div", "notice-buttons");
  if (items.size > 0) {
    const apply = el("button", "btn btn-primary",
      level.key === "low" ? "精度は低いですが、この内容で反映する" : "この内容で特売の食材に反映する");
    apply.type = "button";
    apply.id = "applyOcr";
    apply.addEventListener("click", applyOcrResult);
    buttons.append(apply);
  }
  const discard = el("button", "btn", items.size > 0 ? "反映しない" : "閉じる");
  discard.type = "button";
  discard.id = "discardOcr";
  discard.addEventListener("click", discardOcrResult);
  buttons.append(discard);
  box.append(buttons);

  box.hidden = false;
  box.scrollIntoView({ behavior: "smooth", block: "start" });
}

// 確認でチェックが残った食材を、特売の食材の一覧に反映する
function applyOcrResult() {
  if (!ocrResult) return;
  const ids = [...document.querySelectorAll('input[name="ocrItem"]:checked')].map((c) => c.value);
  for (const id of ids) {
    const cb = document.querySelector(`input[name="sale"][value="${id}"]`);
    if (cb) cb.checked = true;
  }
  syncPeriodsFromChecks();
  updateSaleCount();
  saveConditions();
  ocrResult = null;
  $("pendingNotice").hidden = true;

  const box = $("ocrResult");
  box.innerHTML = "";
  const labels = SALE_ITEMS.filter((x) => ids.includes(x.id)).map((x) => x.label);
  const msg = document.createElement("p");
  msg.className = "ocr-applied";
  msg.textContent = labels.length
    ? `✅ チラシから ${labels.length}品目（${labels.join("・")}）を特売の食材に反映しました。直すときは下の「特売の食材を手で選ぶ・直す」を開いてください。`
    : "✅ 反映する食材がなかったため、特売の食材は変更しませんでした。";
  box.append(msg);
  box.hidden = false;
}

function discardOcrResult() {
  ocrResult = null;
  $("ocrResult").hidden = true;
  $("ocrResult").innerHTML = "";
  $("pendingNotice").hidden = true;
}

// ---------------------------------------------------------------------
// 特売の食材：チェック一覧の表示と、レシピとの照らし合わせ
// ---------------------------------------------------------------------

// 材料名が特売の食材に当てはまるか
function matchesSaleItem(ingredientName, item) {
  if (item.exclude && item.exclude.some((w) => ingredientName.includes(w))) return false;
  return item.match.some((w) => ingredientName.includes(w));
}

// レシピが使う特売の食材（チェックされたもののうち）を返す
function saleItemsUsed(recipe, saleIds) {
  return SALE_ITEMS.filter((item) =>
    saleIds.includes(item.id) &&
    recipe.ingredients.some(([name]) => matchesSaleItem(name, item)));
}

function renderSaleList() {
  const box = $("saleList");
  box.innerHTML = "";
  const groups = [...new Set(SALE_ITEMS.map((item) => item.group))];

  for (const group of groups) {
    const wrap = document.createElement("div");
    wrap.className = "sale-group";
    const title = document.createElement("p");
    title.className = "sale-group-title";
    title.textContent = group;
    const choices = document.createElement("div");
    choices.className = "choices";

    for (const item of SALE_ITEMS.filter((x) => x.group === group)) {
      // その食材を使うレシピの数も表示する
      const count = RECIPES.filter((r) => r.ingredients.some(([name]) => matchesSaleItem(name, item))).length;
      const label = document.createElement("label");
      label.className = "chip";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = "sale";
      checkbox.value = item.id;
      const small = document.createElement("small");
      small.textContent = `（${count}品）`;
      label.append(checkbox, " " + item.label, small);
      choices.append(label);
    }
    wrap.append(title, choices);
    box.append(wrap);
  }
}

function getCheckedSaleIds() {
  return [...document.querySelectorAll('input[name="sale"]:checked')].map((c) => c.value);
}

function updateSaleCount() {
  const ids = getCheckedSaleIds();
  $("saleCount").textContent = ids.length ? `特売の食材：${ids.length}件選択中` : "特売の食材：未選択";
}

// ---------------------------------------------------------------------
// 献立の提案
// ---------------------------------------------------------------------

// HTML として組み立てる文字の中の記号を無害化する
// （レシピは内蔵データだが、将来外部から取り込んでも安全なようにする）
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 旬の料理ほど点数を高くする（旬を考慮しないときは、どの料理も同じ点数）
function seasonScore(recipe, season, useSeason = true) {
  if (!useSeason) return 0;
  if (recipe.seasons.includes(season)) return 2;
  if (recipe.seasons.includes("all")) return 1.5;
  return 0;
}

// 特売の食材を使うほど点数を高くする
function saleScore(usedCount) {
  return usedCount === 0 ? 0 : SALE_BONUS + SALE_BONUS_EXTRA * (usedCount - 1);
}

// 料理の主な食材（MAIN_FOODS の id。当てはまらなければ "other"）
function findMainFood(recipe) {
  const main = MAIN_FOODS.find((food) =>
    recipe.ingredients.some(([name]) => matchesSaleItem(name, food)));
  return main ? main.id : "other";
}
const MAIN_FOOD_OF = new Map(RECIPES.map((r) => [r.id, findMainFood(r)]));

// 候補のグループを前から順に使って、count 個選ぶ。
// 同じ主な食材は MAX_SAME_MAIN 個までにし、そのグループだけで足りないときは、避けたものを点数順に足す
function pickVaried(groups, count) {
  const picks = [];
  const used = {}; // 主な食材ごとの、選んだ数
  const take = (c) => {
    picks.push(c);
    used[c.mainFood] = (used[c.mainFood] || 0) + 1;
  };
  for (const list of groups) {
    const skipped = [];
    for (const c of list) {
      if (picks.length >= count) break;
      if (c.mainFood !== "other" && (used[c.mainFood] || 0) >= MAX_SAME_MAIN) skipped.push(c);
      else take(c);
    }
    for (const c of skipped) {
      if (picks.length >= count) break;
      take(c);
    }
  }
  return picks;
}

// 条件に合う献立を5つ選ぶ。shownIds（これまでに出した料理）は、まだ出していない料理より後に回す
function pickRecipes({ people, budget, genre, season, useSeason, saleIds }, shownIds = []) {
  const candidates = RECIPES
    .filter((r) => genre === "omakase" || r.genre === genre)
    .map((r) => {
      const saleUsed = saleItemsUsed(r, saleIds);
      return {
        recipe: r,
        saleUsed,
        mainFood: MAIN_FOOD_OF.get(r.id),
        // 毎回少し違う提案になるよう、点数にランダムな値を足す
        score: seasonScore(r, season, useSeason) + saleScore(saleUsed.length) + Math.random(),
        overBudget: r.cost * people > budget,
      };
    });

  // 予算内のものを点数順に。足りなければ予算オーバーのものを安い順に追加する
  // 優先する順：予算内 → まだ出していない → 主な食材が偏らない → 点数
  const within = candidates.filter((c) => !c.overBudget).sort((a, b) => b.score - a.score);
  const over = candidates.filter((c) => c.overBudget).sort((a, b) => a.recipe.cost - b.recipe.cost);
  const isNew = (c) => !shownIds.includes(c.recipe.id);
  return pickVaried([
    within.filter(isNew), within.filter((c) => !isNew(c)),
    over.filter(isNew), over.filter((c) => !isNew(c)),
  ], SUGGEST_COUNT);
}

// おすすめの理由を、特売・季節・予算・調理時間の条件から作る
// short はカードに出す短い要点、long はレシピ画面に出す文章
const SEASON_ICONS = { spring: "🌸", summer: "🌻", autumn: "🍂", winter: "❄️" };
const QUICK_MINUTES = 20; // これ以下なら「手軽」
const SLOW_MINUTES = 45;  // これ以上なら「時間のある日向き」

function buildReasons(pick, { people, budget, season, useSeason = true }) {
  const r = pick.recipe;
  const reasons = [];
  const seasonName = SEASON_NAMES[season];

  if (pick.saleUsed.length > 0) {
    const names = pick.saleUsed.map((item) => item.label).join("・");
    reasons.push({ icon: "🏷️", short: `${names}が特売`,
      long: `チラシで特売の${names}を使う料理です。` });
  }

  // 旬を考慮しないときは、今が旬の料理にだけ季節の理由を添える
  if (r.seasons.includes(season)) {
    reasons.push({ icon: SEASON_ICONS[season], short: `${seasonName}が旬`,
      long: `今が旬の${seasonName}にぴったりの料理です。` });
  } else if (!useSeason) {
    // 季節の理由は付けない
  } else if (r.seasons.includes("all")) {
    reasons.push({ icon: "🍽️", short: "季節を問わない定番",
      long: "季節を問わずおいしく食べられる定番の料理です。" });
  } else {
    const shun = r.seasons.map((s) => SEASON_NAMES[s]).join("・");
    reasons.push({ icon: "📅", short: `旬は${shun}`,
      long: `旬は${shun}ですが、特売や予算などの条件から候補に入れました。` });
  }

  const total = r.cost * people;
  if (!pick.overBudget) {
    reasons.push({ icon: "💰", short: "予算内",
      long: `${people}人分の食材費は約${total.toLocaleString()}円で、予算${budget.toLocaleString()}円に収まります（残り約${(budget - total).toLocaleString()}円）。` });
  } else {
    const over = total - budget;
    reasons.push({ icon: "⚠️", short: `予算を約${over.toLocaleString()}円超過`,
      long: `予算内で作れる料理が${SUGGEST_COUNT}品に満たないため、食材費の安い順に選びました。予算を約${over.toLocaleString()}円超えます。` });
  }

  if (r.time <= QUICK_MINUTES) {
    reasons.push({ icon: "⏱️", short: `${r.time}分で完成`,
      long: `調理時間が約${r.time}分と短く、忙しい日にも作りやすい料理です。` });
  } else if (r.time >= SLOW_MINUTES) {
    reasons.push({ icon: "⏳", short: `じっくり${r.time}分`,
      long: `調理に約${r.time}分かかるので、時間に余裕のある日におすすめです。` });
  }
  return reasons;
}

function readConditions() {
  const people = Number($("people").value);
  const budget = Number($("budget").value);
  const genre = document.querySelector('input[name="genre"]:checked').value;
  const useSeason = document.querySelector('input[name="seasonMode"]:checked').value === "on";

  if (!Number.isInteger(people) || people < 1 || people > 10) {
    throw new Error("人数は 1〜10 の整数で入力してください。");
  }
  if (!(budget >= 100)) {
    throw new Error("食材の合計金額は 100円以上で入力してください。");
  }
  // 季節は「献立を作る日」（期間つきの特売がないときは今日）から決める
  const menuDay = menuDayStart();
  return { people, budget, genre, season: getSeason(new Date(menuDay)), useSeason, saleIds: getCheckedSaleIds(), menuDay };
}

// reshuffle が true（「ほかの献立を見る」）なら、これまでに出した料理をなるべく避ける
function suggest(reshuffle = false) {
  const error = $("formError");
  error.textContent = "";
  try {
    lastConditions = readConditions();
  } catch (err) {
    error.textContent = err.message;
    return;
  }
  if (!reshuffle) shownIds = [];
  showSuggestions();
}

function showSuggestions() {
  const { people, budget, genre, season, useSeason, saleIds, menuDay } = lastConditions;
  currentPicks = pickRecipes(lastConditions, shownIds);
  // まだ出していない料理だけでは足りず、前に出した料理が入ったら、記録をここからやり直す
  const pickedIds = currentPicks.map((p) => p.recipe.id);
  const repeated = pickedIds.some((id) => shownIds.includes(id));
  shownIds = repeated ? pickedIds : [...shownIds, ...pickedIds];

  const genreText = genre === "omakase" ? "おまかせ" : GENRE_NAMES[genre];
  const saleText = saleIds.length ? `・特売の食材${saleIds.length}件` : "";
  const seasonText = useSeason ? SEASON_NAMES[season] : `${SEASON_NAMES[season]}（旬は考慮しない）`;
  // 今日以外の日を選んだときは、その日の献立であることを書く
  const dayText = menuDay !== startOfDay(Date.now()) ? `${formatDay(menuDay)}の献立：` : "";
  $("resultSummary").textContent =
    `${dayText}${seasonText}・${people}人分・予算${budget.toLocaleString()}円・${genreText}${saleText} の条件で選びました。料理を選ぶと作り方が見られます。`;

  const grid = $("menuGrid");
  grid.innerHTML = "";
  currentPicks.forEach((pick, index) => {
    const r = pick.recipe;
    pick.reasons = buildReasons(pick, lastConditions);
    const reasonItems = pick.reasons
      .map((x) => `<li><span aria-hidden="true">${escapeHtml(x.icon)}</span> ${escapeHtml(x.short)}</li>`)
      .join("");
    const card = document.createElement("button");
    card.type = "button";
    card.className = "menu-card";
    card.innerHTML = `
      <div class="menu-card-body">
        <p class="menu-card-name">${escapeHtml(r.name)}</p>
        <p class="menu-card-meta">
          <span class="badge">${GENRE_NAMES[r.genre]}</span>
          ${pick.saleUsed.length ? '<span class="badge sale">特売</span>' : ""}
          ${r.seasons.includes(season) ? '<span class="badge season">旬</span>' : ""}
          ${pick.overBudget ? '<span class="badge over">予算オーバー</span>' : ""}
        </p>
        <p class="menu-card-meta">約${(r.cost * people).toLocaleString()}円 ／ ${escapeHtml(r.time)}分</p>
        <ul class="reasons" aria-label="おすすめの理由">${reasonItems}</ul>
      </div>`;
    card.addEventListener("click", () => showRecipe(index));
    grid.appendChild(card);
  });

  $("recipe").hidden = true;
  $("results").hidden = false;
  $("results").scrollIntoView({ behavior: "smooth" });
}

// ---------------------------------------------------------------------
// レシピの表示
// ---------------------------------------------------------------------

// 「大さじ」などは数字の前に、それ以外の単位は数字の後ろにつける
const PREFIX_UNITS = ["大さじ", "小さじ"];

// 0.5 → 1/2、1.5 → 1と1/2 のように読みやすい形にする
function toFraction(value) {
  const rounded = Math.max(0.25, Math.round(value * 4) / 4);
  const whole = Math.floor(rounded);
  const frac = { 0.25: "1/4", 0.5: "1/2", 0.75: "3/4" }[rounded - whole];
  if (!frac) return String(whole);
  return whole > 0 ? `${whole}と${frac}` : frac;
}

// 人数に合わせて分量を計算する
function formatAmount(amount, unit, factor) {
  if (amount === null) return unit; // 「少々」「適量」はそのまま
  const value = amount * factor;
  if (unit === "g" || unit === "ml") {
    const rounded = value >= 20 ? Math.round(value / 10) * 10 : Math.round(value);
    return `${rounded}${unit}`;
  }
  const text = toFraction(value);
  return PREFIX_UNITS.includes(unit) ? unit + text : text + unit;
}

// 作り方は、人気のレシピサイト（クックパッド）で料理名を検索したページを案内する
const RECIPE_SITE_NAME = "クックパッド";
const RECIPE_SITE_SEARCH_URL = "https://cookpad.com/jp/search/";

// 検索に使う言葉：料理名から「（薬味たっぷり）」のような補足を除く（補足があると検索で見つかりにくいため）
function recipeSearchWord(name) {
  return name.replace(/（[^）]*）/g, "").trim() || name;
}

function recipeSiteUrl(name) {
  return RECIPE_SITE_SEARCH_URL + encodeURIComponent(recipeSearchWord(name));
}

function showRecipe(index) {
  const { recipe: r, overBudget, reasons, saleUsed } = currentPicks[index];
  const { people, season } = lastConditions;
  const factor = people / BASE_SERVINGS;

  // 特売の食材に当てはまる材料には「特売」の印を付ける
  const ingredients = r.ingredients
    .map(([name, amount, unit]) => {
      const onSale = saleUsed.some((item) => matchesSaleItem(name, item));
      const mark = onSale ? ' <span class="badge sale">特売</span>' : "";
      return `<li><span>${escapeHtml(name)}${mark}</span><span>${escapeHtml(formatAmount(amount, unit, factor))}</span></li>`;
    })
    .join("");
  const reasonItems = reasons
    .map((x) => `<li><span aria-hidden="true">${escapeHtml(x.icon)}</span> ${escapeHtml(x.long)}</li>`)
    .join("");

  $("recipeBody").innerHTML = `
    <h2 class="recipe-title">${escapeHtml(r.name)}</h2>
    <p class="menu-card-meta">
      <span class="badge">${GENRE_NAMES[r.genre]}</span>
      ${saleUsed.length ? '<span class="badge sale">特売</span>' : ""}
      ${r.seasons.includes(season) ? '<span class="badge season">旬</span>' : ""}
      ${overBudget ? '<span class="badge over">予算オーバー</span>' : ""}
      食材費 約${(r.cost * people).toLocaleString()}円 ／ 調理時間 約${escapeHtml(r.time)}分
    </p>
    <div class="reason-box">
      <h3>この献立をおすすめする理由</h3>
      <ul class="reasons-long">${reasonItems}</ul>
    </div>
    <div class="recipe-cols">
      <div>
        <h3>材料（${people}人分）</h3>
        <ul class="ingredients">${ingredients}</ul>
      </div>
      <div>
        <h3>作り方</h3>
        <p>作り方は、人気のレシピサイト「${RECIPE_SITE_NAME}」で探せます。</p>
        <a class="btn btn-primary btn-link" href="${escapeHtml(recipeSiteUrl(r.name))}" target="_blank" rel="noopener noreferrer">${RECIPE_SITE_NAME}で「${escapeHtml(recipeSearchWord(r.name))}」の作り方を見る<span aria-hidden="true"> ↗</span></a>
        <p class="link-note">外部のサイトが新しいタブで開きます（インターネット接続が必要です）。サイトに送られるのは料理名だけです。サイトのレシピは材料や分量がこの画面と異なることがあります。</p>
      </div>
    </div>`;

  $("recipe").hidden = false;
  $("recipe").scrollIntoView({ behavior: "smooth" });
}

// ---------------------------------------------------------------------
// ボタンなどの操作をつなぐ
// ---------------------------------------------------------------------
// 画像を選んだら追加する（同じ画像をもう一度選べるよう、選択欄は空に戻す）
for (const id of ["imageInput", "cameraInput"]) {
  $(id).addEventListener("change", (e) => {
    addImages(e.target.files);
    e.target.value = "";
  });
}
$("ocrBtn").addEventListener("click", readFlyers);
$("saleList").addEventListener("change", () => { syncPeriodsFromChecks(); updateSaleCount(); saveConditions(); });
$("clearSale").addEventListener("click", () => {
  document.querySelectorAll('input[name="sale"]').forEach((c) => { c.checked = false; });
  salePeriods = null; // 期間つきの特売もやめる
  renderFlyerPlan();
  updateSaleCount();
  saveConditions();
});
$("resetSaved").addEventListener("click", resetSaved);
$("menuDay").addEventListener("change", () => { applyMenuDay(); saveConditions(); });
$("makeTilesBtn").addEventListener("click", makeShareTiles);
$("shareTilesBtn").addEventListener("click", shareTiles);
$("copyPromptBtn").addEventListener("click", copyPrompt);
$("applyAnswerBtn").addEventListener("click", applyPastedAnswer);

// ---------------------------------------------------------------------
// 入力した条件の保存と復元（この端末のブラウザの中だけに保存し、外部には送らない）
// ---------------------------------------------------------------------

function readSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && typeof saved === "object" ? saved : null;
  } catch (err) {
    return null; // 保存できない設定のブラウザや、壊れた内容のときは使わない
  }
}

// linkUntil：リンクで特売の食材を受け取ったときだけ渡す（特売の最終日の終わりの時刻。なければ null）。
// 入力欄のイベントから呼ばれたときはイベントが渡されるので、数値か null のときだけ使う
function saveConditions(linkUntil) {
  $("resetStatus").textContent = ""; // 条件を変えたら「消しました」のお知らせは消す
  const fromLink = typeof linkUntil === "number" || linkUntil === null;
  const sale = getCheckedSaleIds();
  const old = readSaved();
  // 特売の食材のチェックが前回と同じなら、チェックした日時と最終日は前回のままにする
  const sameSale = !fromLink && old && Array.isArray(old.sale) && old.sale.join() === sale.join();
  const data = {
    people: $("people").value,
    budget: $("budget").value,
    genre: document.querySelector('input[name="genre"]:checked').value,
    seasonMode: document.querySelector('input[name="seasonMode"]:checked').value,
    sale,
    saleSavedAt: sameSale && old.saleSavedAt ? old.saleSavedAt : Date.now(),
  };
  if (salePeriods) {
    data.salePeriods = salePeriods; // 品ごとの期間つき（このときは最終日 saleUntil を使わない）
  } else {
    const saleUntil = fromLink ? linkUntil : (sameSale ? old.saleUntil : null);
    if (typeof saleUntil === "number") data.saleUntil = saleUntil;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    // 保存できない設定のブラウザでは保存しない（アプリはそのまま使える）
  }
}

// 保存した条件を消し、入力欄を最初の状態（index.html の初期値）に戻す
function resetSaved() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    // 保存できない設定のブラウザでは、消すものもない
  }
  $("people").value = $("people").defaultValue;
  $("budget").value = $("budget").defaultValue;
  for (const radio of document.querySelectorAll('input[name="genre"], input[name="seasonMode"]')) {
    radio.checked = radio.defaultChecked;
  }
  document.querySelectorAll('input[name="sale"]').forEach((c) => { c.checked = false; });
  salePeriods = null; // 期間つきの特売もやめる
  renderFlyerPlan();
  updateSaleCount();
  $("linkNotice").hidden = true;
  $("resetStatus").textContent = "保存した条件を消し、入力欄を最初の状態に戻しました。";
}

// 保存された値が選択肢にあるときだけ、そのラジオボタンを選ぶ
function checkRadio(name, value) {
  const radio = [...document.querySelectorAll(`input[name="${name}"]`)].find((r) => r.value === value);
  if (radio) radio.checked = true;
}

function restoreConditions() {
  const saved = readSaved();
  if (!saved) return;
  const people = Number(saved.people);
  if (Number.isInteger(people) && people >= 1 && people <= 10) $("people").value = people;
  const budget = Number(saved.budget);
  if (Number.isFinite(budget) && budget >= 100) $("budget").value = budget;
  checkRadio("genre", saved.genre);
  checkRadio("seasonMode", saved.seasonMode);

  // 品ごとの期間つきの特売：終わっていない期間だけを戻し、今日に特売の食材をチェックする。
  // すべて終わっていたら、特売の食材は戻さない
  if (saved.salePeriods) {
    salePeriods = cleanPeriods(saved.salePeriods);
    if (salePeriods) renderFlyerPlan(startOfDay(Date.now()));
    return;
  }

  // 特売の食材のチェック：リンクで受け取ったもの（最終日あり）は最終日が終わるまで、それ以外は7日未満のときだけ戻す
  const keepMs = SALE_KEEP_DAYS * 24 * 60 * 60 * 1000;
  const saleValid = typeof saved.saleUntil === "number"
    ? Date.now() <= saved.saleUntil
    : Date.now() - Number(saved.saleSavedAt) < keepMs;
  if (Array.isArray(saved.sale) && saleValid) {
    for (const cb of document.querySelectorAll('input[name="sale"]')) {
      cb.checked = saved.sale.includes(cb.value);
    }
    updateSaleCount();
  }
}

// ---------------------------------------------------------------------
// リンクで特売の食材を受け取る
//   期間なし：index.html?sale=pork,chicken&until=2026-12-20（until の日が終わると消える）
//   品ごとの期間つき：index.html?sale=pork:2026-12-16~2026-12-18,chicken:2026-12-17
// Claude などでチラシを読んだ結果を、リンクや QR コード、答えの貼り付けでスマホに渡すために使う
// ---------------------------------------------------------------------

// その日の始め（0時）・終わり（23時59分59秒）の時刻
function startOfDay(time) {
  const d = new Date(time);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
function endOfDay(time) {
  const d = new Date(time);
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}

// 「2026-12-20」のような日付を、その日の始めの時刻にする。おかしな日付は null
function parseDay(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((text || "").trim());
  if (!m) return null;
  const day = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (day.getMonth() !== Number(m[2]) - 1 || day.getDate() !== Number(m[3])) return null; // 2月30日など
  return day.getTime();
}

// 「2026-12-20」のような日付を、その日の終わりの時刻にする。おかしな日付は null
function parseUntil(text) {
  const day = parseDay(text);
  return day === null ? null : endOfDay(day);
}

// リンクの中身を読む。期間つきの品が1つでもあれば ranges（[id, 始め, 終わり] の一覧）を返す
function readSaleLink(params) {
  if (!params.has(SALE_LINK_PARAM)) return null;
  const known = new Set(SALE_ITEMS.map((item) => item.id));
  const maxTime = Date.now() + UNTIL_MAX_DAYS * DAY_MS;
  let until = parseUntil(params.get(UNTIL_LINK_PARAM));
  // 遠すぎる最終日は信用せず、通常どおり7日で消える扱いにする
  if (until !== null && until > maxTime) until = null;

  const plain = [];  // 期間の書いていない品
  const ranges = []; // 期間つきの品
  let hasPeriod = false;
  for (const token of params.get(SALE_LINK_PARAM).split(",")) {
    const [idText, periodText] = token.split(":");
    const id = idText.trim();
    if (!known.has(id)) continue;
    if (periodText === undefined) {
      plain.push(id);
      continue;
    }
    hasPeriod = true;
    const [fromText, toText] = periodText.split(/[~～〜]/);
    const from = parseDay(fromText);
    const to = parseDay(toText === undefined ? fromText : toText);
    // おかしな日付・逆さまの期間・遠すぎる先の品は使わない
    if (from === null || to === null || to < from || from > maxTime) continue;
    ranges.push([id, from, Math.min(endOfDay(to), maxTime)]);
  }

  if (hasPeriod && ranges.length) {
    // 期間の書いていない品は、今日から最終日（なければいちばん遅い期間の終わり）までにする
    const end = until !== null ? until : Math.max(...ranges.map((r) => r[2]));
    for (const id of plain) ranges.push([id, startOfDay(Date.now()), end]);
    return { ids: [...new Set(ranges.map((r) => r[0]))], until: null, ranges };
  }
  return { ids: [...new Set(plain)], until, ranges: null };
}

// 保存してあった期間つきの特売を確かめる（おかしな値と、終わった期間は捨てる）。何も残らなければ null
function cleanPeriods(value) {
  if (!value || typeof value !== "object") return null;
  const known = new Set(SALE_ITEMS.map((item) => item.id));
  const now = Date.now();
  const result = {};
  for (const [id, list] of Object.entries(value)) {
    if (!known.has(id) || !Array.isArray(list)) continue;
    const ok = list.filter((r) => Array.isArray(r) && r.length === 2 &&
      Number.isFinite(r[0]) && Number.isFinite(r[1]) && r[0] <= r[1] && r[1] >= now);
    if (ok.length) result[id] = ok.map((r) => [r[0], r[1]]);
  }
  return Object.keys(result).length ? result : null;
}

// 最終日を「12月20日」のように表す（今年でなければ年も付ける）
function formatUntil(time) {
  const d = new Date(time);
  const year = d.getFullYear() === new Date().getFullYear() ? "" : `${d.getFullYear()}年`;
  return `${year}${d.getMonth() + 1}月${d.getDate()}日`;
}

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];
// 日付を「12月20日（日）」のように表す
function formatDay(time) {
  return `${formatUntil(time)}（${WEEKDAYS[new Date(time).getDay()]}）`;
}

// 期間を「12月16日〜12月18日」「12月17日」のように表す
function formatPeriod([from, to]) {
  return startOfDay(from) === startOfDay(to) ? formatUntil(from) : `${formatUntil(from)}〜${formatUntil(to)}`;
}

function showLinkNotice(text, warn) {
  const notice = $("linkNotice");
  notice.textContent = text;
  notice.classList.toggle("warn", Boolean(warn));
  notice.hidden = false;
}

// その食材が、その日（始めの時刻）に特売か
function isOnSale(id, day) {
  const end = endOfDay(day);
  return (salePeriods && salePeriods[id] || []).some(([from, to]) => from <= end && to >= day);
}

// いちばん遅い期間の終わり
function lastPeriodEnd() {
  return Math.max(...Object.values(salePeriods).flat().map((r) => r[1]));
}

// 「献立を作る日」の始めの時刻（期間つきの特売がないときは今日）
function menuDayStart() {
  const value = Number($("menuDay").value);
  return salePeriods && value ? value : startOfDay(Date.now());
}

// 「献立を作る日」の選択肢を作り、選んだ日に特売の食材をチェックする。期間つきの特売がなければ隠す
function renderFlyerPlan(selectedDay) {
  const select = $("menuDay");
  const keep = selectedDay === undefined ? Number(select.value) : selectedDay;
  select.innerHTML = "";
  if (!salePeriods) {
    $("flyerPlan").hidden = true;
    return;
  }
  const now = new Date();
  const lastEnd = lastPeriodEnd();
  for (let i = 0; i < MENU_DAY_MAX; i++) {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i).getTime();
    if (day > lastEnd) break;
    const option = document.createElement("option");
    option.value = String(day);
    option.textContent = formatDay(day) + (i === 0 ? "・今日" : i === 1 ? "・明日" : "");
    select.append(option);
  }
  if ([...select.options].some((o) => Number(o.value) === keep)) select.value = String(keep);
  $("flyerPlan").hidden = false;
  applyMenuDay();
}

// 選んだ日に特売の食材だけをチェックし、その日の特売と品ごとの期間を表示する
function applyMenuDay() {
  if (!salePeriods) return;
  const day = menuDayStart();
  for (const cb of document.querySelectorAll('input[name="sale"]')) {
    cb.checked = isOnSale(cb.value, day);
  }
  updateSaleCount();
  updateFlyerPlanText();
}

function updateFlyerPlanText() {
  if (!salePeriods) return;
  const day = menuDayStart();
  const labels = SALE_ITEMS.filter((item) => isOnSale(item.id, day)).map((item) => item.label);
  $("flyerPlanText").textContent = labels.length
    ? `この日の特売の食材：${labels.join("、")}（${labels.length}件）`
    : "この日に特売の食材はありません。ほかの日を選ぶか、「特売の食材を手で選ぶ・直す」で選んでください。";
  const list = $("flyerSchedule");
  list.innerHTML = "";
  for (const item of SALE_ITEMS.filter((x) => salePeriods[x.id])) {
    const li = document.createElement("li");
    li.textContent = `${item.label}：${salePeriods[item.id].map(formatPeriod).join("、")}`;
    list.append(li);
  }
}

// 期間つきの特売があるとき、利用者がチェックを変えたら期間にも反映する。
// 外した食材はすべての日で使わない。付けた食材は、選んだ日からいちばん遅い期間の終わりまで使う
function syncPeriodsFromChecks() {
  if (!salePeriods) return;
  const day = menuDayStart();
  const end = Math.max(lastPeriodEnd(), endOfDay(day));
  for (const cb of document.querySelectorAll('input[name="sale"]')) {
    const on = isOnSale(cb.value, day);
    if (cb.checked && !on) salePeriods[cb.value] = [...(salePeriods[cb.value] || []), [day, end]];
    if (!cb.checked && on) delete salePeriods[cb.value];
  }
  if (!Object.keys(salePeriods).length) {
    salePeriods = null;
    renderFlyerPlan();
  } else {
    updateFlyerPlanText();
  }
}

// リンク（または貼り付けた答え）の特売の食材を反映する。source は「リンク」などお知らせに使う言葉
function applySaleLink(params = new URLSearchParams(location.search), source = "リンク") {
  const link = readSaleLink(params);
  if (!link) return false;
  if (source === "リンク") {
    // 住所から取り除く（再読み込みやブックマークで、古い特売をもう一度反映しないように）
    try {
      history.replaceState(null, "", location.pathname + location.hash);
    } catch (err) {
      // 取り除けない環境でもそのまま続ける
    }
  }

  if (link.ranges) {
    const now = Date.now();
    const live = link.ranges.filter((r) => r[2] >= now);
    if (!live.length) {
      const last = Math.max(...link.ranges.map((r) => r[2]));
      showLinkNotice(`${source}の特売は${formatUntil(last)}で終わっているため、反映しませんでした。`, true);
      return true;
    }
    salePeriods = {};
    for (const [id, from, to] of live) salePeriods[id] = [...(salePeriods[id] || []), [from, to]];
    renderFlyerPlan(startOfDay(now));
    saveConditions(null);
    const today = SALE_ITEMS.filter((item) => isOnSale(item.id, startOfDay(now))).map((item) => item.label);
    const todayText = today.length
      ? `今日の特売は${today.length}件（${today.join("、")}）です。`
      : "今日の特売はありません。";
    showLinkNotice(`${source}から、チラシの特売の食材を品ごとの期間つきで受け取りました（${Object.keys(salePeriods).length}品目）。${todayText}「献立を作る日」を変えると、その日の特売で提案します。期間が終わった品は自動で外れます。`);
    return true;
  }

  if (link.until !== null && link.until < Date.now()) {
    showLinkNotice(`${source}の特売は${formatUntil(link.until)}で終わっているため、反映しませんでした。`, true);
    return true;
  }
  if (!link.ids.length) {
    showLinkNotice(`${source}に、このアプリで使える特売の食材が入っていなかったため、反映しませんでした。`, true);
    return true;
  }
  salePeriods = null;
  renderFlyerPlan();
  for (const cb of document.querySelectorAll('input[name="sale"]')) {
    cb.checked = link.ids.includes(cb.value);
  }
  updateSaleCount();
  saveConditions(link.until);
  const names = SALE_ITEMS.filter((item) => link.ids.includes(item.id)).map((item) => item.label).join("、");
  let untilText = "";
  if (link.until !== null) {
    untilText = `${formatUntil(link.until)}が終わると消えます。`;
  }
  showLinkNotice(`${source}から特売の食材を${link.ids.length}件チェックしました（${names}）。${untilText}「特売の食材を手で選ぶ・直す」で確認・変更できます。`);
  return true;
}

// ---------------------------------------------------------------------
// Claude アプリでチラシを読んでもらう（画像を分けて共有 → 依頼文をコピー → 答えのリンクを開く・貼り付ける）
// 画像は利用者が共有したときだけ Claude アプリに送られる（このアプリが自分で送ることはない）
// ---------------------------------------------------------------------

function clearShareFiles() {
  for (const url of tileUrls) URL.revokeObjectURL(url);
  tileUrls = [];
  shareFiles = [];
  $("shareTilesBtn").hidden = true;
  $("tileLinks").hidden = true;
  $("tileLinks").innerHTML = "";
  $("tileStatus").textContent = "";
  $("tileStatus").classList.remove("error");
}

function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("encode"))), "image/jpeg", 0.9);
  });
}

// 細かい文字が読めるよう、チラシの画像を何枚かに分ける（境目は少し重ねる）。
// 描き直した画像なので、撮影場所などの付加情報は入らない
async function makeShareTiles() {
  clearShareFiles();
  const status = $("tileStatus");
  status.textContent = "画像を分けています…";
  $("makeTilesBtn").disabled = true;
  // 合計が上限（10枚）に収まるよう、1枚を分ける数を決める：1枚なら6つ（3×2）、2枚なら4つ（2×2）、3枚以上なら2つ
  const perImage = [6, 4, 2, 1].find((n) => flyerImages.length * n <= SHARE_MAX_FILES) || 1;
  const files = [];
  try {
    for (const [i, image] of flyerImages.entries()) {
      const img = await loadImage(image.file);
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      let cols = 1;
      let rows = 1;
      if (w > TILE_MIN_SIZE || h > TILE_MIN_SIZE) {
        if (perImage === 6) [cols, rows] = w >= h ? [3, 2] : [2, 3];
        else if (perImage === 4) [cols, rows] = [2, 2];
        else if (perImage === 2) [cols, rows] = w >= h ? [2, 1] : [1, 2]; // 長い方を半分にする
      }
      const tw = Math.ceil(w / cols);
      const th = Math.ceil(h / rows);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x0 = Math.max(0, Math.round(c * tw - tw * TILE_OVERLAP));
          const y0 = Math.max(0, Math.round(r * th - th * TILE_OVERLAP));
          const x1 = Math.min(w, Math.round((c + 1) * tw + tw * TILE_OVERLAP));
          const y1 = Math.min(h, Math.round((r + 1) * th + th * TILE_OVERLAP));
          const canvas = document.createElement("canvas");
          canvas.width = x1 - x0;
          canvas.height = y1 - y0;
          canvas.getContext("2d").drawImage(img, x0, y0, x1 - x0, y1 - y0, 0, 0, x1 - x0, y1 - y0);
          const blob = await canvasToBlob(canvas);
          files.push(new File([blob], `chirashi${i + 1}-${files.length + 1}.jpg`, { type: "image/jpeg" }));
        }
      }
    }
  } catch (err) {
    status.textContent = "画像を分けられませんでした。画像を選び直してください。";
    status.classList.add("error");
    $("makeTilesBtn").disabled = flyerImages.length === 0;
    return;
  }
  shareFiles = files;
  $("makeTilesBtn").disabled = flyerImages.length === 0;

  if (navigator.canShare && navigator.canShare({ files })) {
    $("shareTilesBtn").hidden = false;
    status.textContent = `${files.length}枚に分けました。「Claude アプリに共有する」を押し、共有先で Claude を選んでください。`;
  } else {
    showTileLinks();
    status.textContent = `${files.length}枚に分けました。このブラウザは画像の共有に対応していないため、下の画像を1枚ずつ保存して、Claude アプリで添付してください。`;
  }
}

// 共有できないときのために、分けた画像を保存できるよう並べる
function showTileLinks() {
  const list = $("tileLinks");
  list.innerHTML = "";
  for (const file of shareFiles) {
    const url = URL.createObjectURL(file);
    tileUrls.push(url);
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = url;
    a.download = file.name;
    const pic = document.createElement("img");
    pic.src = url;
    pic.alt = `${file.name} を保存`;
    a.append(pic);
    li.append(a);
    list.append(li);
  }
  list.hidden = false;
}

async function shareTiles() {
  const status = $("tileStatus");
  status.classList.remove("error");
  try {
    await navigator.share({ files: shareFiles, title: "チラシの画像" });
    status.textContent = "共有しました。次に「依頼文をコピーする」を押して、Claude アプリで画像と一緒に送ってください。";
  } catch (err) {
    if (err && err.name === "AbortError") {
      status.textContent = "共有を取り消しました。もう一度「Claude アプリに共有する」を押せます。";
      return;
    }
    showTileLinks();
    // 原因を調べられるよう、ブラウザが返したエラーの種類も出す
    const reason = err && err.name ? `（エラーの種類：${err.name}）` : "";
    status.textContent = `共有できませんでした${reason}。下の画像を1枚ずつ保存して、Claude アプリで添付してください。`;
    status.classList.add("error");
  }
}

// 日付を「2026-12-20」の形にする
function isoDay(time) {
  const d = new Date(time);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// Claude アプリに送る依頼文（今日の日付・読み取る食材・答えの形を入れる）
function buildClaudePrompt() {
  const now = new Date();
  const today = startOfDay(now);
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime();
  const base = location.href.split(/[?#]/)[0];
  const items = SALE_ITEMS.map((item) => `${item.id}=${item.label}`).join("、");
  return [
    "献立ナビ（献立を提案するアプリ）に特売の食材を渡したいので、添付したスーパーのチラシの画像を読んでください。画像は、チラシを細かく分けたものです。",
    "",
    `■今日：${formatUntil(today)}（${WEEKDAYS[now.getDay()]}）、${isoDay(today)}`,
    "",
    "■読み取る食材（id=名前）",
    items,
    "",
    "■ルール",
    "1. 上の食材に当てはまる特売の品だけを選ぶ。総菜・弁当・お菓子・調味料など、料理の材料にならない品は選ばない。",
    "2. 品ごとに特売の期間を読み、「20日限り」「19・20日限り」「16水▶18金」などを年月日にする。期間が書いていない品は、チラシ全体の期間にする。",
    "3. 今日より前に終わっている品は入れない。",
    "4. 同じ食材が別の日にもあるときは、別々に書く（例：pork:2026-12-17,pork:2026-12-20~2026-12-21）。",
    "5. 読み取りに自信がない品は入れず、一覧で「不確か」と書く。",
    "",
    "■答え方",
    "最初に、次の形のリンクを1つだけ書いてください。期間が1日だけなら「id:年-月-日」、何日か続くなら「id:始めの日~終わりの日」と書き、品ごとにカンマでつなぎます。",
    `${base}?sale=pork:${isoDay(today)}~${isoDay(tomorrow)},chicken:${isoDay(today)}`,
    "そのあとに、読み取った品の一覧（食材・品名・価格・期間）を短く書いてください。",
  ].join("\n");
}

async function copyPrompt() {
  const text = buildClaudePrompt();
  const area = $("promptText");
  area.value = text;
  area.hidden = false;
  const status = $("copyStatus");
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = "依頼文をコピーしました。Claude アプリで、共有した画像と一緒に貼り付けて送ってください。";
  } catch (err) {
    // コピーできない環境（http で開いたときなど）では、文を選んだ状態にして手でコピーしてもらう
    area.focus();
    area.select();
    status.textContent = "自動でコピーできませんでした。下の文を長押しし、すべて選択してコピーしてください。";
  }
}

// Claude の答えを貼り付けたら、その中のリンク（sale=…）を探して反映する
function applyPastedAnswer() {
  const error = $("answerError");
  error.textContent = "";
  const match = /(?:^|[?&\s(（「])(sale=[^\s<>"'）)\]」]+)/.exec($("answerInput").value);
  if (!match) {
    error.textContent = "答えの中にリンク（sale=…）が見つかりませんでした。Claude の答えをすべてコピーして貼り付けてください。";
    return;
  }
  applySaleLink(new URLSearchParams(match[1]), "貼り付けた答え");
  $("answerInput").value = "";
  $("linkNotice").scrollIntoView({ behavior: "smooth", block: "center" });
}

// 条件の入力欄を変えたら保存する（数字は入力の途中でも保存する）
for (const id of ["people", "budget"]) $(id).addEventListener("input", saveConditions);
for (const radio of document.querySelectorAll('input[name="genre"], input[name="seasonMode"]')) {
  radio.addEventListener("change", saveConditions);
}

// 読み取り結果を確認しないまま提案しようとしたら、アプリ内で確認する
function requestSuggest(reshuffle = false) {
  pendingReshuffle = reshuffle;
  if (ocrResult && !ocrResult.skipped) {
    $("pendingNotice").hidden = false;
    $("pendingNotice").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  $("pendingNotice").hidden = true;
  suggest(reshuffle);
}
$("applyAndSuggest").addEventListener("click", () => { applyOcrResult(); suggest(pendingReshuffle); });
$("suggestWithout").addEventListener("click", () => {
  // 今回の読み取り結果は反映せずに提案する（確認欄は残すので、あとから反映もできる）
  if (ocrResult) ocrResult.skipped = true;
  $("pendingNotice").hidden = true;
  suggest(pendingReshuffle);
});
$("suggestBtn").addEventListener("click", () => requestSuggest(false));
// 「ほかの献立を見る」も、その時点の入力欄の条件を読み直して提案する（前に出した料理はなるべく避ける）
$("reshuffleBtn").addEventListener("click", () => requestSuggest(true));
$("backBtn").addEventListener("click", () => {
  $("recipe").hidden = true;
  $("results").scrollIntoView({ behavior: "smooth" });
});

showToday();
renderSaleList();
restoreConditions();
applySaleLink();
renderImages();
