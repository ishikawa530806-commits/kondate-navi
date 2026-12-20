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

async function readFlyers() {
  const error = $("ocrError");
  error.textContent = "";
  discardOcrResult();
  const total = flyerImages.length;
  if (total === 0) return;

  $("ocrBtn").disabled = true;
  $("ocrProgress").hidden = false;
  setProgress(0, "文字認識の準備をしています…（初めての場合は数十秒かかることがあります）");

  let worker = null;
  let current = 0;
  try {
    let Tesseract;
    try {
      Tesseract = await loadTesseract();
      // 同梱の部品を使うときは、処理部品・日本語データも同梱のものを読む（外部へのデータ取得をしない）
      const paths = USE_BUNDLED_OCR
        ? { workerPath: bundledUrl("worker.min.js"), corePath: bundledUrl("core/"), langPath: bundledUrl("lang"), workerBlobURL: false }
        : {};
      worker = await Tesseract.createWorker("jpn", 1, {
        ...paths,
        logger: (m) => {
          if (m.status === "recognizing text") {
            setProgress(((current + m.progress) / total) * 100,
              `画像${current + 1} / ${total}枚目を読み取っています…（${Math.round(m.progress * 100)}%）`);
          }
        },
      });
      // まばらに並んだ文字を探す読み方（チラシに向いている）
      await worker.setParameters({ tessedit_pageseg_mode: "11" });
    } catch (err) {
      throw new Error("文字認識の部品を読み込めませんでした。インターネットに接続して、もう一度お試しください。");
    }

    const perImage = [];
    for (current = 0; current < total; current++) {
      const img = flyerImages[current];
      setProgress((current / total) * 100, `画像${current + 1} / ${total}枚目を準備しています…`);
      try {
        const canvas = await imageToCanvas(img.file);
        const { data } = await worker.recognize(canvas);
        perImage.push({
          no: current + 1, name: img.file.name,
          conf: Math.round(data.confidence),
          chars: data.text.replace(/\s+/g, "").length,
          found: findFlyerItems(data.text),
        });
      } catch (err) {
        perImage.push({ no: current + 1, name: img.file.name, failed: true, conf: 0, chars: 0, found: [] });
      }
    }
    ocrResult = buildOcrResult(perImage);
    renderOcrResult();
  } catch (err) {
    error.textContent = err.message;
  } finally {
    if (worker) await worker.terminate();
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
  return { people, budget, genre, season: getSeason(new Date()), useSeason, saleIds: getCheckedSaleIds() };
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
  const { people, budget, genre, season, useSeason, saleIds } = lastConditions;
  currentPicks = pickRecipes(lastConditions, shownIds);
  // まだ出していない料理だけでは足りず、前に出した料理が入ったら、記録をここからやり直す
  const pickedIds = currentPicks.map((p) => p.recipe.id);
  const repeated = pickedIds.some((id) => shownIds.includes(id));
  shownIds = repeated ? pickedIds : [...shownIds, ...pickedIds];

  const genreText = genre === "omakase" ? "おまかせ" : GENRE_NAMES[genre];
  const saleText = saleIds.length ? `・特売の食材${saleIds.length}件` : "";
  const seasonText = useSeason ? SEASON_NAMES[season] : `${SEASON_NAMES[season]}（旬は考慮しない）`;
  $("resultSummary").textContent =
    `${seasonText}・${people}人分・予算${budget.toLocaleString()}円・${genreText}${saleText} の条件で選びました。料理を選ぶと作り方が見られます。`;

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
      <div class="dish-img ${escapeHtml(r.genre)}" aria-hidden="true">${dishIllustration(r)}</div>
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
// 料理の種類ごとのイラスト（献立カードとレシピに表示する）
// ---------------------------------------------------------------------

// 料理の種類。料理名を上から順に調べ、最初に当てはまったものにする
//   words   : 料理名にこの言葉が含まれていれば、その種類
//   exclude : （任意）料理名にこの言葉が含まれていれば、その種類にはしない（例：「回鍋肉」は「鍋」ではない）
//   mainFoods: （任意）主な食材（MAIN_FOODS の id）がこれなら、その種類
// どれにも当てはまらない料理は「肉料理・おかず」（main）
const DISH_KINDS = [
  { id: "curry",    label: "カレー", words: ["カレー", "ハヤシ", "ハッシュド"] },
  { id: "don",      label: "丼もの", words: ["丼", "ロコモコ"] },
  { id: "gratin",   label: "グラタン・オーブン料理", words: ["グラタン", "ドリア", "ラザニア", "キッシュ", "ポットパイ", "チーズ焼き", "ミートローフ", "パン粉焼き"],
    exclude: ["スープ"] },
  { id: "noodle",   label: "麺類", words: ["うどん", "そば", "そうめん", "ラーメン", "麺", "冷やし中華", "タンメン"], exclude: ["甜麺醤"] },
  { id: "salad",    label: "サラダ・和え物", words: ["サラダ", "和え", "おひたし", "酢の物", "浅漬け", "漬け", "マリネ", "カプレーゼ", "冷ややっこ",
    "棒棒鶏", "よだれ鶏", "カルパッチョ", "バーニャカウダ", "納豆", "おかかポン酢"], exclude: ["南蛮漬け", "茶漬け"] },
  { id: "pasta",    label: "パスタ", words: ["パスタ", "スパゲッティ", "ナポリタン", "カルボナーラ", "ペペロンチーノ", "ジェノベーゼ", "マカロニ"],
    exclude: ["ミルクスープ"] },
  { id: "bread",    label: "パン", words: ["トースト", "サンド", "マフィン"] },
  { id: "soup",     label: "汁物・スープ", words: ["汁", "スープ", "吸い物", "ポタージュ", "ミネストローネ", "チャウダー", "ガスパチョ", "雑煮", "酸辣湯"] },
  { id: "nabe",     label: "鍋・煮込み", words: ["鍋", "おでん", "すき焼き", "水炊き", "しゃぶ", "湯豆腐", "フォンデュ", "ポトフ", "シチュー", "煮込み",
    "ボルシチ", "芋煮", "ストロガノフ", "ロールキャベツ"], exclude: ["回鍋肉"] },
  { id: "rice",     label: "ご飯もの", words: ["ご飯", "ごはん", "炊き込み", "チャーハン", "ピラフ", "リゾット", "おにぎり", "寿司", "めし", "おこわ",
    "がゆ", "パエリア", "オムライス", "茶漬け", "ライス", "飯"] },
  { id: "fried",    label: "揚げ物", words: ["揚げ", "天ぷら", "フライ", "カツ", "とんかつ", "コロッケ", "春巻き", "油淋鶏", "竜田", "南蛮", "大学いも"],
    exclude: ["油揚げ", "厚揚げ", "フライパン"] },
  { id: "dumpling", label: "餃子・点心", words: ["餃子", "しゅうまい", "ワンタン", "大根もち"] },
  { id: "egg",      label: "卵料理", words: ["オムレツ", "卵焼き", "だし巻き", "かに玉", "ニラ玉", "卵とじ", "とん平焼き", "エッグ", "ピカタ"] },
  { id: "stirfry",  label: "炒め物", words: ["炒め", "チャンプルー", "回鍋肉", "青椒肉絲", "八宝菜", "麻婆", "エビチリ", "えびマヨ", "チリソース", "酢豚",
    "きんぴら", "アヒージョ"] },
  { id: "nimono",   label: "煮物", words: ["煮", "肉じゃが", "卯の花", "あんかけ", "甘酢あん", "ふろふき", "ラタトゥイユ"] },
  { id: "fish",     label: "魚料理", mainFoods: ["fish", "seafood"] },
  { id: "main",     label: "肉料理・おかず", words: [] },
];

function findDishKind(recipe) {
  const kind = DISH_KINDS.find((k) => {
    if (k.exclude && k.exclude.some((w) => recipe.name.includes(w))) return false;
    if (k.words && k.words.some((w) => recipe.name.includes(w))) return true;
    return Boolean(k.mainFoods && k.mainFoods.includes(MAIN_FOOD_OF.get(recipe.id)));
  });
  return kind ? kind.id : "main";
}
const DISH_KIND_OF = new Map(RECIPES.map((r) => [r.id, findDishKind(r)]));

// イラスト（SVG）。色は style.css の --ill-… の名前を使う（i-○○ のクラスで色を付ける）
//   i-o : 輪郭の線を付ける　i-l : 線だけ（塗らない）　i-steam : 湯気　i-stick : 箸
const gyoza = (x) =>
  `<path class="i-noodle i-o" d="M${x} 86 Q${x + 14} 52 ${x + 42} 70 Q${x + 32} 92 ${x} 86 Z"/>` +
  `<path class="i-l" opacity=".45" d="M${x + 14} 70 l3 6 M${x + 22} 65 l2 7 M${x + 31} 65 l0 7"/>`;
const PLATE = `<ellipse class="i-plate i-o" cx="80" cy="78" rx="66" ry="27"/><ellipse class="i-l" opacity=".2" cx="80" cy="76" rx="50" ry="18"/>`;
const DISH_ILLUSTRATIONS = {
  don: `<path class="i-bowl2 i-o" d="M66 98 L69 108 H91 L94 98 Z"/>
    <path class="i-bowl2 i-o" d="M24 56 C26 90 50 101 80 101 C110 101 134 90 136 56 Z"/>
    <path class="i-l" opacity=".3" d="M34 74 C54 84 106 84 126 74"/>
    <ellipse class="i-rice i-o" cx="80" cy="56" rx="56" ry="12"/>
    <path class="i-brown i-o" d="M38 56 C40 44 58 40 70 46 C78 38 96 38 104 46 C114 42 124 48 122 56 C104 64 56 64 38 56 Z"/>
    <path class="i-l" opacity=".5" d="M72 45 L69 58 M88 43 L87 59 M104 47 L104 58"/>
    <path class="i-yellow i-o" d="M52 52 C56 44 68 44 72 50 C68 58 56 58 52 52 Z"/>
    <circle class="i-green i-o" cx="96" cy="50" r="4"/><circle class="i-green i-o" cx="112" cy="52" r="3"/>`,
  rice: `<path class="i-bowl i-o" d="M70 97 L72 106 H88 L90 97 Z"/>
    <path class="i-bowl i-o" d="M40 62 C42 90 58 99 80 99 C102 99 118 90 120 62 Z"/>
    <path class="i-l" opacity=".3" d="M46 76 C62 84 98 84 114 76"/>
    <path class="i-rice i-o" d="M42 63 C44 40 60 30 80 30 C100 30 116 40 118 63 C100 67 60 67 42 63 Z"/>
    <path class="i-l" opacity=".45" d="M60 46 l4 -2 M74 39 l4 1 M90 43 l3 3 M101 52 l4 -1 M66 56 l3 2 M84 53 l4 0"/>
    <path class="i-stick" d="M98 16 L136 64"/><path class="i-stick" d="M108 12 L144 58"/>`,
  curry: `${PLATE}
    <path class="i-rice i-o" d="M28 76 C28 58 50 50 72 54 C78 64 78 86 72 96 C48 98 28 90 28 76 Z"/>
    <path class="i-l" opacity=".45" d="M40 68 l4 -1 M52 62 l4 1 M48 80 l3 2 M60 72 l4 0"/>
    <path class="i-brown i-o" d="M72 54 C100 48 134 58 132 76 C130 92 100 100 72 96 C78 86 78 64 72 54 Z"/>
    <rect class="i-orange i-o" x="88" y="62" width="12" height="10" rx="3"/>
    <rect class="i-yellow i-o" x="108" y="72" width="12" height="10" rx="3"/>
    <rect class="i-dark i-o" x="90" y="80" width="11" height="9" rx="3"/>`,
  noodle: `<path class="i-bowl i-o" d="M66 99 L69 108 H91 L94 99 Z"/>
    <path class="i-bowl i-o" d="M22 58 C24 92 50 102 80 102 C110 102 136 92 138 58 Z"/>
    <path class="i-l" opacity=".35" d="M40 82 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6"/>
    <ellipse class="i-brown i-o" cx="80" cy="58" rx="58" ry="12"/>
    <path class="i-noodle-l" d="M42 60 C50 52 58 66 66 58 C74 50 82 66 90 58 C98 50 106 64 114 58"/>
    <ellipse class="i-plate i-o" cx="52" cy="56" rx="9" ry="4.5"/><path class="i-l" d="M49 56 q3 -3 6 0" opacity=".6"/>
    <circle class="i-green i-o" cx="68" cy="54" r="3"/><circle class="i-green i-o" cx="76" cy="57" r="2.5"/>
    <path class="i-noodle-l" d="M94 56 C93 42 96 30 100 22"/><path class="i-noodle-l" d="M102 56 C102 42 105 30 109 22"/>
    <path class="i-stick" d="M80 22 L144 12"/><path class="i-stick" d="M82 29 L146 21"/>`,
  pasta: `${PLATE}
    <ellipse class="i-noodle i-o" cx="78" cy="70" rx="40" ry="17"/>
    <path class="i-l" opacity=".5" d="M46 68 C60 60 96 60 110 68 M50 74 C66 66 92 66 106 74 M58 80 C70 74 88 74 98 80"/>
    <path class="i-red i-o" d="M60 62 C64 52 94 52 98 62 C90 69 68 69 60 62 Z"/>
    <path class="i-green i-o" d="M80 56 C84 50 92 50 92 54 C88 58 84 58 80 56 Z"/>`,
  soup: `<path class="i-bowl2 i-o" d="M68 98 L71 106 H89 L92 98 Z"/>
    <path class="i-bowl2 i-o" d="M28 62 C30 92 54 100 80 100 C106 100 130 92 132 62 Z"/>
    <ellipse class="i-soup i-o" cx="80" cy="62" rx="52" ry="11"/>
    <rect class="i-plate i-o" x="56" y="57" width="10" height="8" rx="2"/><rect class="i-plate i-o" x="72" y="60" width="9" height="7" rx="2"/>
    <circle class="i-green i-o" cx="94" cy="61" r="3.5"/><circle class="i-green i-o" cx="103" cy="58" r="3"/>
    <path class="i-steam" d="M62 44 C56 36 68 30 62 20 M80 42 C74 34 86 28 80 16 M98 44 C92 36 104 30 98 20"/>`,
  nabe: `<ellipse class="i-bowl i-o" cx="22" cy="70" rx="9" ry="6"/><ellipse class="i-bowl i-o" cx="138" cy="70" rx="9" ry="6"/>
    <path class="i-bowl i-o" d="M26 60 C26 92 50 104 80 104 C110 104 134 92 134 60 Z"/>
    <path class="i-l" opacity=".3" d="M34 78 C54 86 106 86 126 78"/>
    <path class="i-plate i-o" d="M22 60 C28 40 52 32 80 32 C108 32 132 40 138 60 C112 67 48 67 22 60 Z"/>
    <path class="i-l" opacity=".3" d="M40 50 C56 44 104 44 120 50"/>
    <ellipse class="i-bowl i-o" cx="80" cy="31" rx="10" ry="5"/>
    <path class="i-steam" d="M42 30 C37 22 47 18 42 8 M118 30 C113 22 123 18 118 8"/>`,
  nimono: `<path class="i-bowl2 i-o" d="M70 96 L72 104 H88 L90 96 Z"/>
    <path class="i-bowl2 i-o" d="M30 64 C34 90 54 98 80 98 C106 98 126 90 130 64 Z"/>
    <ellipse class="i-dark i-o" cx="80" cy="64" rx="50" ry="10"/>
    <path class="i-yellow i-o" d="M46 64 C42 50 58 42 68 50 C74 58 66 68 56 68 Z"/>
    <path class="i-orange i-o" d="M70 62 L82 42 L94 62 Z"/>
    <path class="i-brown i-o" d="M92 62 C94 50 112 48 114 60 C108 68 96 68 92 62 Z"/>
    <circle class="i-green i-o" cx="102" cy="48" r="4"/><circle class="i-green i-o" cx="64" cy="46" r="3.5"/>`,
  fish: `<rect class="i-plate i-o" x="12" y="58" width="136" height="44" rx="9"/>
    <path class="i-brown i-o" d="M30 80 C44 64 86 62 108 74 L130 62 L125 80 L130 96 L108 86 C86 96 44 94 30 80 Z"/>
    <circle class="i-plate i-o" cx="43" cy="77" r="3"/>
    <path class="i-l" d="M55 70 C51 76 51 84 55 90"/>
    <path class="i-l" opacity=".45" d="M72 70 l-4 18 M86 70 l-4 18 M100 72 l-4 15"/>
    <path class="i-green i-o" d="M114 100 C116 92 128 90 132 96 C128 102 118 104 114 100 Z"/>`,
  stirfry: `<rect class="i-pan i-o" x="118" y="52" width="40" height="10" rx="5" transform="rotate(-14 118 57)"/>
    <ellipse class="i-pan i-o" cx="70" cy="72" rx="58" ry="29"/>
    <ellipse class="i-pan2" cx="70" cy="70" rx="47" ry="21"/>
    <path class="i-green i-o" d="M38 66 C44 56 58 60 56 68 C50 74 40 72 38 66 Z"/>
    <rect class="i-orange i-o" x="60" y="56" width="14" height="7" rx="2" transform="rotate(18 67 60)"/>
    <path class="i-brown i-o" d="M76 72 C82 62 100 64 98 74 C92 80 80 80 76 72 Z"/>
    <path class="i-plate i-o" d="M50 78 C54 72 66 74 64 80 C60 84 52 84 50 78 Z"/>
    <rect class="i-green i-o" x="86" y="58" width="14" height="6" rx="3" transform="rotate(-24 93 61)"/>
    <path class="i-red i-o" d="M100 76 C104 72 112 74 110 79 C106 82 101 81 100 76 Z"/>
    <path class="i-steam" d="M44 40 q6 -6 0 -12 M70 36 q6 -6 0 -12 M96 40 q6 -6 0 -12"/>`,
  fried: `${PLATE}
    <path class="i-green i-o" d="M94 74 C98 56 130 54 136 70 C128 84 104 86 94 74 Z"/>
    <path class="i-l" opacity=".4" d="M102 70 l24 -5 M104 76 l24 -5"/>
    <path class="i-brown i-o" d="M34 78 C28 68 38 58 48 62 C54 54 66 60 64 68 C72 72 68 84 58 84 C52 92 38 88 34 78 Z"/>
    <path class="i-brown i-o" d="M58 66 C58 54 72 50 80 56 C90 54 94 66 88 72 C90 82 76 86 70 80 C60 82 54 74 58 66 Z"/>
    <path class="i-brown i-o" d="M66 88 C62 80 72 74 80 78 C88 74 96 82 92 88 C94 96 80 100 74 96 C66 98 62 92 66 88 Z"/>
    <path class="i-l" opacity=".45" d="M44 72 l1 1 M54 78 l1 1 M70 62 l1 1 M80 66 l1 1 M76 86 l1 1"/>
    <path class="i-yellow i-o" d="M100 92 C104 84 118 84 122 92 Z"/>`,
  salad: `<path class="i-plate i-o" d="M70 98 L72 104 H88 L90 98 Z"/>
    <path class="i-plate i-o" d="M24 62 C28 92 52 100 80 100 C108 100 132 92 136 62 Z"/>
    <path class="i-green i-o" d="M28 64 C24 48 42 38 54 46 C58 32 80 28 88 40 C98 30 120 34 120 48 C132 46 138 58 132 64 C100 70 60 70 28 64 Z"/>
    <path class="i-l" opacity=".4" d="M46 58 l8 -8 M78 54 l2 -12 M104 56 l-6 -8"/>
    <circle class="i-red i-o" cx="60" cy="56" r="8"/><circle class="i-red i-o" cx="100" cy="52" r="7"/>
    <circle class="i-yellow i-o" cx="81" cy="60" r="5"/>`,
  main: `${PLATE}
    <path class="i-brown i-o" d="M38 74 C38 60 60 54 78 56 C96 58 104 66 102 76 C100 88 78 92 60 90 C46 88 38 82 38 74 Z"/>
    <path class="i-dark i-o" d="M48 68 C54 58 90 58 94 68 C86 76 56 76 48 68 Z"/>
    <circle class="i-green i-o" cx="114" cy="66" r="8"/><circle class="i-green i-o" cx="124" cy="73" r="7"/>
    <path class="i-orange i-o" d="M106 84 C112 78 126 80 126 86 C120 92 110 92 106 84 Z"/>`,
  gratin: `<rect class="i-bowl i-o" x="10" y="62" width="22" height="11" rx="5"/><rect class="i-bowl i-o" x="128" y="62" width="22" height="11" rx="5"/>
    <path class="i-bowl i-o" d="M24 62 C24 92 46 100 80 100 C114 100 136 92 136 62 Z"/>
    <ellipse class="i-yellow i-o" cx="80" cy="62" rx="56" ry="17"/>
    <ellipse class="i-brown" cx="60" cy="59" rx="9" ry="4"/><ellipse class="i-brown" cx="92" cy="66" rx="11" ry="4"/>
    <ellipse class="i-brown" cx="106" cy="56" rx="6" ry="3"/><ellipse class="i-brown" cx="72" cy="69" rx="5" ry="2.5"/>
    <circle class="i-green" cx="82" cy="55" r="2.5"/><circle class="i-green" cx="66" cy="64" r="2"/>
    <path class="i-steam" d="M60 40 C54 32 66 26 60 16 M100 40 C94 32 106 26 100 16"/>`,
  bread: `<ellipse class="i-plate i-o" cx="80" cy="94" rx="62" ry="14"/>
    <path class="i-brown i-o" d="M46 94 L46 50 C34 48 32 30 50 25 C62 17 98 17 110 25 C128 30 126 48 114 50 L114 94 Z"/>
    <path class="i-noodle i-o" d="M53 90 L53 46 C44 44 44 32 54 30 C66 24 94 24 106 30 C116 32 116 44 107 46 L107 90 Z"/>
    <rect class="i-yellow i-o" x="69" y="48" width="22" height="15" rx="3"/>`,
  egg: `${PLATE}
    <path class="i-yellow i-o" d="M26 74 C38 52 122 52 134 74 C122 94 38 94 26 74 Z"/>
    <path class="i-red-l" d="M48 72 q6 -7 12 0 t12 0 t12 0 t12 0 t12 0"/>
    <path class="i-l" opacity=".3" d="M42 84 C62 90 98 90 118 84"/>
    <circle class="i-green i-o" cx="122" cy="92" r="5"/>`,
  dumpling: `${PLATE}${gyoza(26)}${gyoza(56)}${gyoza(86)}`,
};

function dishIllustration(recipe) {
  const art = DISH_ILLUSTRATIONS[DISH_KIND_OF.get(recipe.id)] || DISH_ILLUSTRATIONS.main;
  return `<svg class="dish-svg" viewBox="0 0 160 120" focusable="false" aria-hidden="true">${art}</svg>`;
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
    <div class="dish-img large ${escapeHtml(r.genre)}" aria-hidden="true">${dishIllustration(r)}</div>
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
$("saleList").addEventListener("change", () => { updateSaleCount(); saveConditions(); });
$("clearSale").addEventListener("click", () => {
  document.querySelectorAll('input[name="sale"]').forEach((c) => { c.checked = false; });
  updateSaleCount();
  saveConditions();
});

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

function saveConditions() {
  const sale = getCheckedSaleIds();
  const old = readSaved();
  // 特売の食材のチェックが前回と同じなら、チェックした日時は前回のままにする
  const sameSale = old && Array.isArray(old.sale) && old.sale.join() === sale.join();
  const data = {
    people: $("people").value,
    budget: $("budget").value,
    genre: document.querySelector('input[name="genre"]:checked').value,
    seasonMode: document.querySelector('input[name="seasonMode"]:checked').value,
    sale,
    saleSavedAt: sameSale && old.saleSavedAt ? old.saleSavedAt : Date.now(),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    // 保存できない設定のブラウザでは保存しない（アプリはそのまま使える）
  }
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

  const keepMs = SALE_KEEP_DAYS * 24 * 60 * 60 * 1000;
  if (Array.isArray(saved.sale) && Date.now() - Number(saved.saleSavedAt) < keepMs) {
    for (const cb of document.querySelectorAll('input[name="sale"]')) {
      cb.checked = saved.sale.includes(cb.value);
    }
    updateSaleCount();
  }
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
renderImages();
