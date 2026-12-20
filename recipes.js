// =====================================================================
// レシピ集
// ---------------------------------------------------------------------
// 1つのレシピは次の項目を持ちます。
//   id          : レシピを区別するための英字の名前（重複しないように）
//   name        : 料理名
//   genre       : "washoku"（和食） / "chuka"（中華） / "yoshoku"（洋食）
//   seasons     : 旬の季節。"spring" "summer" "autumn" "winter" または "all"（通年）
//   cost        : 1人分のおおよその食材費（円）
//   time        : 調理時間の目安（分）
//   emoji       : 画像の代わりに表示するイラスト
//   ingredients : 材料（2人分）。[材料名, 分量, 単位] の形
//                 分量が null のときは単位の文字（「少々」「適量」）だけを表示します
//   （作り方はアプリに持たず、レシピサイトで料理名を検索したページを案内する。版 3.9 で削除）
// =====================================================================

const RECIPES = [
  // ------------------------------ 和食 ------------------------------
  {
    id: "nikujaga", name: "肉じゃが", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 300, time: 30, emoji: "🥔",
    ingredients: [
      ["牛こま切れ肉", 150, "g"], ["じゃがいも", 2, "個"], ["玉ねぎ", 1, "個"],
      ["にんじん", 0.5, "本"], ["サラダ油", 0.5, "大さじ"], ["水", 200, "ml"],
      ["砂糖", 1.5, "大さじ"], ["みりん", 1.5, "大さじ"], ["醤油", 2, "大さじ"],
    ],
  },
  {
    id: "sake-shioyaki", name: "鮭の塩焼き", genre: "washoku",
    seasons: ["autumn"], cost: 250, time: 15, emoji: "🐟",
    ingredients: [
      ["甘塩鮭", 2, "切れ"], ["大根（おろし用）", 4, "cm"], ["醤油", null, "少々"],
    ],
  },
  {
    id: "shogayaki", name: "豚の生姜焼き", genre: "washoku",
    seasons: ["all"], cost: 300, time: 15, emoji: "🐖",
    ingredients: [
      ["豚ロース薄切り肉", 200, "g"], ["玉ねぎ", 0.5, "個"], ["キャベツ", 2, "枚"],
      ["しょうが（すりおろし）", 1, "かけ"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"],
      ["酒", 1, "大さじ"], ["サラダ油", 0.5, "大さじ"],
    ],
  },
  {
    id: "buri-daikon", name: "ぶり大根", genre: "washoku",
    seasons: ["winter"], cost: 400, time: 40, emoji: "🐟",
    ingredients: [
      ["ぶり（切り身）", 2, "切れ"], ["大根", 0.25, "本"], ["しょうが", 1, "かけ"],
      ["水", 300, "ml"], ["酒", 3, "大さじ"], ["砂糖", 1.5, "大さじ"],
      ["みりん", 2, "大さじ"], ["醤油", 2.5, "大さじ"],
    ],
  },
  {
    id: "chikuzenni", name: "筑前煮", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 300, time: 40, emoji: "🥕",
    ingredients: [
      ["鶏もも肉", 150, "g"], ["れんこん", 100, "g"], ["ごぼう", 0.5, "本"],
      ["にんじん", 0.5, "本"], ["しいたけ", 4, "枚"], ["こんにゃく", 0.5, "枚"],
      ["サラダ油", 0.5, "大さじ"], ["だし汁", 200, "ml"], ["砂糖", 1, "大さじ"],
      ["みりん", 1.5, "大さじ"], ["醤油", 2, "大さじ"],
    ],
  },
  {
    id: "bukkake-udon", name: "ぶっかけうどん", genre: "washoku",
    seasons: ["summer"], cost: 200, time: 15, emoji: "🍜",
    ingredients: [
      ["冷凍うどん", 2, "玉"], ["めんつゆ（3倍濃縮）", 4, "大さじ"], ["冷水", 120, "ml"],
      ["温泉卵", 2, "個"], ["きゅうり", 0.5, "本"], ["大葉", 4, "枚"],
      ["天かす", 2, "大さじ"], ["小ねぎ", null, "適量"],
    ],
  },
  {
    id: "takenoko-gohan", name: "たけのこご飯", genre: "washoku",
    seasons: ["spring"], cost: 200, time: 70, emoji: "🍚",
    ingredients: [
      ["米", 2, "合"], ["たけのこ（水煮）", 150, "g"], ["油揚げ", 1, "枚"],
      ["にんじん", 30, "g"], ["醤油", 1.5, "大さじ"], ["酒", 1, "大さじ"],
      ["みりん", 1, "大さじ"], ["だし汁", null, "適量"],
    ],
  },
  {
    id: "oyakodon", name: "親子丼", genre: "washoku",
    seasons: ["all"], cost: 250, time: 20, emoji: "🍳",
    ingredients: [
      ["鶏もも肉", 150, "g"], ["玉ねぎ", 0.5, "個"], ["卵", 3, "個"],
      ["ご飯", 2, "杯分"], ["だし汁", 150, "ml"], ["醤油", 2, "大さじ"],
      ["みりん", 2, "大さじ"], ["砂糖", 1, "小さじ"], ["三つ葉", null, "適量"],
    ],
  },
  {
    id: "saba-misoni", name: "さばの味噌煮", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 250, time: 25, emoji: "🐟",
    ingredients: [
      ["さば（切り身）", 2, "切れ"], ["しょうが", 1, "かけ"], ["水", 150, "ml"],
      ["酒", 3, "大さじ"], ["砂糖", 1.5, "大さじ"], ["みりん", 1, "大さじ"],
      ["味噌", 2, "大さじ"],
    ],
  },
  {
    id: "reishabu", name: "冷しゃぶサラダ", genre: "washoku",
    seasons: ["summer"], cost: 350, time: 20, emoji: "🥗",
    ingredients: [
      ["豚しゃぶしゃぶ用肉", 200, "g"], ["レタス", 3, "枚"], ["きゅうり", 1, "本"],
      ["トマト", 1, "個"], ["酒（ゆで用）", 1, "大さじ"], ["ごまドレッシング", 3, "大さじ"],
    ],
  },
  {
    id: "tonjiru", name: "具だくさん豚汁", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 200, time: 30, emoji: "🍲",
    ingredients: [
      ["豚バラ薄切り肉", 100, "g"], ["大根", 150, "g"], ["にんじん", 50, "g"],
      ["ごぼう", 50, "g"], ["こんにゃく", 0.25, "枚"], ["長ねぎ", 0.5, "本"],
      ["ごま油", 1, "小さじ"], ["だし汁", 600, "ml"], ["味噌", 3, "大さじ"],
    ],
  },
  {
    id: "asari-sakamushi", name: "あさりの酒蒸し", genre: "washoku",
    seasons: ["spring"], cost: 300, time: 10, emoji: "🐚",
    ingredients: [
      ["あさり（砂抜き済み）", 300, "g"], ["にんにく", 1, "かけ"], ["酒", 50, "ml"],
      ["バター", 10, "g"], ["醤油", 1, "小さじ"], ["小ねぎ", null, "適量"],
    ],
  },
  {
    id: "teriyaki", name: "鶏の照り焼き", genre: "washoku",
    seasons: ["all"], cost: 250, time: 20, emoji: "🍗",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"],
      ["砂糖", 1, "大さじ"], ["酒", 1, "大さじ"], ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "karaage", name: "鶏の唐揚げ", genre: "washoku",
    seasons: ["all"], cost: 250, time: 30, emoji: "🍗",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["しょうが（すりおろし）", 1, "かけ"], ["にんにく（すりおろし）", 1, "かけ"],
      ["醤油", 1.5, "大さじ"], ["酒", 1, "大さじ"], ["片栗粉", 4, "大さじ"],
      ["揚げ油", null, "適量"], ["レモン（くし切り）", 2, "切れ"],
    ],
  },
  {
    id: "niku-dofu", name: "肉豆腐", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 300, time: 20, emoji: "🍲",
    ingredients: [
      ["牛こま切れ肉", 150, "g"], ["木綿豆腐", 1, "丁"], ["長ねぎ", 1, "本"],
      ["しらたき", 100, "g"], ["サラダ油", 1, "小さじ"], ["だし汁", 200, "ml"],
      ["醤油", 2.5, "大さじ"], ["みりん", 2, "大さじ"], ["砂糖", 1, "大さじ"],
    ],
  },
  {
    id: "buri-teriyaki", name: "ぶりの照り焼き", genre: "washoku",
    seasons: ["winter"], cost: 400, time: 20, emoji: "🐟",
    ingredients: [
      ["ぶり（切り身）", 2, "切れ"], ["塩", null, "少々"], ["小麦粉", 2, "小さじ"],
      ["サラダ油", 1, "小さじ"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"],
      ["酒", 1, "大さじ"], ["砂糖", 2, "小さじ"],
    ],
  },
  {
    id: "tori-soboro", name: "鶏そぼろ丼", genre: "washoku",
    seasons: ["all"], cost: 200, time: 20, emoji: "🍚",
    ingredients: [
      ["鶏ひき肉", 150, "g"], ["しょうが（すりおろし）", 1, "かけ"], ["醤油", 2, "大さじ"],
      ["砂糖", 1, "大さじ"], ["みりん", 1, "大さじ"], ["酒", 1, "大さじ"],
      ["卵", 2, "個"], ["砂糖（いりたまご用）", 1, "小さじ"], ["塩", null, "少々"],
      ["ご飯", 2, "杯分"], ["小ねぎ", null, "適量"],
    ],
  },
  {
    id: "tempura", name: "えびと野菜の天ぷら", genre: "washoku",
    seasons: ["spring"], cost: 400, time: 40, emoji: "🍤",
    ingredients: [
      ["えび（殻付き）", 6, "尾"], ["たけのこ（水煮）", 80, "g"], ["菜の花", 0.5, "束"],
      ["玉ねぎ", 0.5, "個"], ["大葉", 4, "枚"], ["天ぷら粉", 80, "g"],
      ["冷水", 130, "ml"], ["揚げ油", null, "適量"], ["天つゆ（めんつゆ）", null, "適量"],
    ],
  },
  {
    id: "chanchan-yaki", name: "鮭のちゃんちゃん焼き", genre: "washoku",
    seasons: ["autumn"], cost: 350, time: 25, emoji: "🐟",
    ingredients: [
      ["生鮭", 2, "切れ"], ["塩こしょう", null, "少々"], ["キャベツ", 3, "枚"],
      ["玉ねぎ", 0.5, "個"], ["にんじん", 40, "g"], ["しめじ", 0.5, "パック"],
      ["味噌", 2, "大さじ"], ["みりん", 1, "大さじ"], ["酒", 1, "大さじ"],
      ["砂糖", 1, "小さじ"], ["サラダ油", 1, "小さじ"], ["バター", 10, "g"],
    ],
  },
  {
    id: "yosenabe", name: "寄せ鍋", genre: "washoku",
    seasons: ["winter"], cost: 450, time: 30, emoji: "🍲",
    ingredients: [
      ["鶏もも肉", 150, "g"], ["えび（殻付き）", 4, "尾"], ["白菜", 250, "g"],
      ["長ねぎ", 1, "本"], ["しいたけ", 4, "枚"], ["木綿豆腐", 0.5, "丁"],
      ["だし汁", 800, "ml"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"], ["塩", 0.5, "小さじ"],
    ],
  },
  {
    id: "gyudon", name: "牛丼", genre: "washoku",
    seasons: ["all"], cost: 300, time: 20, emoji: "🍚",
    ingredients: [
      ["牛こま切れ肉", 200, "g"], ["玉ねぎ", 1, "個"], ["しょうが", 1, "かけ"],
      ["だし汁", 150, "ml"], ["醤油", 2.5, "大さじ"], ["みりん", 2, "大さじ"],
      ["砂糖", 1, "大さじ"], ["酒", 2, "大さじ"], ["ご飯", 2, "杯分"], ["紅しょうが", null, "適量"],
    ],
  },
  {
    id: "shinjaga-tori", name: "新じゃがと鶏の甘辛煮", genre: "washoku",
    seasons: ["spring"], cost: 250, time: 30, emoji: "🥔",
    ingredients: [
      ["じゃがいも（新じゃが）", 300, "g"], ["鶏もも肉", 200, "g"], ["サラダ油", 1, "小さじ"],
      ["水", 150, "ml"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"],
      ["砂糖", 1, "大さじ"], ["酒", 1, "大さじ"],
    ],
  },
  {
    id: "goya-champuru", name: "ゴーヤチャンプルー", genre: "washoku",
    seasons: ["summer"], cost: 250, time: 15, emoji: "🥒",
    ingredients: [
      ["ゴーヤ", 0.5, "本"], ["塩（ゴーヤ用）", null, "少々"], ["豚バラ薄切り肉", 100, "g"],
      ["木綿豆腐", 0.5, "丁"], ["卵", 2, "個"], ["ごま油", 1, "大さじ"],
      ["顆粒和風だし", 0.5, "小さじ"], ["醤油", 1, "小さじ"], ["塩こしょう", null, "少々"],
      ["かつお節", null, "適量"],
    ],
  },

  {
    id: "nanohana-karashiae", name: "菜の花のからし和え", genre: "washoku",
    seasons: ["spring"], cost: 150, time: 10, emoji: "🌼",
    ingredients: [
      ["菜の花", 1, "束"], ["醤油", 1, "大さじ"], ["だし汁", 1, "大さじ"], ["練りからし", 0.5, "小さじ"],
    ],
  },
  {
    id: "takenoko-tosani", name: "たけのこの土佐煮", genre: "washoku",
    seasons: ["spring"], cost: 200, time: 25, emoji: "🎋",
    ingredients: [
      ["ゆでたけのこ", 200, "g"], ["だし汁", 200, "ml"], ["醤油", 1.5, "大さじ"], ["みりん", 1.5, "大さじ"],
      ["砂糖", 1, "小さじ"], ["かつお節", 5, "g"],
    ],
  },
  {
    id: "wakatake-ni", name: "若竹煮", genre: "washoku",
    seasons: ["spring"], cost: 250, time: 25, emoji: "🎋",
    ingredients: [
      ["ゆでたけのこ", 150, "g"], ["生わかめ", 40, "g"], ["だし汁", 300, "ml"], ["薄口醤油", 1, "大さじ"],
      ["みりん", 1, "大さじ"], ["木の芽", null, "適量"],
    ],
  },
  {
    id: "sawara-saikyoyaki", name: "さわらの西京焼き", genre: "washoku",
    seasons: ["spring"], cost: 350, time: 15, emoji: "🐟",
    ingredients: [
      ["さわら", 2, "切れ"], ["白味噌", 3, "大さじ"], ["みりん", 1, "大さじ"], ["砂糖", 1, "小さじ"],
    ],
  },
  {
    id: "harukyabetsu-asari", name: "春キャベツとあさりの蒸し煮", genre: "washoku",
    seasons: ["spring"], cost: 300, time: 15, emoji: "🥬",
    ingredients: [
      ["春キャベツ", 0.25, "個"], ["あさり（砂抜き済み）", 200, "g"], ["酒", 3, "大さじ"], ["バター", 10, "g"],
      ["醤油", 1, "小さじ"],
    ],
  },
  {
    id: "shinjaga-nikkorogashi", name: "新じゃがの煮っころがし", genre: "washoku",
    seasons: ["spring"], cost: 150, time: 25, emoji: "🥔",
    ingredients: [
      ["新じゃがいも（小）", 10, "個"], ["サラダ油", 1, "大さじ"], ["水", 200, "ml"], ["砂糖", 1.5, "大さじ"],
      ["醤油", 2, "大さじ"], ["みりん", 1, "大さじ"],
    ],
  },
  {
    id: "shintamanegi-okaka", name: "新玉ねぎのおかかポン酢", genre: "washoku",
    seasons: ["spring"], cost: 100, time: 10, emoji: "🧅",
    ingredients: [
      ["新玉ねぎ", 1, "個"], ["ポン酢", 2, "大さじ"], ["かつお節", 3, "g"], ["小ねぎ", 1, "本"],
    ],
  },
  {
    id: "endomame-gohan", name: "豆ごはん", genre: "washoku",
    seasons: ["spring"], cost: 150, time: 60, emoji: "🫛",
    ingredients: [
      ["米", 1.5, "合"], ["グリーンピース（さやから出したもの）", 80, "g"], ["酒", 1, "大さじ"], ["塩", 0.5, "小さじ"],
      ["水", 270, "ml"],
    ],
  },
  {
    id: "hotaruika-sumiso", name: "ほたるいかの酢味噌和え", genre: "washoku",
    seasons: ["spring"], cost: 300, time: 10, emoji: "🦑",
    ingredients: [
      ["ボイルほたるいか", 100, "g"], ["わけぎ", 3, "本"], ["白味噌", 2, "大さじ"], ["酢", 1, "大さじ"],
      ["砂糖", 1, "小さじ"], ["練りからし", null, "少々"],
    ],
  },
  {
    id: "kinome-dengaku", name: "豆腐の木の芽田楽", genre: "washoku",
    seasons: ["spring"], cost: 150, time: 20, emoji: "🍢",
    ingredients: [
      ["木綿豆腐", 1, "丁"], ["白味噌", 3, "大さじ"], ["砂糖", 1, "大さじ"], ["みりん", 1, "大さじ"],
      ["木の芽", 6, "枚"],
    ],
  },
  {
    id: "asari-misoshiru", name: "あさりの味噌汁", genre: "washoku",
    seasons: ["spring"], cost: 150, time: 15, emoji: "🥣",
    ingredients: [
      ["あさり（砂抜き済み）", 150, "g"], ["水", 400, "ml"], ["味噌", 1.5, "大さじ"], ["小ねぎ", 1, "本"],
    ],
  },
  {
    id: "sakura-ebi-kakiage", name: "新玉ねぎと桜えびのかき揚げ", genre: "washoku",
    seasons: ["spring"], cost: 250, time: 20, emoji: "🍤",
    ingredients: [
      ["新玉ねぎ", 0.5, "個"], ["桜えび", 10, "g"], ["三つ葉", 0.5, "束"], ["天ぷら粉", 50, "g"],
      ["冷水", 80, "ml"], ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "kinusaya-tamagotoji", name: "絹さやの卵とじ", genre: "washoku",
    seasons: ["spring"], cost: 120, time: 10, emoji: "🫛",
    ingredients: [
      ["絹さや", 60, "g"], ["卵", 2, "個"], ["だし汁", 150, "ml"], ["醤油", 1, "大さじ"],
      ["みりん", 1, "大さじ"],
    ],
  },
  {
    id: "tai-meshi", name: "鯛めし", genre: "washoku",
    seasons: ["spring"], cost: 450, time: 70, emoji: "🐟",
    ingredients: [
      ["米", 1.5, "合"], ["鯛の切り身", 2, "切れ"], ["だし汁", 270, "ml"], ["薄口醤油", 1, "大さじ"],
      ["酒", 1, "大さじ"], ["塩", null, "少々"], ["三つ葉", null, "適量"],
    ],
  },
  {
    id: "fuki-nimono", name: "ふきと油揚げの煮物", genre: "washoku",
    seasons: ["spring"], cost: 200, time: 30, emoji: "🌿",
    ingredients: [
      ["ふき", 2, "本"], ["油揚げ", 1, "枚"], ["だし汁", 200, "ml"], ["薄口醤油", 1, "大さじ"],
      ["みりん", 1, "大さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "sasami-nanohana-umeae", name: "鶏ささみと菜の花の梅和え", genre: "washoku",
    seasons: ["spring"], cost: 200, time: 15, emoji: "🌼",
    ingredients: [
      ["鶏ささみ", 2, "本"], ["菜の花", 0.5, "束"], ["梅干し", 2, "個"], ["醤油", 1, "小さじ"],
      ["みりん", 1, "小さじ"], ["酒", 1, "大さじ"],
    ],
  },
  {
    id: "shinjaga-soboro", name: "新じゃがのそぼろ煮", genre: "washoku",
    seasons: ["spring"], cost: 200, time: 25, emoji: "🥔",
    ingredients: [
      ["新じゃがいも", 3, "個"], ["鶏ひき肉", 100, "g"], ["だし汁", 250, "ml"], ["醤油", 1.5, "大さじ"],
      ["砂糖", 1, "大さじ"], ["みりん", 1, "大さじ"], ["片栗粉", 1, "小さじ"],
    ],
  },
  {
    id: "kabu-asazuke", name: "かぶの浅漬け", genre: "washoku",
    seasons: ["spring", "winter"], cost: 100, time: 10, emoji: "🥬",
    ingredients: [
      ["かぶ", 2, "個"], ["かぶの葉", 1, "個分"], ["塩", 0.5, "小さじ"], ["昆布", 3, "cm"],
      ["ゆずの皮", null, "少々"],
    ],
  },
  {
    id: "aspara-butamaki", name: "アスパラの豚肉巻き", genre: "washoku",
    seasons: ["spring"], cost: 300, time: 20, emoji: "🥓",
    ingredients: [
      ["グリーンアスパラ", 6, "本"], ["豚バラ薄切り肉", 6, "枚"], ["醤油", 1.5, "大さじ"], ["みりん", 1.5, "大さじ"],
      ["砂糖", 1, "小さじ"], ["サラダ油", 1, "小さじ"], ["小麦粉", null, "適量"],
    ],
  },
  {
    id: "chirashizushi", name: "ちらし寿司", genre: "washoku",
    seasons: ["spring"], cost: 400, time: 60, emoji: "🍣",
    ingredients: [
      ["米", 1.5, "合"], ["すし酢", 3, "大さじ"], ["干ししいたけ", 2, "枚"], ["にんじん", 0.25, "本"],
      ["れんこん", 50, "g"], ["卵", 2, "個"], ["むきえび", 80, "g"], ["絹さや", 6, "枚"],
      ["醤油", 1, "大さじ"], ["砂糖", 1, "大さじ"],
    ],
  },
  {
    id: "hamaguri-ushiojiru", name: "はまぐりのお吸い物", genre: "washoku",
    seasons: ["spring"], cost: 400, time: 15, emoji: "🐚",
    ingredients: [
      ["はまぐり（砂抜き済み）", 6, "個"], ["水", 400, "ml"], ["昆布", 5, "cm"], ["酒", 1, "大さじ"],
      ["薄口醤油", 1, "小さじ"], ["三つ葉", null, "適量"],
    ],
  },
  {
    id: "udo-kinpira", name: "うどの皮のきんぴら", genre: "washoku",
    seasons: ["spring"], cost: 150, time: 15, emoji: "🌿",
    ingredients: [
      ["うど", 1, "本"], ["ごま油", 1, "大さじ"], ["醤油", 1, "大さじ"], ["みりん", 1, "大さじ"],
      ["白いりごま", 1, "小さじ"], ["一味唐辛子", null, "少々"],
    ],
  },
  {
    id: "shirasu-don", name: "しらす丼", genre: "washoku",
    seasons: ["spring"], cost: 300, time: 5, emoji: "🍚",
    ingredients: [
      ["ご飯", 2, "膳"], ["しらす", 80, "g"], ["小ねぎ", 2, "本"], ["卵黄", 2, "個"],
      ["醤油", null, "適量"], ["刻みのり", null, "適量"],
    ],
  },
  {
    id: "sayaendo-gomaae", name: "スナップえんどうのごま和え", genre: "washoku",
    seasons: ["spring"], cost: 150, time: 10, emoji: "🫛",
    ingredients: [
      ["スナップえんどう", 12, "本"], ["白すりごま", 2, "大さじ"], ["砂糖", 1, "小さじ"], ["醤油", 2, "小さじ"],
    ],
  },
  {
    id: "somen", name: "そうめん（薬味たっぷり）", genre: "washoku",
    seasons: ["summer"], cost: 150, time: 10, emoji: "🍜",
    ingredients: [
      ["そうめん", 3, "束"], ["めんつゆ（3倍濃縮）", 70, "ml"], ["冷水", 210, "ml"], ["小ねぎ", 2, "本"],
      ["みょうが", 1, "個"], ["大葉", 4, "枚"], ["しょうが", 1, "かけ"],
    ],
  },
  {
    id: "hiyajiru", name: "冷や汁", genre: "washoku",
    seasons: ["summer"], cost: 200, time: 20, emoji: "🥒",
    ingredients: [
      ["ご飯", 2, "膳"], ["きゅうり", 1, "本"], ["木綿豆腐", 0.5, "丁"], ["さば缶（水煮）", 0.5, "缶"],
      ["味噌", 2, "大さじ"], ["白すりごま", 2, "大さじ"], ["冷水", 300, "ml"], ["大葉", 4, "枚"],
    ],
  },
  {
    id: "nasu-agebitashi", name: "なすの揚げびたし", genre: "washoku",
    seasons: ["summer"], cost: 150, time: 20, emoji: "🍆",
    ingredients: [
      ["なす", 3, "本"], ["めんつゆ（3倍濃縮）", 50, "ml"], ["水", 100, "ml"], ["しょうが", 1, "かけ"],
      ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "yakinasu", name: "焼きなす", genre: "washoku",
    seasons: ["summer"], cost: 120, time: 20, emoji: "🍆",
    ingredients: [
      ["なす", 3, "本"], ["しょうが", 1, "かけ"], ["かつお節", 3, "g"], ["醤油", null, "適量"],
    ],
  },
  {
    id: "aji-tataki", name: "あじのたたき", genre: "washoku",
    seasons: ["summer"], cost: 300, time: 15, emoji: "🐟",
    ingredients: [
      ["あじ（刺身用・三枚おろし）", 2, "尾分"], ["長ねぎ", 5, "cm"], ["しょうが", 1, "かけ"], ["大葉", 4, "枚"],
      ["醤油", null, "適量"],
    ],
  },
  {
    id: "aji-nanbanzuke", name: "あじの南蛮漬け", genre: "washoku",
    seasons: ["summer"], cost: 300, time: 30, emoji: "🐟",
    ingredients: [
      ["小あじ", 8, "尾"], ["玉ねぎ", 0.5, "個"], ["にんじん", 0.25, "本"], ["ピーマン", 1, "個"],
      ["酢", 100, "ml"], ["砂糖", 2, "大さじ"], ["醤油", 2, "大さじ"], ["水", 50, "ml"],
      ["片栗粉", null, "適量"], ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "okura-natto", name: "オクラ納豆", genre: "washoku",
    seasons: ["summer"], cost: 100, time: 5, emoji: "🫛",
    ingredients: [
      ["オクラ", 6, "本"], ["納豆", 2, "パック"], ["醤油", 1, "小さじ"], ["かつお節", null, "適量"],
    ],
  },
  {
    id: "kyuri-asazuke", name: "きゅうりの浅漬け", genre: "washoku",
    seasons: ["summer"], cost: 80, time: 10, emoji: "🥒",
    ingredients: [
      ["きゅうり", 2, "本"], ["塩", 0.5, "小さじ"], ["昆布", 3, "cm"], ["赤唐辛子", 0.5, "本"],
    ],
  },
  {
    id: "tomato-ohitashi", name: "トマトのおひたし", genre: "washoku",
    seasons: ["summer"], cost: 120, time: 15, emoji: "🍅",
    ingredients: [
      ["トマト", 2, "個"], ["だし汁", 150, "ml"], ["薄口醤油", 1, "大さじ"], ["みりん", 1, "大さじ"],
      ["大葉", 2, "枚"],
    ],
  },
  {
    id: "unagi-don", name: "うな丼", genre: "washoku",
    seasons: ["summer"], cost: 900, time: 10, emoji: "🍱",
    ingredients: [
      ["うなぎの蒲焼き", 1, "尾"], ["ご飯", 2, "膳"], ["蒲焼きのたれ（付属）", 2, "袋"], ["酒", 1, "大さじ"],
      ["粉山椒", null, "少々"],
    ],
  },
  {
    id: "torimune-kyuri-umeae", name: "鶏むね肉ときゅうりの梅和え", genre: "washoku",
    seasons: ["summer"], cost: 200, time: 20, emoji: "🥒",
    ingredients: [
      ["鶏むね肉", 1, "枚"], ["きゅうり", 1, "本"], ["梅干し", 2, "個"], ["醤油", 1, "小さじ"],
      ["ごま油", 1, "小さじ"], ["酒", 1, "大さじ"], ["砂糖", 1, "小さじ"],
    ],
  },
  {
    id: "zaru-soba", name: "ざるそば", genre: "washoku",
    seasons: ["summer"], cost: 200, time: 10, emoji: "🥢",
    ingredients: [
      ["そば（乾麺）", 200, "g"], ["めんつゆ（3倍濃縮）", 70, "ml"], ["冷水", 210, "ml"], ["小ねぎ", 2, "本"],
      ["わさび", null, "少々"], ["刻みのり", null, "適量"],
    ],
  },
  {
    id: "goya-okaka", name: "ゴーヤのおかか炒め", genre: "washoku",
    seasons: ["summer"], cost: 150, time: 15, emoji: "🥒",
    ingredients: [
      ["ゴーヤ", 1, "本"], ["ごま油", 1, "大さじ"], ["醤油", 1, "大さじ"], ["みりん", 1, "大さじ"],
      ["かつお節", 5, "g"], ["塩", null, "少々"],
    ],
  },
  {
    id: "edamame-gohan", name: "枝豆と塩昆布の混ぜご飯", genre: "washoku",
    seasons: ["summer"], cost: 120, time: 10, emoji: "🫛",
    ingredients: [
      ["ご飯", 2, "膳"], ["枝豆（さやつき）", 150, "g"], ["塩昆布", 10, "g"], ["白いりごま", 1, "小さじ"],
    ],
  },
  {
    id: "kamonasu-dengaku", name: "なす田楽", genre: "washoku",
    seasons: ["summer"], cost: 150, time: 20, emoji: "🍆",
    ingredients: [
      ["なす", 2, "本"], ["味噌", 2, "大さじ"], ["砂糖", 1, "大さじ"], ["みりん", 1, "大さじ"],
      ["サラダ油", 2, "大さじ"], ["白いりごま", null, "少々"],
    ],
  },
  {
    id: "tori-shiokoji-yaki", name: "鶏むね肉の塩こうじ焼き", genre: "washoku",
    seasons: ["all"], cost: 200, time: 20, emoji: "🍗",
    ingredients: [
      ["鶏むね肉", 1, "枚"], ["塩こうじ", 2, "大さじ"], ["サラダ油", 1, "小さじ"], ["レタス", 2, "枚"],
    ],
  },
  {
    id: "hiyayakko-3shu", name: "冷ややっこ（薬味のせ）", genre: "washoku",
    seasons: ["summer"], cost: 100, time: 5, emoji: "🧊",
    ingredients: [
      ["絹ごし豆腐", 1, "丁"], ["みょうが", 1, "個"], ["小ねぎ", 1, "本"], ["しょうが", 1, "かけ"],
      ["かつお節", null, "適量"], ["醤油", null, "適量"],
    ],
  },
  {
    id: "toumorokoshi-gohan", name: "とうもろこしご飯", genre: "washoku",
    seasons: ["summer"], cost: 150, time: 60, emoji: "🌽",
    ingredients: [
      ["米", 1.5, "合"], ["とうもろこし", 1, "本"], ["酒", 1, "大さじ"], ["塩", 0.5, "小さじ"],
      ["水", 270, "ml"], ["バター", 10, "g"],
    ],
  },
  {
    id: "buta-shabu-somen", name: "豚しゃぶのぶっかけそうめん", genre: "washoku",
    seasons: ["summer"], cost: 300, time: 15, emoji: "🍜",
    ingredients: [
      ["そうめん", 3, "束"], ["豚ロースしゃぶしゃぶ用肉", 150, "g"], ["トマト", 1, "個"], ["きゅうり", 0.5, "本"],
      ["めんつゆ（3倍濃縮）", 60, "ml"], ["冷水", 150, "ml"], ["大葉", 4, "枚"],
    ],
  },
  {
    id: "nasu-misoitame", name: "なすと豚肉の味噌炒め", genre: "washoku",
    seasons: ["summer"], cost: 250, time: 15, emoji: "🍆",
    ingredients: [
      ["なす", 2, "本"], ["豚こま切れ肉", 150, "g"], ["ピーマン", 2, "個"], ["味噌", 1.5, "大さじ"],
      ["砂糖", 1, "大さじ"], ["酒", 1, "大さじ"], ["醤油", 1, "小さじ"], ["サラダ油", 2, "大さじ"],
    ],
  },
  {
    id: "katsuo-tataki", name: "かつおのたたき", genre: "washoku",
    seasons: ["summer", "autumn"], cost: 450, time: 10, emoji: "🐟",
    ingredients: [
      ["かつおのたたき（市販）", 200, "g"], ["玉ねぎ", 0.25, "個"], ["にんにく", 1, "かけ"], ["大葉", 4, "枚"],
      ["小ねぎ", 2, "本"], ["ポン酢", 3, "大さじ"],
    ],
  },
  {
    id: "zucchini-agebitashi", name: "夏野菜の焼きびたし", genre: "washoku",
    seasons: ["summer"], cost: 200, time: 20, emoji: "🫑",
    ingredients: [
      ["なす", 1, "本"], ["ズッキーニ", 0.5, "本"], ["パプリカ", 0.5, "個"], ["オクラ", 4, "本"],
      ["めんつゆ（3倍濃縮）", 50, "ml"], ["水", 100, "ml"], ["サラダ油", 2, "大さじ"],
    ],
  },
  {
    id: "sasami-shiso-cheese", name: "鶏ささみの大葉チーズ巻き", genre: "washoku",
    seasons: ["summer"], cost: 200, time: 20, emoji: "🌿",
    ingredients: [
      ["鶏ささみ", 4, "本"], ["大葉", 4, "枚"], ["スライスチーズ", 2, "枚"], ["小麦粉", null, "適量"],
      ["サラダ油", 1, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "myoga-amazu", name: "みょうがの甘酢漬け", genre: "washoku",
    seasons: ["summer"], cost: 150, time: 10, emoji: "🌸",
    ingredients: [
      ["みょうが", 6, "個"], ["酢", 50, "ml"], ["砂糖", 2, "大さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "sanma-shioyaki", name: "さんまの塩焼き", genre: "washoku",
    seasons: ["autumn"], cost: 250, time: 20, emoji: "🐟",
    ingredients: [
      ["さんま", 2, "尾"], ["塩", 0.5, "小さじ"], ["大根（おろし用）", 4, "cm"], ["すだち", 1, "個"],
      ["醤油", null, "少々"],
    ],
  },
  {
    id: "sanma-kabayaki", name: "さんまの蒲焼き", genre: "washoku",
    seasons: ["autumn"], cost: 250, time: 20, emoji: "🐟",
    ingredients: [
      ["さんま（三枚おろし）", 2, "尾分"], ["片栗粉", null, "適量"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"],
      ["砂糖", 1, "大さじ"], ["サラダ油", 1, "大さじ"], ["白いりごま", null, "少々"],
    ],
  },
  {
    id: "kinoko-takikomi", name: "きのこの炊き込みご飯", genre: "washoku",
    seasons: ["autumn"], cost: 200, time: 70, emoji: "🍄",
    ingredients: [
      ["米", 1.5, "合"], ["しめじ", 0.5, "パック"], ["まいたけ", 0.5, "パック"], ["油揚げ", 0.5, "枚"],
      ["にんじん", 0.25, "本"], ["醤油", 1.5, "大さじ"], ["酒", 1, "大さじ"], ["みりん", 1, "大さじ"],
      ["だし汁", 250, "ml"],
    ],
  },
  {
    id: "kuri-gohan", name: "栗ご飯", genre: "washoku",
    seasons: ["autumn"], cost: 350, time: 80, emoji: "🌰",
    ingredients: [
      ["米", 1, "合"], ["もち米", 0.5, "合"], ["むき栗", 150, "g"], ["酒", 1, "大さじ"],
      ["塩", 0.5, "小さじ"], ["水", 280, "ml"],
    ],
  },
  {
    id: "satoimo-nikkorogashi", name: "里いもの煮っころがし", genre: "washoku",
    seasons: ["autumn"], cost: 200, time: 35, emoji: "🥔",
    ingredients: [
      ["里いも", 6, "個"], ["だし汁", 300, "ml"], ["砂糖", 1.5, "大さじ"], ["醤油", 2, "大さじ"],
      ["みりん", 1, "大さじ"],
    ],
  },
  {
    id: "imoni", name: "芋煮（醤油味）", genre: "washoku",
    seasons: ["autumn"], cost: 350, time: 40, emoji: "🍲",
    ingredients: [
      ["里いも", 4, "個"], ["牛こま切れ肉", 150, "g"], ["こんにゃく", 0.5, "枚"], ["長ねぎ", 1, "本"],
      ["しめじ", 0.5, "パック"], ["水", 600, "ml"], ["醤油", 3, "大さじ"], ["砂糖", 1.5, "大さじ"],
      ["酒", 2, "大さじ"],
    ],
  },
  {
    id: "satsumaimo-remonni", name: "さつまいものレモン煮", genre: "washoku",
    seasons: ["autumn"], cost: 120, time: 25, emoji: "🍠",
    ingredients: [
      ["さつまいも", 1, "本"], ["水", 300, "ml"], ["砂糖", 3, "大さじ"], ["レモン汁", 1, "大さじ"],
      ["レモンの輪切り", 2, "枚"],
    ],
  },
  {
    id: "saba-shioyaki", name: "さばの塩焼き", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 200, time: 15, emoji: "🐟",
    ingredients: [
      ["さば（半身）", 1, "枚"], ["塩", 0.5, "小さじ"], ["大根（おろし用）", 4, "cm"], ["レモン", 0.25, "個"],
    ],
  },
  {
    id: "renkon-hasamiyaki", name: "れんこんのはさみ焼き", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 250, time: 25, emoji: "🪷",
    ingredients: [
      ["れんこん", 200, "g"], ["鶏ひき肉", 150, "g"], ["長ねぎ", 10, "cm"], ["片栗粉", null, "適量"],
      ["醤油", 1.5, "大さじ"], ["みりん", 1.5, "大さじ"], ["砂糖", 1, "小さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "kinpira-gobo", name: "きんぴらごぼう", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 120, time: 15, emoji: "🥕",
    ingredients: [
      ["ごぼう", 1, "本"], ["にんじん", 0.5, "本"], ["ごま油", 1, "大さじ"], ["醤油", 1.5, "大さじ"],
      ["砂糖", 1, "大さじ"], ["みりん", 1, "大さじ"], ["赤唐辛子", 0.5, "本"], ["白いりごま", 1, "小さじ"],
    ],
  },
  {
    id: "maitake-tempura", name: "まいたけの天ぷら", genre: "washoku",
    seasons: ["autumn"], cost: 150, time: 15, emoji: "🍄",
    ingredients: [
      ["まいたけ", 1, "パック"], ["天ぷら粉", 50, "g"], ["冷水", 80, "ml"], ["塩", null, "適量"],
      ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "sake-nanbanzuke", name: "鮭の南蛮漬け", genre: "washoku",
    seasons: ["autumn"], cost: 300, time: 25, emoji: "🐟",
    ingredients: [
      ["生鮭", 2, "切れ"], ["玉ねぎ", 0.5, "個"], ["にんじん", 0.25, "本"], ["ピーマン", 1, "個"],
      ["酢", 80, "ml"], ["砂糖", 2, "大さじ"], ["醤油", 2, "大さじ"], ["片栗粉", null, "適量"],
      ["サラダ油", 3, "大さじ"],
    ],
  },
  {
    id: "kinoko-nameko-jiru", name: "なめこと豆腐の味噌汁", genre: "washoku",
    seasons: ["autumn"], cost: 100, time: 10, emoji: "🥣",
    ingredients: [
      ["なめこ", 1, "袋"], ["絹ごし豆腐", 0.5, "丁"], ["だし汁", 400, "ml"], ["味噌", 1.5, "大さじ"],
      ["小ねぎ", 1, "本"],
    ],
  },
  {
    id: "kabocha-nimono", name: "かぼちゃの煮物", genre: "washoku",
    seasons: ["autumn"], cost: 150, time: 25, emoji: "🎃",
    ingredients: [
      ["かぼちゃ", 0.25, "個"], ["水", 200, "ml"], ["砂糖", 1.5, "大さじ"], ["醤油", 1, "大さじ"],
      ["みりん", 1, "大さじ"],
    ],
  },
  {
    id: "tori-kinoko-mizore", name: "鶏ときのこのみぞれ煮", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 300, time: 25, emoji: "🍄",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["しめじ", 0.5, "パック"], ["えのき", 0.5, "袋"], ["大根", 6, "cm"],
      ["だし汁", 200, "ml"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"], ["片栗粉", null, "適量"],
      ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "buta-kakuni", name: "豚の角煮", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 450, time: 120, emoji: "🐖",
    ingredients: [
      ["豚バラかたまり肉", 400, "g"], ["長ねぎ（青い部分）", 1, "本分"], ["しょうが", 1, "かけ"], ["水", 400, "ml"],
      ["酒", 100, "ml"], ["醤油", 4, "大さじ"], ["砂糖", 3, "大さじ"], ["みりん", 2, "大さじ"],
      ["ゆで卵", 2, "個"],
    ],
  },
  {
    id: "nasu-ohitashi-aki", name: "秋なすの煮びたし", genre: "washoku",
    seasons: ["autumn"], cost: 120, time: 20, emoji: "🍆",
    ingredients: [
      ["なす", 3, "本"], ["だし汁", 200, "ml"], ["醤油", 1.5, "大さじ"], ["みりん", 1.5, "大さじ"],
      ["しょうが", 1, "かけ"], ["サラダ油", 2, "大さじ"],
    ],
  },
  {
    id: "iwashi-umeni", name: "いわしの梅煮", genre: "washoku",
    seasons: ["autumn"], cost: 200, time: 30, emoji: "🐟",
    ingredients: [
      ["いわし", 4, "尾"], ["梅干し", 2, "個"], ["しょうが", 1, "かけ"], ["水", 150, "ml"],
      ["酒", 50, "ml"], ["醤油", 2, "大さじ"], ["砂糖", 1, "大さじ"], ["みりん", 1, "大さじ"],
    ],
  },
  {
    id: "kinoko-osuimono", name: "きのこのお吸い物", genre: "washoku",
    seasons: ["autumn"], cost: 120, time: 10, emoji: "🍄",
    ingredients: [
      ["しめじ", 0.5, "パック"], ["えのき", 0.5, "袋"], ["だし汁", 400, "ml"], ["薄口醤油", 1, "小さじ"],
      ["塩", null, "少々"], ["三つ葉", null, "適量"],
    ],
  },
  {
    id: "daigaku-imo", name: "大学いも", genre: "washoku",
    seasons: ["autumn"], cost: 120, time: 25, emoji: "🍠",
    ingredients: [
      ["さつまいも", 1, "本"], ["砂糖", 3, "大さじ"], ["醤油", 1, "小さじ"], ["水", 1, "大さじ"],
      ["黒いりごま", 1, "小さじ"], ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "sake-kinoko-hoilyaki", name: "鮭ときのこのホイル焼き", genre: "washoku",
    seasons: ["autumn"], cost: 300, time: 20, emoji: "🐟",
    ingredients: [
      ["生鮭", 2, "切れ"], ["しめじ", 0.5, "パック"], ["えのき", 0.5, "袋"], ["玉ねぎ", 0.25, "個"],
      ["バター", 10, "g"], ["醤油", 2, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "gobo-tori-nikomi", name: "鶏ごぼうの甘辛煮", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 250, time: 25, emoji: "🥢",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["ごぼう", 1, "本"], ["水", 150, "ml"], ["醤油", 2, "大さじ"],
      ["砂糖", 1.5, "大さじ"], ["みりん", 1, "大さじ"], ["酒", 1, "大さじ"], ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "shungiku-gomaae", name: "春菊のごま和え", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 120, time: 10, emoji: "🥬",
    ingredients: [
      ["春菊", 1, "束"], ["白すりごま", 2, "大さじ"], ["砂糖", 1, "小さじ"], ["醤油", 2, "小さじ"],
    ],
  },
  {
    id: "satoimo-ikani", name: "いかと里いもの煮物", genre: "washoku",
    seasons: ["autumn"], cost: 350, time: 35, emoji: "🦑",
    ingredients: [
      ["するめいか", 1, "杯"], ["里いも", 5, "個"], ["だし汁", 300, "ml"], ["醤油", 2, "大さじ"],
      ["砂糖", 1.5, "大さじ"], ["みりん", 1, "大さじ"], ["酒", 1, "大さじ"],
    ],
  },
  {
    id: "oden", name: "おでん", genre: "washoku",
    seasons: ["winter"], cost: 350, time: 90, emoji: "🍢",
    ingredients: [
      ["大根", 10, "cm"], ["ゆで卵", 2, "個"], ["こんにゃく", 0.5, "枚"], ["ちくわ", 2, "本"],
      ["さつま揚げ", 2, "枚"], ["厚揚げ", 1, "枚"], ["だし汁", 800, "ml"], ["薄口醤油", 2, "大さじ"],
      ["みりん", 2, "大さじ"], ["塩", 0.5, "小さじ"],
    ],
  },
  {
    id: "furofuki-daikon", name: "ふろふき大根", genre: "washoku",
    seasons: ["winter"], cost: 120, time: 50, emoji: "🥢",
    ingredients: [
      ["大根", 8, "cm"], ["昆布", 10, "cm"], ["水", 600, "ml"], ["味噌", 2, "大さじ"],
      ["砂糖", 1, "大さじ"], ["みりん", 1, "大さじ"], ["ゆずの皮", null, "少々"],
    ],
  },
  {
    id: "buta-hakusai-nabe", name: "豚バラと白菜のミルフィーユ鍋", genre: "washoku",
    seasons: ["winter"], cost: 350, time: 25, emoji: "🍲",
    ingredients: [
      ["白菜", 0.25, "個"], ["豚バラ薄切り肉", 250, "g"], ["だし汁", 400, "ml"], ["酒", 2, "大さじ"],
      ["塩", 0.5, "小さじ"], ["ポン酢", null, "適量"],
    ],
  },
  {
    id: "mizutaki", name: "鶏の水炊き", genre: "washoku",
    seasons: ["winter"], cost: 400, time: 40, emoji: "🍲",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["鶏手羽元", 4, "本"], ["白菜", 0.125, "個"], ["長ねぎ", 1, "本"],
      ["しいたけ", 4, "枚"], ["木綿豆腐", 0.5, "丁"], ["水", 800, "ml"], ["昆布", 10, "cm"],
      ["ポン酢", null, "適量"],
    ],
  },
  {
    id: "tonyu-nabe", name: "豆乳鍋", genre: "washoku",
    seasons: ["winter"], cost: 350, time: 25, emoji: "🍲",
    ingredients: [
      ["豚バラ薄切り肉", 200, "g"], ["白菜", 0.125, "個"], ["しめじ", 0.5, "パック"], ["にんじん", 0.25, "本"],
      ["木綿豆腐", 0.5, "丁"], ["無調整豆乳", 400, "ml"], ["だし汁", 300, "ml"], ["白味噌", 2, "大さじ"],
      ["薄口醤油", 1, "大さじ"],
    ],
  },
  {
    id: "buri-shabu", name: "ぶりしゃぶ", genre: "washoku",
    seasons: ["winter"], cost: 550, time: 20, emoji: "🐟",
    ingredients: [
      ["ぶり（しゃぶしゃぶ用）", 200, "g"], ["水菜", 1, "束"], ["長ねぎ", 1, "本"], ["水", 800, "ml"],
      ["昆布", 10, "cm"], ["ポン酢", null, "適量"], ["もみじおろし", null, "適量"],
    ],
  },
  {
    id: "kasujiru", name: "粕汁", genre: "washoku",
    seasons: ["winter"], cost: 250, time: 30, emoji: "🥣",
    ingredients: [
      ["酒粕", 50, "g"], ["豚こま切れ肉", 100, "g"], ["大根", 4, "cm"], ["にんじん", 0.25, "本"],
      ["こんにゃく", 0.25, "枚"], ["油揚げ", 0.5, "枚"], ["だし汁", 600, "ml"], ["味噌", 1.5, "大さじ"],
      ["小ねぎ", 1, "本"],
    ],
  },
  {
    id: "tara-chirinabe", name: "たらのちり鍋", genre: "washoku",
    seasons: ["winter"], cost: 400, time: 25, emoji: "🐟",
    ingredients: [
      ["生たら", 2, "切れ"], ["白菜", 0.125, "個"], ["長ねぎ", 1, "本"], ["春菊", 0.5, "束"],
      ["絹ごし豆腐", 0.5, "丁"], ["えのき", 0.5, "袋"], ["水", 800, "ml"], ["昆布", 10, "cm"],
      ["ポン酢", null, "適量"],
    ],
  },
  {
    id: "daikon-butabara-ni", name: "大根と豚バラの煮物", genre: "washoku",
    seasons: ["winter"], cost: 250, time: 40, emoji: "🥢",
    ingredients: [
      ["大根", 10, "cm"], ["豚バラ薄切り肉", 150, "g"], ["しょうが", 1, "かけ"], ["水", 300, "ml"],
      ["醤油", 2.5, "大さじ"], ["砂糖", 1.5, "大さじ"], ["みりん", 1, "大さじ"], ["酒", 2, "大さじ"],
    ],
  },
  {
    id: "kabu-soboro-ankake", name: "かぶのそぼろあんかけ", genre: "washoku",
    seasons: ["winter"], cost: 200, time: 25, emoji: "🥣",
    ingredients: [
      ["かぶ", 3, "個"], ["鶏ひき肉", 100, "g"], ["だし汁", 300, "ml"], ["薄口醤油", 1, "大さじ"],
      ["みりん", 1, "大さじ"], ["しょうが", 1, "かけ"], ["片栗粉", 1, "大さじ"],
    ],
  },
  {
    id: "sukiyaki", name: "すき焼き", genre: "washoku",
    seasons: ["winter"], cost: 800, time: 30, emoji: "🥩",
    ingredients: [
      ["牛肉（すき焼き用）", 250, "g"], ["焼き豆腐", 0.5, "丁"], ["長ねぎ", 1, "本"], ["春菊", 0.5, "束"],
      ["しらたき", 1, "袋"], ["しいたけ", 4, "枚"], ["醤油", 4, "大さじ"], ["砂糖", 3, "大さじ"],
      ["みりん", 3, "大さじ"], ["水", 100, "ml"], ["牛脂", 1, "個"], ["卵", 2, "個"],
    ],
  },
  {
    id: "kenchinjiru", name: "けんちん汁", genre: "washoku",
    seasons: ["winter"], cost: 200, time: 30, emoji: "🥣",
    ingredients: [
      ["大根", 4, "cm"], ["にんじん", 0.25, "本"], ["ごぼう", 0.25, "本"], ["里いも", 2, "個"],
      ["こんにゃく", 0.25, "枚"], ["木綿豆腐", 0.5, "丁"], ["だし汁", 600, "ml"], ["醤油", 1.5, "大さじ"],
      ["塩", null, "少々"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "hakusai-asazuke", name: "白菜とゆずの浅漬け", genre: "washoku",
    seasons: ["winter"], cost: 80, time: 10, emoji: "🥬",
    ingredients: [
      ["白菜", 3, "枚"], ["塩", 0.5, "小さじ"], ["昆布", 3, "cm"], ["ゆずの皮", 0.25, "個分"],
    ],
  },
  {
    id: "kaki-dotenabe", name: "かきの土手鍋", genre: "washoku",
    seasons: ["winter"], cost: 600, time: 25, emoji: "🦪",
    ingredients: [
      ["かき（加熱用）", 200, "g"], ["白菜", 0.125, "個"], ["長ねぎ", 1, "本"], ["焼き豆腐", 0.5, "丁"],
      ["春菊", 0.5, "束"], ["味噌", 4, "大さじ"], ["みりん", 2, "大さじ"], ["砂糖", 1, "大さじ"],
      ["だし汁", 500, "ml"],
    ],
  },
  {
    id: "karei-nitsuke", name: "かれいの煮付け", genre: "washoku",
    seasons: ["winter"], cost: 400, time: 25, emoji: "🐟",
    ingredients: [
      ["かれい", 2, "切れ"], ["しょうが", 1, "かけ"], ["水", 150, "ml"], ["酒", 100, "ml"],
      ["醤油", 3, "大さじ"], ["砂糖", 1.5, "大さじ"], ["みりん", 2, "大さじ"],
    ],
  },
  {
    id: "yudofu", name: "湯豆腐", genre: "washoku",
    seasons: ["winter"], cost: 120, time: 15, emoji: "🍲",
    ingredients: [
      ["絹ごし豆腐", 1, "丁"], ["昆布", 10, "cm"], ["水", 800, "ml"], ["長ねぎ", 0.5, "本"],
      ["ポン酢", null, "適量"], ["かつお節", null, "適量"],
    ],
  },
  {
    id: "zoni", name: "お雑煮（関東風）", genre: "washoku",
    seasons: ["winter"], cost: 250, time: 25, emoji: "🍡",
    ingredients: [
      ["切り餅", 4, "個"], ["鶏もも肉", 100, "g"], ["小松菜", 2, "株"], ["にんじん", 2, "cm"],
      ["かまぼこ", 4, "切れ"], ["だし汁", 600, "ml"], ["薄口醤油", 1.5, "大さじ"], ["塩", null, "少々"],
      ["三つ葉", null, "適量"],
    ],
  },
  {
    id: "nanakusa-gayu", name: "七草がゆ", genre: "washoku",
    seasons: ["winter"], cost: 150, time: 40, emoji: "🍚",
    ingredients: [
      ["米", 0.5, "合"], ["水", 600, "ml"], ["七草セット", 1, "パック"], ["塩", 0.5, "小さじ"],
    ],
  },
  {
    id: "buri-shioyaki", name: "ぶりの塩焼き", genre: "washoku",
    seasons: ["winter"], cost: 350, time: 20, emoji: "🐟",
    ingredients: [
      ["ぶり", 2, "切れ"], ["塩", 0.5, "小さじ"], ["大根（おろし用）", 4, "cm"], ["ゆず", 0.25, "個"],
    ],
  },
  {
    id: "satsuma-jiru", name: "さつま汁", genre: "washoku",
    seasons: ["winter"], cost: 250, time: 30, emoji: "🥣",
    ingredients: [
      ["鶏もも肉", 150, "g"], ["さつまいも", 0.5, "本"], ["大根", 4, "cm"], ["にんじん", 0.25, "本"],
      ["長ねぎ", 0.5, "本"], ["だし汁", 600, "ml"], ["味噌", 2.5, "大さじ"],
    ],
  },
  {
    id: "nabeyaki-udon", name: "鍋焼きうどん", genre: "washoku",
    seasons: ["winter"], cost: 350, time: 20, emoji: "🍲",
    ingredients: [
      ["ゆでうどん", 2, "玉"], ["鶏もも肉", 100, "g"], ["えび天ぷら（市販）", 2, "本"], ["卵", 2, "個"],
      ["しいたけ", 2, "枚"], ["長ねぎ", 0.5, "本"], ["かまぼこ", 4, "切れ"], ["だし汁", 700, "ml"],
      ["醤油", 3, "大さじ"], ["みりん", 2, "大さじ"],
    ],
  },
  {
    id: "hakusai-tori-kurumani", name: "白菜と鶏肉のクリーム煮（和風）", genre: "washoku",
    seasons: ["winter"], cost: 300, time: 25, emoji: "🥬",
    ingredients: [
      ["白菜", 0.125, "個"], ["鶏もも肉", 1, "枚"], ["しめじ", 0.5, "パック"], ["だし汁", 200, "ml"],
      ["牛乳", 200, "ml"], ["白味噌", 1.5, "大さじ"], ["片栗粉", 1, "大さじ"], ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "renkon-kinpira", name: "れんこんのきんぴら", genre: "washoku",
    seasons: ["winter"], cost: 120, time: 15, emoji: "🪷",
    ingredients: [
      ["れんこん", 150, "g"], ["ごま油", 1, "大さじ"], ["醤油", 1, "大さじ"], ["みりん", 1, "大さじ"],
      ["砂糖", 1, "小さじ"], ["赤唐辛子", 0.5, "本"], ["白いりごま", 1, "小さじ"],
    ],
  },
  {
    id: "hourensou-ohitashi", name: "ほうれん草のおひたし", genre: "washoku",
    seasons: ["winter"], cost: 100, time: 10, emoji: "🥬",
    ingredients: [
      ["ほうれん草", 1, "束"], ["だし汁", 2, "大さじ"], ["醤油", 1, "大さじ"], ["かつお節", null, "適量"],
    ],
  },
  {
    id: "katsudon", name: "カツ丼", genre: "washoku",
    seasons: ["all"], cost: 400, time: 30, emoji: "🍱",
    ingredients: [
      ["豚ロース肉（とんかつ用）", 2, "枚"], ["玉ねぎ", 0.5, "個"], ["卵", 3, "個"], ["ご飯", 2, "膳"],
      ["だし汁", 150, "ml"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"], ["砂糖", 1, "大さじ"],
      ["小麦粉", null, "適量"], ["パン粉", null, "適量"], ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "tonkatsu", name: "とんかつ", genre: "washoku",
    seasons: ["all"], cost: 350, time: 25, emoji: "🐖",
    ingredients: [
      ["豚ロース肉（とんかつ用）", 2, "枚"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["小麦粉", null, "適量"],
      ["卵", 1, "個"], ["パン粉", null, "適量"], ["キャベツ", 3, "枚"], ["とんかつソース", null, "適量"],
      ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "tamagoyaki", name: "だし巻き卵", genre: "washoku",
    seasons: ["all"], cost: 80, time: 10, emoji: "🍳",
    ingredients: [
      ["卵", 3, "個"], ["だし汁", 3, "大さじ"], ["薄口醤油", 1, "小さじ"], ["砂糖", 1, "小さじ"],
      ["サラダ油", null, "適量"], ["大根（おろし用）", 3, "cm"],
    ],
  },
  {
    id: "tanindon", name: "他人丼", genre: "washoku",
    seasons: ["all"], cost: 300, time: 15, emoji: "🍱",
    ingredients: [
      ["牛こま切れ肉", 150, "g"], ["玉ねぎ", 0.5, "個"], ["卵", 3, "個"], ["ご飯", 2, "膳"],
      ["だし汁", 150, "ml"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"], ["砂糖", 1, "小さじ"],
    ],
  },
  {
    id: "yakizakana-hokke", name: "ほっけの開き焼き", genre: "washoku",
    seasons: ["all"], cost: 300, time: 15, emoji: "🐟",
    ingredients: [
      ["ほっけの開き", 1, "枚"], ["大根（おろし用）", 4, "cm"], ["レモン", 0.25, "個"], ["醤油", null, "少々"],
    ],
  },
  {
    id: "hijiki-nimono", name: "ひじきの煮物", genre: "washoku",
    seasons: ["all"], cost: 120, time: 30, emoji: "🥢",
    ingredients: [
      ["乾燥芽ひじき", 15, "g"], ["にんじん", 0.25, "本"], ["油揚げ", 0.5, "枚"], ["大豆水煮", 50, "g"],
      ["だし汁", 150, "ml"], ["醤油", 1.5, "大さじ"], ["砂糖", 1, "大さじ"], ["みりん", 1, "大さじ"],
      ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "kiriboshi-daikon", name: "切り干し大根の煮物", genre: "washoku",
    seasons: ["all"], cost: 100, time: 25, emoji: "🥢",
    ingredients: [
      ["切り干し大根", 30, "g"], ["にんじん", 0.25, "本"], ["油揚げ", 0.5, "枚"], ["だし汁", 200, "ml"],
      ["醤油", 1.5, "大さじ"], ["砂糖", 1, "大さじ"], ["みりん", 1, "大さじ"], ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "nikumiso-don", name: "肉味噌丼", genre: "washoku",
    seasons: ["all"], cost: 200, time: 15, emoji: "🍚",
    ingredients: [
      ["豚ひき肉", 200, "g"], ["長ねぎ", 0.5, "本"], ["しょうが", 1, "かけ"], ["味噌", 2, "大さじ"],
      ["砂糖", 1, "大さじ"], ["酒", 1, "大さじ"], ["ご飯", 2, "膳"], ["きゅうり", 0.5, "本"],
      ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "maguro-zuke-don", name: "まぐろの漬け丼", genre: "washoku",
    seasons: ["all"], cost: 500, time: 20, emoji: "🍣",
    ingredients: [
      ["まぐろ（刺身用）", 200, "g"], ["醤油", 3, "大さじ"], ["みりん", 1, "大さじ"], ["ご飯", 2, "膳"],
      ["大葉", 4, "枚"], ["刻みのり", null, "適量"], ["わさび", null, "少々"], ["白いりごま", null, "少々"],
    ],
  },
  {
    id: "yakitori-don", name: "焼き鳥丼", genre: "washoku",
    seasons: ["all"], cost: 250, time: 20, emoji: "🍢",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["長ねぎ", 1, "本"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"],
      ["砂糖", 1, "大さじ"], ["ご飯", 2, "膳"], ["刻みのり", null, "適量"], ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "buta-cabbage-misoitame", name: "豚肉とキャベツの味噌炒め", genre: "washoku",
    seasons: ["all"], cost: 250, time: 15, emoji: "🥬",
    ingredients: [
      ["豚こま切れ肉", 150, "g"], ["キャベツ", 0.25, "個"], ["ピーマン", 1, "個"], ["味噌", 1.5, "大さじ"],
      ["砂糖", 1, "大さじ"], ["酒", 1, "大さじ"], ["醤油", 1, "小さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "tori-nanban", name: "チキン南蛮", genre: "washoku",
    seasons: ["all"], cost: 300, time: 30, emoji: "🍗",
    ingredients: [
      ["鶏むね肉", 1, "枚"], ["小麦粉", null, "適量"], ["卵", 2, "個"], ["酢", 3, "大さじ"],
      ["砂糖", 2, "大さじ"], ["醤油", 2, "大さじ"], ["マヨネーズ", 3, "大さじ"], ["玉ねぎ", 0.125, "個"],
      ["サラダ油", 4, "大さじ"],
    ],
  },
  {
    id: "saba-tatsutaage", name: "さばの竜田揚げ", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 250, time: 25, emoji: "🐟",
    ingredients: [
      ["さば（半身）", 1, "枚"], ["醤油", 1.5, "大さじ"], ["酒", 1, "大さじ"], ["しょうが", 1, "かけ"],
      ["片栗粉", null, "適量"], ["揚げ油", null, "適量"], ["レモン", 0.25, "個"],
    ],
  },
  {
    id: "tofu-steak-wafu", name: "豆腐ステーキ（きのこあん）", genre: "washoku",
    seasons: ["all"], cost: 150, time: 20, emoji: "🧈",
    ingredients: [
      ["木綿豆腐", 1, "丁"], ["しめじ", 0.5, "パック"], ["片栗粉", null, "適量"], ["だし汁", 150, "ml"],
      ["醤油", 1.5, "大さじ"], ["みりん", 1.5, "大さじ"], ["サラダ油", 1, "大さじ"], ["小ねぎ", 1, "本"],
    ],
  },
  {
    id: "kitsune-udon", name: "きつねうどん", genre: "washoku",
    seasons: ["all"], cost: 200, time: 20, emoji: "🍜",
    ingredients: [
      ["ゆでうどん", 2, "玉"], ["油揚げ", 2, "枚"], ["だし汁", 600, "ml"], ["薄口醤油", 2, "大さじ"],
      ["みりん", 1, "大さじ"], ["砂糖", 1.5, "大さじ"], ["醤油", 1, "大さじ"], ["小ねぎ", 2, "本"],
    ],
  },
  {
    id: "kakitama-jiru", name: "かき玉汁", genre: "washoku",
    seasons: ["all"], cost: 80, time: 10, emoji: "🥣",
    ingredients: [
      ["卵", 1, "個"], ["だし汁", 400, "ml"], ["薄口醤油", 1, "小さじ"], ["塩", null, "少々"],
      ["片栗粉", 1, "小さじ"], ["三つ葉", null, "適量"],
    ],
  },
  {
    id: "yaki-onigiri", name: "焼きおにぎり", genre: "washoku",
    seasons: ["all"], cost: 80, time: 15, emoji: "🍙",
    ingredients: [
      ["ご飯", 2, "膳"], ["醤油", 1, "大さじ"], ["みりん", 1, "小さじ"], ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "gomoku-takikomi", name: "五目炊き込みご飯", genre: "washoku",
    seasons: ["all"], cost: 200, time: 70, emoji: "🍚",
    ingredients: [
      ["米", 1.5, "合"], ["鶏もも肉", 100, "g"], ["ごぼう", 0.25, "本"], ["にんじん", 0.25, "本"],
      ["しいたけ", 2, "枚"], ["油揚げ", 0.5, "枚"], ["醤油", 1.5, "大さじ"], ["酒", 1, "大さじ"],
      ["みりん", 1, "大さじ"], ["だし汁", 250, "ml"],
    ],
  },
  {
    id: "butakoma-amakara", name: "豚こまの甘辛焼き", genre: "washoku",
    seasons: ["all"], cost: 220, time: 15, emoji: "🐖",
    ingredients: [
      ["豚こま切れ肉", 200, "g"], ["玉ねぎ", 0.5, "個"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"],
      ["砂糖", 1, "小さじ"], ["にんにく", 1, "かけ"], ["サラダ油", 1, "小さじ"], ["片栗粉", 1, "小さじ"],
    ],
  },
  {
    id: "tori-sappari-ni", name: "鶏手羽元のさっぱり煮", genre: "washoku",
    seasons: ["all"], cost: 250, time: 35, emoji: "🍗",
    ingredients: [
      ["鶏手羽元", 8, "本"], ["ゆで卵", 2, "個"], ["酢", 100, "ml"], ["醤油", 100, "ml"],
      ["砂糖", 3, "大さじ"], ["水", 100, "ml"], ["にんにく", 1, "かけ"], ["しょうが", 1, "かけ"],
    ],
  },
  {
    id: "hourensou-gomaae", name: "ほうれん草のごま和え", genre: "washoku",
    seasons: ["all"], cost: 100, time: 10, emoji: "🥬",
    ingredients: [
      ["ほうれん草", 1, "束"], ["白すりごま", 2, "大さじ"], ["砂糖", 1, "小さじ"], ["醤油", 2, "小さじ"],
    ],
  },
  {
    id: "atsuage-nimono", name: "厚揚げと小松菜の煮びたし", genre: "washoku",
    seasons: ["all"], cost: 150, time: 15, emoji: "🥬",
    ingredients: [
      ["厚揚げ", 1, "枚"], ["小松菜", 0.5, "束"], ["だし汁", 200, "ml"], ["醤油", 1, "大さじ"],
      ["みりん", 1, "大さじ"],
    ],
  },
  {
    id: "sake-mazegohan", name: "鮭の混ぜご飯", genre: "washoku",
    seasons: ["all"], cost: 200, time: 15, emoji: "🍙",
    ingredients: [
      ["ご飯", 2, "膳"], ["甘塩鮭", 1, "切れ"], ["白いりごま", 1, "大さじ"], ["大葉", 4, "枚"],
    ],
  },
  {
    id: "tonpeiyaki", name: "とん平焼き", genre: "washoku",
    seasons: ["all"], cost: 200, time: 15, emoji: "🍳",
    ingredients: [
      ["豚バラ薄切り肉", 100, "g"], ["キャベツ", 2, "枚"], ["卵", 3, "個"], ["お好み焼きソース", null, "適量"],
      ["マヨネーズ", null, "適量"], ["かつお節", null, "適量"], ["サラダ油", 1, "小さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "okonomiyaki", name: "お好み焼き", genre: "washoku",
    seasons: ["all"], cost: 250, time: 25, emoji: "🥞",
    ingredients: [
      ["お好み焼き粉", 100, "g"], ["水", 100, "ml"], ["卵", 2, "個"], ["キャベツ", 0.25, "個"],
      ["豚バラ薄切り肉", 100, "g"], ["天かす", 2, "大さじ"], ["お好み焼きソース", null, "適量"], ["マヨネーズ", null, "適量"],
      ["青のり", null, "適量"], ["かつお節", null, "適量"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "yakisoba-sauce", name: "ソース焼きそば", genre: "washoku",
    seasons: ["all"], cost: 200, time: 15, emoji: "🍝",
    ingredients: [
      ["焼きそば用中華麺", 2, "玉"], ["豚こま切れ肉", 100, "g"], ["キャベツ", 3, "枚"], ["にんじん", 0.25, "本"],
      ["もやし", 0.5, "袋"], ["ウスターソース", 3, "大さじ"], ["サラダ油", 1, "大さじ"], ["青のり", null, "適量"],
      ["紅しょうが", null, "適量"],
    ],
  },
  {
    id: "ten-don", name: "天丼", genre: "washoku",
    seasons: ["all"], cost: 400, time: 30, emoji: "🍤",
    ingredients: [
      ["えび", 4, "尾"], ["なす", 1, "本"], ["かぼちゃ", 80, "g"], ["ししとう", 4, "本"],
      ["天ぷら粉", 80, "g"], ["冷水", 120, "ml"], ["ご飯", 2, "膳"], ["醤油", 3, "大さじ"],
      ["みりん", 3, "大さじ"], ["砂糖", 1, "大さじ"], ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "niku-udon", name: "肉うどん", genre: "washoku",
    seasons: ["all"], cost: 300, time: 15, emoji: "🍜",
    ingredients: [
      ["ゆでうどん", 2, "玉"], ["牛こま切れ肉", 150, "g"], ["長ねぎ", 0.5, "本"], ["だし汁", 600, "ml"],
      ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"], ["砂糖", 1, "大さじ"],
    ],
  },
  {
    id: "tori-nanban-soba", name: "鶏南蛮そば", genre: "washoku",
    seasons: ["autumn", "winter"], cost: 300, time: 20, emoji: "🥢",
    ingredients: [
      ["そば（乾麺）", 200, "g"], ["鶏もも肉", 150, "g"], ["長ねぎ", 1, "本"], ["だし汁", 600, "ml"],
      ["醤油", 3, "大さじ"], ["みりん", 3, "大さじ"],
    ],
  },
  {
    id: "sake-chazuke", name: "鮭茶漬け", genre: "washoku",
    seasons: ["all"], cost: 200, time: 15, emoji: "🍵",
    ingredients: [
      ["ご飯", 2, "膳"], ["甘塩鮭", 1, "切れ"], ["熱い緑茶（またはだし汁）", 300, "ml"], ["刻みのり", null, "適量"],
      ["白いりごま", null, "少々"], ["わさび", null, "少々"],
    ],
  },
  {
    id: "aji-himono", name: "あじの干物焼き", genre: "washoku",
    seasons: ["all"], cost: 250, time: 15, emoji: "🐟",
    ingredients: [
      ["あじの干物", 2, "枚"], ["大根（おろし用）", 4, "cm"], ["すだち", 1, "個"],
    ],
  },
  {
    id: "tori-kara-oroshi", name: "鶏のから揚げおろしポン酢", genre: "washoku",
    seasons: ["all"], cost: 280, time: 30, emoji: "🍗",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["醤油", 1, "大さじ"], ["酒", 1, "大さじ"], ["しょうが", 1, "かけ"],
      ["片栗粉", null, "適量"], ["大根", 6, "cm"], ["ポン酢", 3, "大さじ"], ["小ねぎ", 2, "本"],
      ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "unohana", name: "卯の花（おから煮）", genre: "washoku",
    seasons: ["all"], cost: 100, time: 20, emoji: "🥢",
    ingredients: [
      ["おから", 100, "g"], ["にんじん", 0.25, "本"], ["しいたけ", 2, "枚"], ["長ねぎ", 0.5, "本"],
      ["だし汁", 200, "ml"], ["醤油", 1.5, "大さじ"], ["砂糖", 1.5, "大さじ"], ["みりん", 1, "大さじ"],
      ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "ganmo-ni", name: "がんもどきの含め煮", genre: "washoku",
    seasons: ["all"], cost: 150, time: 20, emoji: "🍢",
    ingredients: [
      ["がんもどき", 4, "個"], ["小松菜", 0.5, "束"], ["だし汁", 300, "ml"], ["薄口醤油", 1, "大さじ"],
      ["みりん", 1, "大さじ"], ["砂糖", 1, "小さじ"],
    ],
  },
  {
    id: "tofu-hamburg", name: "豆腐ハンバーグ（和風おろし）", genre: "washoku",
    seasons: ["all"], cost: 200, time: 25, emoji: "🍔",
    ingredients: [
      ["鶏ひき肉", 150, "g"], ["木綿豆腐", 0.5, "丁"], ["長ねぎ", 0.25, "本"], ["片栗粉", 1, "大さじ"],
      ["塩", null, "少々"], ["大根", 5, "cm"], ["ポン酢", 3, "大さじ"], ["大葉", 2, "枚"],
      ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "chikuwa-isobeage", name: "ちくわの磯辺揚げ", genre: "washoku",
    seasons: ["all"], cost: 100, time: 15, emoji: "🍢",
    ingredients: [
      ["ちくわ", 4, "本"], ["天ぷら粉", 40, "g"], ["冷水", 60, "ml"], ["青のり", 1, "小さじ"],
      ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "wakame-kyuri-sunomono", name: "わかめときゅうりの酢の物", genre: "washoku",
    seasons: ["spring", "summer"], cost: 80, time: 10, emoji: "🥒",
    ingredients: [
      ["きゅうり", 1, "本"], ["乾燥わかめ", 3, "g"], ["酢", 2, "大さじ"], ["砂糖", 1, "大さじ"],
      ["醤油", 1, "小さじ"], ["塩", null, "少々"], ["白いりごま", null, "少々"],
    ],
  },
  {
    id: "ika-shogayaki", name: "いかのしょうが焼き", genre: "washoku",
    seasons: ["summer", "autumn"], cost: 300, time: 15, emoji: "🦑",
    ingredients: [
      ["するめいか", 1, "杯"], ["しょうが", 1, "かけ"], ["醤油", 1.5, "大さじ"], ["みりん", 1.5, "大さじ"],
      ["酒", 1, "大さじ"], ["サラダ油", 1, "小さじ"], ["ピーマン", 2, "個"],
    ],
  },
  {
    id: "goma-dare-shabu", name: "豚しゃぶの温野菜ごまだれ", genre: "washoku",
    seasons: ["all"], cost: 300, time: 20, emoji: "🥗",
    ingredients: [
      ["豚ロースしゃぶしゃぶ用肉", 150, "g"], ["キャベツ", 2, "枚"], ["ブロッコリー", 0.5, "株"], ["にんじん", 0.25, "本"],
      ["白すりごま", 2, "大さじ"], ["マヨネーズ", 1, "大さじ"], ["醤油", 1, "大さじ"], ["砂糖", 1, "小さじ"],
      ["酢", 1, "小さじ"],
    ],
  },
  {
    id: "buta-sukiyaki-ni", name: "すき焼き風煮（豚肉）", genre: "washoku",
    seasons: ["all"], cost: 280, time: 20, emoji: "🍲",
    ingredients: [
      ["豚こま切れ肉", 150, "g"], ["焼き豆腐", 0.5, "丁"], ["長ねぎ", 1, "本"], ["しらたき", 0.5, "袋"],
      ["醤油", 3, "大さじ"], ["砂糖", 2, "大さじ"], ["みりん", 2, "大さじ"], ["水", 100, "ml"],
    ],
  },
  {
    id: "kabocha-soboro", name: "かぼちゃのそぼろあんかけ", genre: "washoku",
    seasons: ["autumn"], cost: 200, time: 25, emoji: "🎃",
    ingredients: [
      ["かぼちゃ", 0.25, "個"], ["鶏ひき肉", 100, "g"], ["だし汁", 250, "ml"], ["醤油", 1, "大さじ"],
      ["砂糖", 1, "大さじ"], ["みりん", 1, "大さじ"], ["片栗粉", 1, "小さじ"],
    ],
  },
  {
    id: "tako-kyuri-sunomono", name: "たこときゅうりの酢の物", genre: "washoku",
    seasons: ["summer"], cost: 250, time: 10, emoji: "🐙",
    ingredients: [
      ["ゆでだこ", 100, "g"], ["きゅうり", 1, "本"], ["乾燥わかめ", 2, "g"], ["酢", 2, "大さじ"],
      ["砂糖", 1, "大さじ"], ["醤油", 1, "小さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "tori-tsukune", name: "鶏つくね", genre: "washoku",
    seasons: ["all"], cost: 220, time: 25, emoji: "🍢",
    ingredients: [
      ["鶏ひき肉", 250, "g"], ["長ねぎ", 0.5, "本"], ["しょうが", 1, "かけ"], ["片栗粉", 1, "大さじ"],
      ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"], ["砂糖", 1, "大さじ"], ["卵黄", 2, "個"],
      ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "komatsuna-age-nibitashi", name: "小松菜と油揚げの煮びたし", genre: "washoku",
    seasons: ["winter"], cost: 100, time: 10, emoji: "🥬",
    ingredients: [
      ["小松菜", 1, "束"], ["油揚げ", 1, "枚"], ["だし汁", 200, "ml"], ["醤油", 1, "大さじ"],
      ["みりん", 1, "大さじ"],
    ],
  },
  {
    id: "shirasu-tamagoyaki", name: "しらすと小ねぎの卵焼き", genre: "washoku",
    seasons: ["spring"], cost: 150, time: 10, emoji: "🍳",
    ingredients: [
      ["卵", 3, "個"], ["しらす", 20, "g"], ["小ねぎ", 2, "本"], ["砂糖", 1, "小さじ"],
      ["醤油", 0.5, "小さじ"], ["サラダ油", null, "適量"],
    ],
  },
  {
    id: "sansai-soba", name: "山菜そば", genre: "washoku",
    seasons: ["spring"], cost: 250, time: 15, emoji: "🥢",
    ingredients: [
      ["そば（乾麺）", 200, "g"], ["山菜水煮", 100, "g"], ["だし汁", 600, "ml"], ["醤油", 3, "大さじ"],
      ["みりん", 3, "大さじ"], ["長ねぎ", 0.25, "本"],
    ],
  },
  {
    id: "sawara-teriyaki", name: "さわらの照り焼き", genre: "washoku",
    seasons: ["spring"], cost: 350, time: 15, emoji: "🐟",
    ingredients: [
      ["さわら", 2, "切れ"], ["小麦粉", null, "適量"], ["醤油", 1.5, "大さじ"], ["みりん", 1.5, "大さじ"],
      ["酒", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "natsu-yasai-misoshiru", name: "なすとみょうがの味噌汁", genre: "washoku",
    seasons: ["summer"], cost: 100, time: 10, emoji: "🥣",
    ingredients: [
      ["なす", 1, "本"], ["みょうが", 1, "個"], ["だし汁", 400, "ml"], ["味噌", 1.5, "大さじ"],
    ],
  },
  // ------------------------------ 中華 ------------------------------
  {
    id: "mabo-dofu", name: "麻婆豆腐", genre: "chuka",
    seasons: ["all"], cost: 250, time: 20, emoji: "🌶️",
    ingredients: [
      ["木綿豆腐", 1, "丁"], ["豚ひき肉", 100, "g"], ["長ねぎ", 0.5, "本"],
      ["にんにく", 1, "かけ"], ["しょうが", 1, "かけ"], ["豆板醤", 1, "小さじ"],
      ["甜麺醤", 1, "大さじ"], ["水", 150, "ml"], ["鶏がらスープの素", 1, "小さじ"],
      ["醤油", 1, "小さじ"], ["片栗粉", 1, "大さじ"], ["サラダ油", 0.5, "大さじ"],
      ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "hoikoro", name: "回鍋肉", genre: "chuka",
    seasons: ["spring"], cost: 300, time: 20, emoji: "🥬",
    ingredients: [
      ["豚バラ薄切り肉", 150, "g"], ["キャベツ", 0.25, "個"], ["ピーマン", 2, "個"],
      ["長ねぎ", 0.5, "本"], ["にんにく", 1, "かけ"], ["豆板醤", 0.5, "小さじ"],
      ["甜麺醤", 2, "大さじ"], ["醤油", 1, "小さじ"], ["酒", 1, "大さじ"],
      ["サラダ油", 0.5, "大さじ"],
    ],
  },
  {
    id: "chinjao", name: "青椒肉絲", genre: "chuka",
    seasons: ["summer"], cost: 350, time: 20, emoji: "🫑",
    ingredients: [
      ["豚もも細切り肉", 150, "g"], ["ピーマン", 4, "個"], ["たけのこ（水煮）", 80, "g"],
      ["酒（下味）", 1, "小さじ"], ["醤油（下味）", 1, "小さじ"], ["片栗粉", 1, "小さじ"],
      ["オイスターソース", 1, "大さじ"], ["醤油", 1, "小さじ"], ["酒", 1, "大さじ"],
      ["砂糖", 0.5, "小さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "ebichili", name: "エビチリ", genre: "chuka",
    seasons: ["all"], cost: 450, time: 25, emoji: "🦐",
    ingredients: [
      ["むきえび", 200, "g"], ["片栗粉（下ごしらえ用）", 1, "大さじ"], ["長ねぎ", 0.5, "本"],
      ["にんにく", 1, "かけ"], ["しょうが", 1, "かけ"], ["豆板醤", 0.5, "小さじ"],
      ["ケチャップ", 3, "大さじ"], ["水", 100, "ml"], ["鶏がらスープの素", 0.5, "小さじ"],
      ["砂糖", 1, "小さじ"], ["片栗粉（とろみ用）", 1, "小さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "subuta", name: "酢豚", genre: "chuka",
    seasons: ["all"], cost: 400, time: 35, emoji: "🍖",
    ingredients: [
      ["豚肩ロースかたまり肉", 200, "g"], ["玉ねぎ", 0.5, "個"], ["ピーマン", 2, "個"],
      ["にんじん", 50, "g"], ["醤油（下味）", 1, "小さじ"], ["酒（下味）", 1, "小さじ"],
      ["片栗粉", 2, "大さじ"], ["酢", 3, "大さじ"], ["ケチャップ", 2, "大さじ"],
      ["砂糖", 2, "大さじ"], ["醤油", 1, "大さじ"], ["水", 3, "大さじ"],
      ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "gyoza", name: "焼き餃子", genre: "chuka",
    seasons: ["all"], cost: 250, time: 40, emoji: "🥟",
    ingredients: [
      ["餃子の皮", 24, "枚"], ["豚ひき肉", 150, "g"], ["キャベツ", 150, "g"],
      ["ニラ", 0.5, "束"], ["にんにく", 1, "かけ"], ["しょうが", 1, "かけ"],
      ["醤油", 2, "小さじ"], ["酒", 2, "小さじ"], ["ごま油", 2, "小さじ"],
      ["塩", null, "少々"], ["サラダ油", 1, "大さじ"], ["水（焼き用）", 100, "ml"],
    ],
  },
  {
    id: "chahan", name: "チャーハン", genre: "chuka",
    seasons: ["all"], cost: 150, time: 15, emoji: "🍚",
    ingredients: [
      ["温かいご飯", 400, "g"], ["卵", 2, "個"], ["焼豚（またはハム）", 60, "g"],
      ["長ねぎ", 0.5, "本"], ["鶏がらスープの素", 1, "小さじ"], ["醤油", 1, "小さじ"],
      ["塩こしょう", null, "少々"], ["サラダ油", 1.5, "大さじ"],
    ],
  },
  {
    id: "happosai", name: "八宝菜", genre: "chuka",
    seasons: ["winter"], cost: 350, time: 25, emoji: "🥬",
    ingredients: [
      ["白菜", 250, "g"], ["豚こま切れ肉", 100, "g"], ["むきえび", 80, "g"],
      ["にんじん", 40, "g"], ["しいたけ", 2, "枚"], ["うずらの卵（水煮）", 6, "個"],
      ["水", 200, "ml"], ["鶏がらスープの素", 2, "小さじ"], ["オイスターソース", 1, "大さじ"],
      ["醤油", 1, "小さじ"], ["片栗粉", 1, "大さじ"], ["サラダ油", 1, "大さじ"],
      ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "banbanji", name: "棒棒鶏", genre: "chuka",
    seasons: ["summer"], cost: 300, time: 20, emoji: "🐔",
    ingredients: [
      ["鶏むね肉", 1, "枚"], ["酒", 1, "大さじ"], ["きゅうり", 1, "本"], ["トマト", 1, "個"],
      ["練りごま", 2, "大さじ"], ["醤油", 1, "大さじ"], ["酢", 1, "大さじ"],
      ["砂糖", 2, "小さじ"], ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "hiyashi-chuka", name: "冷やし中華", genre: "chuka",
    seasons: ["summer"], cost: 250, time: 25, emoji: "🍜",
    ingredients: [
      ["中華麺", 2, "玉"], ["卵", 1, "個"], ["ハム", 4, "枚"], ["きゅうり", 1, "本"],
      ["トマト", 1, "個"], ["水", 4, "大さじ"], ["醤油", 3, "大さじ"], ["酢", 3, "大さじ"],
      ["砂糖", 2, "大さじ"], ["ごま油", 2, "小さじ"],
    ],
  },
  {
    id: "kanitama", name: "かに玉", genre: "chuka",
    seasons: ["all"], cost: 200, time: 15, emoji: "🦀",
    ingredients: [
      ["卵", 4, "個"], ["かに風味かまぼこ", 6, "本"], ["長ねぎ", 0.5, "本"],
      ["サラダ油", 1, "大さじ"], ["水", 150, "ml"], ["鶏がらスープの素", 1, "小さじ"],
      ["醤油", 1, "大さじ"], ["砂糖", 1, "大さじ"], ["酢", 1, "大さじ"], ["片栗粉", 2, "小さじ"],
    ],
  },
  {
    id: "mabo-nasu", name: "麻婆なす", genre: "chuka",
    seasons: ["summer", "autumn"], cost: 250, time: 20, emoji: "🍆",
    ingredients: [
      ["なす", 3, "本"], ["豚ひき肉", 100, "g"], ["長ねぎ", 0.5, "本"],
      ["にんにく", 1, "かけ"], ["しょうが", 1, "かけ"], ["豆板醤", 1, "小さじ"],
      ["甜麺醤", 1, "大さじ"], ["水", 100, "ml"], ["鶏がらスープの素", 1, "小さじ"],
      ["醤油", 1, "小さじ"], ["片栗粉", 2, "小さじ"], ["サラダ油", 2, "大さじ"],
    ],
  },
  {
    id: "harumaki", name: "春巻き", genre: "chuka",
    seasons: ["all"], cost: 250, time: 40, emoji: "🥢",
    ingredients: [
      ["春巻きの皮", 6, "枚"], ["豚こま切れ肉", 100, "g"], ["春雨（乾燥）", 20, "g"],
      ["たけのこ（水煮）", 50, "g"], ["しいたけ", 2, "枚"], ["にんじん", 30, "g"],
      ["水", 100, "ml"], ["オイスターソース", 1, "大さじ"], ["醤油", 1, "小さじ"],
      ["砂糖", 0.5, "小さじ"], ["鶏がらスープの素", 0.5, "小さじ"], ["片栗粉", 2, "小さじ"],
      ["ごま油", 1, "小さじ"], ["小麦粉（のり用）", 2, "小さじ"], ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "yurinchi", name: "油淋鶏", genre: "chuka",
    seasons: ["all"], cost: 250, time: 25, emoji: "🍗",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["塩こしょう", null, "少々"], ["片栗粉", 3, "大さじ"],
      ["長ねぎ", 0.25, "本"], ["しょうが", 1, "かけ"], ["醤油", 2, "大さじ"],
      ["酢", 1.5, "大さじ"], ["砂糖", 1, "大さじ"], ["ごま油", 1, "小さじ"],
      ["サラダ油", null, "適量"], ["レタス", 2, "枚"],
    ],
  },
  {
    id: "chukadon", name: "中華丼", genre: "chuka",
    seasons: ["winter"], cost: 300, time: 25, emoji: "🍚",
    ingredients: [
      ["豚こま切れ肉", 100, "g"], ["むきえび", 60, "g"], ["白菜", 200, "g"],
      ["にんじん", 30, "g"], ["しいたけ", 2, "枚"], ["うずらの卵（水煮）", 4, "個"],
      ["水", 200, "ml"], ["鶏がらスープの素", 2, "小さじ"], ["オイスターソース", 1, "大さじ"],
      ["醤油", 1, "小さじ"], ["片栗粉", 1, "大さじ"], ["サラダ油", 1, "大さじ"],
      ["ごま油", 1, "小さじ"], ["ご飯", 2, "杯分"],
    ],
  },
  {
    id: "tenshinhan", name: "天津飯", genre: "chuka",
    seasons: ["all"], cost: 150, time: 15, emoji: "🍳",
    ingredients: [
      ["卵", 4, "個"], ["かに風味かまぼこ", 4, "本"], ["長ねぎ", 0.25, "本"],
      ["サラダ油", 1, "大さじ"], ["ご飯", 2, "杯分"], ["水", 200, "ml"],
      ["鶏がらスープの素", 1, "小さじ"], ["醤油", 1, "大さじ"], ["酢", 2, "小さじ"],
      ["砂糖", 2, "小さじ"], ["片栗粉", 1, "大さじ"],
    ],
  },
  {
    id: "tantanmen", name: "担々麺", genre: "chuka",
    seasons: ["winter"], cost: 300, time: 20, emoji: "🍜",
    ingredients: [
      ["中華麺", 2, "玉"], ["豚ひき肉", 100, "g"], ["長ねぎ", 0.5, "本"],
      ["にんにく", 1, "かけ"], ["しょうが", 1, "かけ"], ["豆板醤", 1, "小さじ"],
      ["甜麺醤", 1, "大さじ"], ["醤油", 1, "小さじ"], ["ごま油", 1, "小さじ"],
      ["水", 400, "ml"], ["鶏がらスープの素", 2, "小さじ"], ["練りごま", 3, "大さじ"],
      ["豆乳（または牛乳）", 200, "ml"], ["チンゲン菜", 1, "株"], ["ラー油", null, "適量"],
    ],
  },
  {
    id: "niratama", name: "ニラ玉", genre: "chuka",
    seasons: ["spring"], cost: 150, time: 10, emoji: "🥚",
    ingredients: [
      ["ニラ", 1, "束"], ["卵", 3, "個"], ["鶏がらスープの素", 0.5, "小さじ"],
      ["塩こしょう", null, "少々"], ["ごま油", 1, "大さじ"], ["醤油", 1, "小さじ"],
    ],
  },
  {
    id: "cashew-chicken", name: "鶏肉とカシューナッツ炒め", genre: "chuka",
    seasons: ["all"], cost: 300, time: 20, emoji: "🥜",
    ingredients: [
      ["鶏むね肉", 200, "g"], ["酒（下味）", 1, "小さじ"], ["片栗粉", 1, "小さじ"],
      ["カシューナッツ", 40, "g"], ["ピーマン", 2, "個"], ["玉ねぎ", 0.5, "個"],
      ["にんにく", 1, "かけ"], ["オイスターソース", 1, "大さじ"], ["醤油", 2, "小さじ"],
      ["酒", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "ebimayo", name: "えびマヨ", genre: "chuka",
    seasons: ["all"], cost: 450, time: 20, emoji: "🦐",
    ingredients: [
      ["むきえび", 200, "g"], ["塩", null, "少々"], ["酒（下味）", 1, "小さじ"],
      ["片栗粉", 2, "大さじ"], ["マヨネーズ", 3, "大さじ"], ["ケチャップ", 2, "小さじ"],
      ["砂糖", 1, "小さじ"], ["牛乳", 2, "小さじ"], ["サラダ油", 2, "大さじ"], ["レタス", 2, "枚"],
    ],
  },
  {
    id: "mabo-harusame", name: "麻婆春雨", genre: "chuka",
    seasons: ["summer"], cost: 200, time: 20, emoji: "🍜",
    ingredients: [
      ["春雨（乾燥）", 50, "g"], ["豚ひき肉", 100, "g"], ["長ねぎ", 0.5, "本"],
      ["にんにく", 1, "かけ"], ["しょうが", 1, "かけ"], ["豆板醤", 1, "小さじ"],
      ["水", 250, "ml"], ["鶏がらスープの素", 1, "小さじ"], ["醤油", 1.5, "大さじ"],
      ["砂糖", 1, "小さじ"], ["オイスターソース", 1, "小さじ"], ["サラダ油", 2, "小さじ"],
      ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "ankake-yakisoba", name: "あんかけ焼きそば", genre: "chuka",
    seasons: ["autumn", "winter"], cost: 300, time: 25, emoji: "🍜",
    ingredients: [
      ["中華麺（焼きそば用）", 2, "玉"], ["豚こま切れ肉", 100, "g"], ["白菜", 150, "g"],
      ["にんじん", 30, "g"], ["しいたけ", 2, "枚"], ["水", 300, "ml"],
      ["鶏がらスープの素", 2, "小さじ"], ["オイスターソース", 1, "大さじ"], ["醤油", 2, "小さじ"],
      ["片栗粉", 1.5, "大さじ"], ["ごま油", 1, "大さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },

  {
    id: "nanohana-ebi-itame", name: "菜の花とえびの塩炒め", genre: "chuka",
    seasons: ["spring"], cost: 350, time: 15, emoji: "🌼",
    ingredients: [
      ["菜の花", 1, "束"], ["むきえび", 120, "g"], ["にんにく", 1, "かけ"], ["鶏がらスープの素", 1, "小さじ"],
      ["酒", 1, "大さじ"], ["塩", null, "少々"], ["ごま油", 1, "大さじ"], ["片栗粉", 1, "小さじ"],
    ],
  },
  {
    id: "takenoko-chinjao", name: "たけのこと豚肉のオイスター炒め", genre: "chuka",
    seasons: ["spring"], cost: 300, time: 15, emoji: "🎋",
    ingredients: [
      ["ゆでたけのこ", 150, "g"], ["豚こま切れ肉", 150, "g"], ["ピーマン", 2, "個"], ["オイスターソース", 1.5, "大さじ"],
      ["醤油", 1, "小さじ"], ["酒", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["片栗粉", 1, "小さじ"],
      ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "harukyabetsu-shiokonbu", name: "春キャベツの中華風塩昆布和え", genre: "chuka",
    seasons: ["spring"], cost: 80, time: 5, emoji: "🥬",
    ingredients: [
      ["春キャベツ", 0.25, "個"], ["塩昆布", 10, "g"], ["ごま油", 1, "大さじ"], ["白いりごま", 1, "小さじ"],
    ],
  },
  {
    id: "aspara-gyuniku-itame", name: "アスパラと牛肉のオイスター炒め", genre: "chuka",
    seasons: ["spring"], cost: 450, time: 15, emoji: "🥩",
    ingredients: [
      ["グリーンアスパラ", 6, "本"], ["牛こま切れ肉", 150, "g"], ["にんにく", 1, "かけ"], ["オイスターソース", 1.5, "大さじ"],
      ["醤油", 1, "小さじ"], ["酒", 1, "大さじ"], ["片栗粉", 1, "小さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "sayaendo-tamago-itame", name: "絹さやと卵の中華炒め", genre: "chuka",
    seasons: ["spring"], cost: 120, time: 10, emoji: "🫛",
    ingredients: [
      ["絹さや", 80, "g"], ["卵", 3, "個"], ["鶏がらスープの素", 0.5, "小さじ"], ["塩", null, "少々"],
      ["こしょう", null, "少々"], ["ごま油", 1.5, "大さじ"],
    ],
  },
  {
    id: "shintamanegi-chuka-salad", name: "新玉ねぎとツナの中華サラダ", genre: "chuka",
    seasons: ["spring"], cost: 150, time: 10, emoji: "🧅",
    ingredients: [
      ["新玉ねぎ", 1, "個"], ["ツナ缶", 1, "缶"], ["醤油", 1, "大さじ"], ["酢", 1, "大さじ"],
      ["ごま油", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["白いりごま", null, "少々"],
    ],
  },
  {
    id: "ebi-shio-yakisoba", name: "えびと春野菜の塩焼きそば", genre: "chuka",
    seasons: ["spring"], cost: 300, time: 15, emoji: "🍝",
    ingredients: [
      ["焼きそば用中華麺", 2, "玉"], ["むきえび", 100, "g"], ["春キャベツ", 3, "枚"], ["絹さや", 8, "枚"],
      ["にんにく", 1, "かけ"], ["鶏がらスープの素", 1, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
      ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "niratama-soup", name: "ニラと卵の中華スープ", genre: "chuka",
    seasons: ["spring"], cost: 80, time: 10, emoji: "🥣",
    ingredients: [
      ["ニラ", 0.5, "束"], ["卵", 1, "個"], ["水", 400, "ml"], ["鶏がらスープの素", 2, "小さじ"],
      ["醤油", 1, "小さじ"], ["塩", null, "少々"], ["ごま油", null, "少々"], ["片栗粉", 1, "小さじ"],
    ],
  },
  {
    id: "ika-broccoli-itame", name: "いかとブロッコリーの塩炒め", genre: "chuka",
    seasons: ["spring"], cost: 300, time: 15, emoji: "🦑",
    ingredients: [
      ["するめいか", 1, "杯"], ["ブロッコリー", 0.5, "株"], ["しょうが", 1, "かけ"], ["鶏がらスープの素", 1, "小さじ"],
      ["酒", 1, "大さじ"], ["塩", null, "少々"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "harusame-salad", name: "春雨サラダ", genre: "chuka",
    seasons: ["spring", "summer"], cost: 120, time: 15, emoji: "🥗",
    ingredients: [
      ["春雨", 40, "g"], ["きゅうり", 1, "本"], ["ハム", 3, "枚"], ["にんじん", 0.25, "本"],
      ["酢", 2, "大さじ"], ["醤油", 1.5, "大さじ"], ["砂糖", 1, "大さじ"], ["ごま油", 1, "大さじ"],
      ["白いりごま", null, "少々"],
    ],
  },
  {
    id: "takenoko-shumai", name: "たけのこ入りしゅうまい", genre: "chuka",
    seasons: ["spring"], cost: 250, time: 35, emoji: "🥟",
    ingredients: [
      ["豚ひき肉", 200, "g"], ["ゆでたけのこ", 50, "g"], ["玉ねぎ", 0.25, "個"], ["しゅうまいの皮", 20, "枚"],
      ["片栗粉", 1, "大さじ"], ["醤油", 1, "小さじ"], ["オイスターソース", 1, "小さじ"], ["ごま油", 1, "小さじ"],
      ["砂糖", 1, "小さじ"],
    ],
  },
  {
    id: "asari-chuka-sakamushi", name: "あさりの中華蒸し", genre: "chuka",
    seasons: ["spring"], cost: 300, time: 15, emoji: "🐚",
    ingredients: [
      ["あさり（砂抜き済み）", 300, "g"], ["長ねぎ", 0.5, "本"], ["しょうが", 1, "かけ"], ["酒", 3, "大さじ"],
      ["オイスターソース", 1, "小さじ"], ["ごま油", 1, "大さじ"], ["赤唐辛子", 0.5, "本"],
    ],
  },
  {
    id: "ninnikunome-buta", name: "にんにくの芽と豚肉の炒め物", genre: "chuka",
    seasons: ["spring"], cost: 250, time: 15, emoji: "🌱",
    ingredients: [
      ["にんにくの芽", 1, "束"], ["豚バラ薄切り肉", 150, "g"], ["オイスターソース", 1, "大さじ"], ["醤油", 1, "小さじ"],
      ["酒", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "snap-hotate-itame", name: "スナップえんどうとほたての炒め物", genre: "chuka",
    seasons: ["spring"], cost: 400, time: 10, emoji: "🫛",
    ingredients: [
      ["スナップえんどう", 12, "本"], ["ベビーほたて", 120, "g"], ["しょうが", 1, "かけ"], ["鶏がらスープの素", 0.5, "小さじ"],
      ["酒", 1, "大さじ"], ["塩", null, "少々"], ["ごま油", 1, "大さじ"], ["片栗粉", 1, "小さじ"],
    ],
  },
  {
    id: "shinjaga-chuka-itame", name: "新じゃがの甘辛中華炒め", genre: "chuka",
    seasons: ["spring"], cost: 150, time: 20, emoji: "🥔",
    ingredients: [
      ["新じゃがいも", 3, "個"], ["豚ひき肉", 80, "g"], ["にんにく", 1, "かけ"], ["醤油", 1, "大さじ"],
      ["オイスターソース", 1, "小さじ"], ["砂糖", 1, "小さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "shungiku-suigyoza", name: "春菊と豚肉の水餃子", genre: "chuka",
    seasons: ["spring", "winter"], cost: 250, time: 40, emoji: "🥟",
    ingredients: [
      ["豚ひき肉", 150, "g"], ["春菊", 0.5, "束"], ["しょうが", 1, "かけ"], ["餃子の皮", 20, "枚"],
      ["醤油", 1, "小さじ"], ["ごま油", 1, "小さじ"], ["塩", null, "少々"], ["酢醤油", null, "適量"],
    ],
  },
  {
    id: "takenoko-chuka-soup", name: "たけのことわかめの中華スープ", genre: "chuka",
    seasons: ["spring"], cost: 100, time: 10, emoji: "🥣",
    ingredients: [
      ["ゆでたけのこ", 50, "g"], ["乾燥わかめ", 2, "g"], ["長ねぎ", 0.25, "本"], ["水", 400, "ml"],
      ["鶏がらスープの素", 2, "小さじ"], ["醤油", 1, "小さじ"], ["ごま油", null, "少々"], ["白いりごま", null, "少々"],
    ],
  },
  {
    id: "torimune-aspara-shioitame", name: "鶏むね肉とアスパラの塩炒め", genre: "chuka",
    seasons: ["spring"], cost: 250, time: 15, emoji: "🍗",
    ingredients: [
      ["鶏むね肉", 1, "枚"], ["グリーンアスパラ", 4, "本"], ["しめじ", 0.5, "パック"], ["にんにく", 1, "かけ"],
      ["鶏がらスープの素", 1, "小さじ"], ["酒", 1, "大さじ"], ["片栗粉", 1, "大さじ"], ["サラダ油", 1, "大さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "nanohana-chuka-ohitashi", name: "菜の花のごま油和え", genre: "chuka",
    seasons: ["spring"], cost: 120, time: 10, emoji: "🌼",
    ingredients: [
      ["菜の花", 1, "束"], ["ごま油", 1, "大さじ"], ["鶏がらスープの素", 0.5, "小さじ"], ["醤油", 1, "小さじ"],
      ["白いりごま", 1, "小さじ"],
    ],
  },
  {
    id: "kani-kamaboko-fuyou", name: "かにかまのふわふわ卵炒め", genre: "chuka",
    seasons: ["spring"], cost: 150, time: 10, emoji: "🍳",
    ingredients: [
      ["卵", 3, "個"], ["かに風味かまぼこ", 6, "本"], ["小ねぎ", 2, "本"], ["鶏がらスープの素", 0.5, "小さじ"],
      ["牛乳", 2, "大さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "tori-mune-yodare", name: "よだれ鶏", genre: "chuka",
    seasons: ["spring", "summer"], cost: 250, time: 25, emoji: "🌶️",
    ingredients: [
      ["鶏むね肉", 1, "枚"], ["酒", 1, "大さじ"], ["長ねぎ", 0.25, "本"], ["醤油", 2, "大さじ"],
      ["酢", 1, "大さじ"], ["砂糖", 1, "大さじ"], ["ラー油", 1, "小さじ"], ["白すりごま", 1, "大さじ"],
      ["にんにく", 1, "かけ"],
    ],
  },
  {
    id: "ebi-soramame-itame", name: "えびとそら豆の炒め物", genre: "chuka",
    seasons: ["spring"], cost: 400, time: 15, emoji: "🫛",
    ingredients: [
      ["むきえび", 120, "g"], ["そら豆（さやから出したもの）", 100, "g"], ["しょうが", 1, "かけ"], ["鶏がらスープの素", 0.5, "小さじ"],
      ["酒", 1, "大さじ"], ["塩", null, "少々"], ["片栗粉", 1, "小さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "chuka-chimaki", name: "中華おこわ（炊飯器）", genre: "chuka",
    seasons: ["spring"], cost: 300, time: 80, emoji: "🍙",
    ingredients: [
      ["もち米", 1.5, "合"], ["豚バラ薄切り肉", 100, "g"], ["干ししいたけ", 2, "枚"], ["ゆでたけのこ", 50, "g"],
      ["にんじん", 0.25, "本"], ["醤油", 1.5, "大さじ"], ["オイスターソース", 1, "大さじ"], ["酒", 1, "大さじ"],
      ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "cabbage-atsuage-misoitame", name: "春キャベツと厚揚げの味噌炒め", genre: "chuka",
    seasons: ["spring"], cost: 180, time: 15, emoji: "🥬",
    ingredients: [
      ["春キャベツ", 0.25, "個"], ["厚揚げ", 1, "枚"], ["甜麺醤", 1.5, "大さじ"], ["醤油", 1, "小さじ"],
      ["酒", 1, "大さじ"], ["豆板醤", 0.5, "小さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "goya-chuka-itame", name: "ゴーヤと豚肉のオイスター炒め", genre: "chuka",
    seasons: ["summer"], cost: 250, time: 15, emoji: "🥒",
    ingredients: [
      ["ゴーヤ", 1, "本"], ["豚バラ薄切り肉", 150, "g"], ["にんにく", 1, "かけ"], ["オイスターソース", 1, "大さじ"],
      ["醤油", 1, "小さじ"], ["酒", 1, "大さじ"], ["ごま油", 1, "大さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "nasu-chuka-nanbanzuke", name: "なすの中華風南蛮漬け", genre: "chuka",
    seasons: ["summer"], cost: 150, time: 20, emoji: "🍆",
    ingredients: [
      ["なす", 3, "本"], ["長ねぎ", 0.25, "本"], ["しょうが", 1, "かけ"], ["醤油", 2, "大さじ"],
      ["酢", 2, "大さじ"], ["砂糖", 1, "大さじ"], ["ごま油", 1, "小さじ"], ["サラダ油", 3, "大さじ"],
    ],
  },
  {
    id: "tataki-kyuri", name: "たたききゅうりの中華和え", genre: "chuka",
    seasons: ["summer"], cost: 80, time: 10, emoji: "🥒",
    ingredients: [
      ["きゅうり", 2, "本"], ["にんにく", 0.5, "かけ"], ["醤油", 1, "大さじ"], ["酢", 1, "大さじ"],
      ["ごま油", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["ラー油", null, "少々"],
    ],
  },
  {
    id: "tomato-tamago-itame", name: "トマトと卵の炒め物", genre: "chuka",
    seasons: ["summer"], cost: 150, time: 10, emoji: "🍅",
    ingredients: [
      ["トマト", 2, "個"], ["卵", 3, "個"], ["鶏がらスープの素", 0.5, "小さじ"], ["砂糖", 1, "小さじ"],
      ["塩", null, "少々"], ["サラダ油", 2, "大さじ"], ["小ねぎ", 1, "本"],
    ],
  },
  {
    id: "hiyashi-tantan", name: "冷やし担々麺", genre: "chuka",
    seasons: ["summer"], cost: 300, time: 20, emoji: "🍜",
    ingredients: [
      ["中華麺", 2, "玉"], ["豚ひき肉", 100, "g"], ["きゅうり", 1, "本"], ["練りごま", 3, "大さじ"],
      ["醤油", 2, "大さじ"], ["酢", 1, "大さじ"], ["砂糖", 1, "大さじ"], ["鶏がらスープ（冷）", 300, "ml"],
      ["ラー油", null, "適量"], ["甜麺醤", 1, "大さじ"],
    ],
  },
  {
    id: "kurage-kyuri", name: "くらげときゅうりの和え物", genre: "chuka",
    seasons: ["summer"], cost: 200, time: 10, emoji: "🥒",
    ingredients: [
      ["味つきくらげ", 100, "g"], ["きゅうり", 1, "本"], ["酢", 1, "大さじ"], ["ごま油", 1, "小さじ"],
      ["白いりごま", null, "少々"],
    ],
  },
  {
    id: "piman-buta-oyster", name: "ピーマンと豚肉のオイスター炒め", genre: "chuka",
    seasons: ["summer"], cost: 220, time: 15, emoji: "🫑",
    ingredients: [
      ["ピーマン", 4, "個"], ["豚こま切れ肉", 150, "g"], ["オイスターソース", 1.5, "大さじ"], ["醤油", 1, "小さじ"],
      ["酒", 1, "大さじ"], ["片栗粉", 1, "小さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "mabo-zucchini", name: "麻婆ズッキーニ", genre: "chuka",
    seasons: ["summer"], cost: 250, time: 20, emoji: "🌶️",
    ingredients: [
      ["ズッキーニ", 1, "本"], ["豚ひき肉", 120, "g"], ["長ねぎ", 0.25, "本"], ["にんにく", 1, "かけ"],
      ["豆板醤", 1, "小さじ"], ["甜麺醤", 1, "大さじ"], ["鶏がらスープ", 150, "ml"], ["醤油", 1, "小さじ"],
      ["片栗粉", 1, "小さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "edamame-chuka", name: "枝豆のピリ辛にんにく炒め", genre: "chuka",
    seasons: ["summer"], cost: 120, time: 10, emoji: "🫛",
    ingredients: [
      ["枝豆（さやつき）", 200, "g"], ["にんにく", 1, "かけ"], ["赤唐辛子", 1, "本"], ["ごま油", 1, "大さじ"],
      ["塩", 0.5, "小さじ"], ["醤油", 1, "小さじ"],
    ],
  },
  {
    id: "chuka-hiyayakko", name: "中華風冷ややっこ", genre: "chuka",
    seasons: ["summer"], cost: 100, time: 5, emoji: "🧊",
    ingredients: [
      ["絹ごし豆腐", 1, "丁"], ["ザーサイ（味つき）", 20, "g"], ["小ねぎ", 1, "本"], ["醤油", 1, "大さじ"],
      ["ごま油", 1, "小さじ"], ["ラー油", null, "少々"],
    ],
  },
  {
    id: "tori-lemon-itame", name: "鶏肉のレモン炒め", genre: "chuka",
    seasons: ["summer"], cost: 250, time: 20, emoji: "🍋",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["片栗粉", null, "適量"], ["レモン汁", 2, "大さじ"], ["はちみつ", 1, "大さじ"],
      ["醤油", 1, "大さじ"], ["鶏がらスープの素", 0.5, "小さじ"], ["水", 3, "大さじ"], ["サラダ油", 2, "大さじ"],
    ],
  },
  {
    id: "tomato-egg-soup", name: "トマトと卵の中華スープ", genre: "chuka",
    seasons: ["summer"], cost: 100, time: 10, emoji: "🥣",
    ingredients: [
      ["トマト", 1, "個"], ["卵", 1, "個"], ["水", 400, "ml"], ["鶏がらスープの素", 2, "小さじ"],
      ["塩", null, "少々"], ["ごま油", null, "少々"], ["片栗粉", 1, "小さじ"],
    ],
  },
  {
    id: "goya-chuka-salad", name: "ゴーヤの中華サラダ", genre: "chuka",
    seasons: ["summer"], cost: 120, time: 10, emoji: "🥗",
    ingredients: [
      ["ゴーヤ", 0.5, "本"], ["ツナ缶", 1, "缶"], ["醤油", 1, "大さじ"], ["酢", 1, "大さじ"],
      ["ごま油", 1, "小さじ"], ["砂糖", 1, "小さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "jajamen", name: "ジャージャー麺", genre: "chuka",
    seasons: ["summer"], cost: 250, time: 20, emoji: "🍜",
    ingredients: [
      ["中華麺", 2, "玉"], ["豚ひき肉", 150, "g"], ["長ねぎ", 0.5, "本"], ["しょうが", 1, "かけ"],
      ["甜麺醤", 2, "大さじ"], ["醤油", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["水", 100, "ml"],
      ["片栗粉", 1, "小さじ"], ["きゅうり", 1, "本"], ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "nasu-tenmenjan-itame", name: "なすの甜麺醤炒め", genre: "chuka",
    seasons: ["summer"], cost: 220, time: 15, emoji: "🍆",
    ingredients: [
      ["なす", 3, "本"], ["豚ひき肉", 100, "g"], ["ピーマン", 1, "個"], ["甜麺醤", 1.5, "大さじ"],
      ["醤油", 1, "小さじ"], ["酒", 1, "大さじ"], ["ごま油", 2, "大さじ"],
    ],
  },
  {
    id: "okura-chuka-ae", name: "オクラとささみの中華和え", genre: "chuka",
    seasons: ["summer"], cost: 180, time: 15, emoji: "🫛",
    ingredients: [
      ["オクラ", 8, "本"], ["鶏ささみ", 2, "本"], ["ごま油", 1, "大さじ"], ["鶏がらスープの素", 0.5, "小さじ"],
      ["醤油", 1, "小さじ"], ["白いりごま", 1, "小さじ"], ["酒", 1, "大さじ"],
    ],
  },
  {
    id: "tomato-ebi-chili", name: "トマト入りエビチリ", genre: "chuka",
    seasons: ["summer"], cost: 450, time: 20, emoji: "🍤",
    ingredients: [
      ["えび", 10, "尾"], ["トマト", 1, "個"], ["長ねぎ", 0.25, "本"], ["にんにく", 1, "かけ"],
      ["豆板醤", 1, "小さじ"], ["ケチャップ", 2, "大さじ"], ["鶏がらスープ", 100, "ml"], ["砂糖", 1, "小さじ"],
      ["片栗粉", null, "適量"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "chuka-sarada-men", name: "サラダ冷麺（ごまだれ）", genre: "chuka",
    seasons: ["summer"], cost: 280, time: 15, emoji: "🥗",
    ingredients: [
      ["中華麺", 2, "玉"], ["レタス", 3, "枚"], ["トマト", 1, "個"], ["ハム", 4, "枚"],
      ["きゅうり", 1, "本"], ["ごまだれ（市販）", 6, "大さじ"],
    ],
  },
  {
    id: "piman-jako-itame", name: "ピーマンとじゃこの炒め物", genre: "chuka",
    seasons: ["summer"], cost: 150, time: 10, emoji: "🫑",
    ingredients: [
      ["ピーマン", 4, "個"], ["ちりめんじゃこ", 20, "g"], ["ごま油", 1, "大さじ"], ["醤油", 1, "小さじ"],
      ["オイスターソース", 1, "小さじ"], ["白いりごま", null, "少々"],
    ],
  },
  {
    id: "corn-egg-soup", name: "コーンと卵の中華スープ", genre: "chuka",
    seasons: ["summer"], cost: 100, time: 10, emoji: "🌽",
    ingredients: [
      ["クリームコーン缶", 0.5, "缶"], ["卵", 1, "個"], ["水", 300, "ml"], ["鶏がらスープの素", 1.5, "小さじ"],
      ["塩", null, "少々"], ["片栗粉", 1, "小さじ"], ["小ねぎ", 1, "本"],
    ],
  },
  {
    id: "nasu-chuka-mushi", name: "蒸しなすの香味だれ", genre: "chuka",
    seasons: ["summer"], cost: 100, time: 15, emoji: "🍆",
    ingredients: [
      ["なす", 3, "本"], ["長ねぎ", 0.25, "本"], ["しょうが", 1, "かけ"], ["醤油", 2, "大さじ"],
      ["酢", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "ika-celery-shioitame", name: "いかとセロリの塩炒め", genre: "chuka",
    seasons: ["summer"], cost: 300, time: 15, emoji: "🦑",
    ingredients: [
      ["するめいか", 1, "杯"], ["セロリ", 1, "本"], ["にんにく", 1, "かけ"], ["鶏がらスープの素", 1, "小さじ"],
      ["酒", 1, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "buta-shabu-chuka-salad", name: "豚しゃぶの中華サラダ", genre: "chuka",
    seasons: ["summer"], cost: 300, time: 15, emoji: "🥗",
    ingredients: [
      ["豚ロースしゃぶしゃぶ用肉", 150, "g"], ["レタス", 3, "枚"], ["きゅうり", 1, "本"], ["トマト", 1, "個"],
      ["醤油", 2, "大さじ"], ["酢", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["ごま油", 1, "大さじ"],
      ["白いりごま", 1, "小さじ"],
    ],
  },
  {
    id: "chuka-zucchini-itame", name: "ズッキーニとベーコンのにんにく炒め", genre: "chuka",
    seasons: ["summer"], cost: 200, time: 10, emoji: "🥒",
    ingredients: [
      ["ズッキーニ", 1, "本"], ["ベーコン", 2, "枚"], ["にんにく", 1, "かけ"], ["鶏がらスープの素", 0.5, "小さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "kinoko-oyster-itame", name: "きのこと豚肉のオイスター炒め", genre: "chuka",
    seasons: ["autumn"], cost: 250, time: 15, emoji: "🍄",
    ingredients: [
      ["しめじ", 1, "パック"], ["エリンギ", 1, "パック"], ["豚こま切れ肉", 150, "g"], ["にんにく", 1, "かけ"],
      ["オイスターソース", 1.5, "大さじ"], ["醤油", 1, "小さじ"], ["酒", 1, "大さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "satsumaimo-tori-amazu", name: "さつまいもと鶏肉の甘酢炒め", genre: "chuka",
    seasons: ["autumn"], cost: 250, time: 25, emoji: "🍠",
    ingredients: [
      ["さつまいも", 0.5, "本"], ["鶏もも肉", 1, "枚"], ["片栗粉", null, "適量"], ["酢", 2, "大さじ"],
      ["砂糖", 2, "大さじ"], ["醤油", 1.5, "大さじ"], ["ケチャップ", 1, "大さじ"], ["水", 3, "大さじ"],
      ["サラダ油", 3, "大さじ"],
    ],
  },
  {
    id: "renkon-chuka-itame", name: "れんこんと豚肉の黒酢炒め", genre: "chuka",
    seasons: ["autumn", "winter"], cost: 280, time: 20, emoji: "🪷",
    ingredients: [
      ["れんこん", 150, "g"], ["豚こま切れ肉", 150, "g"], ["黒酢", 2, "大さじ"], ["砂糖", 1.5, "大さじ"],
      ["醤油", 1.5, "大さじ"], ["片栗粉", 1, "大さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "sanma-chuka", name: "さんまの中華風甘辛煮", genre: "chuka",
    seasons: ["autumn"], cost: 250, time: 25, emoji: "🐟",
    ingredients: [
      ["さんま", 2, "尾"], ["長ねぎ", 0.5, "本"], ["しょうが", 1, "かけ"], ["醤油", 2, "大さじ"],
      ["オイスターソース", 1, "大さじ"], ["砂糖", 1, "大さじ"], ["酒", 2, "大さじ"], ["水", 100, "ml"],
      ["片栗粉", null, "適量"], ["サラダ油", 2, "大さじ"],
    ],
  },
  {
    id: "kabocha-chuka-ni", name: "かぼちゃとひき肉のピリ辛煮", genre: "chuka",
    seasons: ["autumn"], cost: 200, time: 25, emoji: "🎃",
    ingredients: [
      ["かぼちゃ", 0.25, "個"], ["豚ひき肉", 100, "g"], ["にんにく", 1, "かけ"], ["豆板醤", 0.5, "小さじ"],
      ["醤油", 1, "大さじ"], ["砂糖", 1, "大さじ"], ["鶏がらスープ", 200, "ml"], ["片栗粉", 1, "小さじ"],
      ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "gyuniku-maitake-itame", name: "牛肉とまいたけの炒め物", genre: "chuka",
    seasons: ["autumn"], cost: 400, time: 15, emoji: "🍄",
    ingredients: [
      ["牛こま切れ肉", 150, "g"], ["まいたけ", 1, "パック"], ["長ねぎ", 0.5, "本"], ["オイスターソース", 1, "大さじ"],
      ["醤油", 1, "大さじ"], ["酒", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["片栗粉", 1, "小さじ"],
      ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "satoimo-chuka", name: "里いもの中華炒め煮", genre: "chuka",
    seasons: ["autumn"], cost: 200, time: 30, emoji: "🥔",
    ingredients: [
      ["里いも", 6, "個"], ["豚バラ薄切り肉", 100, "g"], ["しょうが", 1, "かけ"], ["オイスターソース", 1, "大さじ"],
      ["醤油", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["鶏がらスープ", 200, "ml"], ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "sake-chuka-ankake", name: "鮭の甘酢あんかけ", genre: "chuka",
    seasons: ["autumn"], cost: 320, time: 20, emoji: "🐟",
    ingredients: [
      ["生鮭", 2, "切れ"], ["玉ねぎ", 0.5, "個"], ["ピーマン", 1, "個"], ["にんじん", 0.25, "本"],
      ["酢", 2, "大さじ"], ["砂糖", 2, "大さじ"], ["ケチャップ", 2, "大さじ"], ["醤油", 1, "大さじ"],
      ["水", 100, "ml"], ["片栗粉", null, "適量"], ["サラダ油", 2, "大さじ"],
    ],
  },
  {
    id: "chuka-kinoko-soup", name: "きのこの酸辣湯", genre: "chuka",
    seasons: ["autumn", "winter"], cost: 150, time: 15, emoji: "🥣",
    ingredients: [
      ["しいたけ", 2, "枚"], ["えのき", 0.5, "袋"], ["絹ごし豆腐", 0.25, "丁"], ["卵", 1, "個"],
      ["水", 400, "ml"], ["鶏がらスープの素", 2, "小さじ"], ["醤油", 1, "大さじ"], ["酢", 2, "大さじ"],
      ["ラー油", null, "少々"], ["こしょう", null, "少々"], ["片栗粉", 1, "大さじ"],
    ],
  },
  {
    id: "akinasu-kurozu-itame", name: "秋なすと豚肉の黒酢炒め", genre: "chuka",
    seasons: ["autumn"], cost: 250, time: 15, emoji: "🍆",
    ingredients: [
      ["なす", 2, "本"], ["豚こま切れ肉", 150, "g"], ["黒酢", 2, "大さじ"], ["砂糖", 1.5, "大さじ"],
      ["醤油", 1.5, "大さじ"], ["片栗粉", 1, "大さじ"], ["サラダ油", 2, "大さじ"],
    ],
  },
  {
    id: "gobo-chuka-kinpira", name: "ごぼうのピリ辛中華きんぴら", genre: "chuka",
    seasons: ["autumn", "winter"], cost: 150, time: 15, emoji: "🥢",
    ingredients: [
      ["ごぼう", 1, "本"], ["豚ひき肉", 80, "g"], ["豆板醤", 0.5, "小さじ"], ["醤油", 1, "大さじ"],
      ["砂糖", 1, "小さじ"], ["ごま油", 1, "大さじ"], ["白いりごま", null, "少々"],
    ],
  },
  {
    id: "chuka-takikomi", name: "中華風炊き込みご飯", genre: "chuka",
    seasons: ["autumn"], cost: 250, time: 70, emoji: "🍚",
    ingredients: [
      ["米", 1.5, "合"], ["豚バラ薄切り肉", 100, "g"], ["しいたけ", 2, "枚"], ["にんじん", 0.25, "本"],
      ["ゆでたけのこ", 50, "g"], ["醤油", 1.5, "大さじ"], ["オイスターソース", 1, "大さじ"], ["酒", 1, "大さじ"],
      ["鶏がらスープの素", 1, "小さじ"], ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "maitake-chuka-tamago", name: "まいたけとニラの卵炒め", genre: "chuka",
    seasons: ["autumn"], cost: 150, time: 10, emoji: "🍄",
    ingredients: [
      ["まいたけ", 1, "パック"], ["ニラ", 0.5, "束"], ["卵", 3, "個"], ["オイスターソース", 1, "小さじ"],
      ["醤油", 1, "小さじ"], ["ごま油", 1.5, "大さじ"],
    ],
  },
  {
    id: "buta-kakuni-chuka", name: "豚バラ肉の黒酢煮", genre: "chuka",
    seasons: ["autumn", "winter"], cost: 400, time: 60, emoji: "🐖",
    ingredients: [
      ["豚バラかたまり肉", 300, "g"], ["ゆで卵", 2, "個"], ["しょうが", 1, "かけ"], ["黒酢", 50, "ml"],
      ["醤油", 3, "大さじ"], ["砂糖", 2, "大さじ"], ["酒", 50, "ml"], ["水", 300, "ml"],
    ],
  },
  {
    id: "ebi-shumai", name: "えびしゅうまい", genre: "chuka",
    seasons: ["all"], cost: 350, time: 35, emoji: "🥟",
    ingredients: [
      ["むきえび", 150, "g"], ["豚ひき肉", 100, "g"], ["玉ねぎ", 0.25, "個"], ["しゅうまいの皮", 20, "枚"],
      ["片栗粉", 1, "大さじ"], ["醤油", 1, "小さじ"], ["ごま油", 1, "小さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "kinoko-ankake-tofu", name: "きのこあんかけ豆腐", genre: "chuka",
    seasons: ["autumn"], cost: 150, time: 15, emoji: "🍄",
    ingredients: [
      ["絹ごし豆腐", 1, "丁"], ["しめじ", 0.5, "パック"], ["えのき", 0.5, "袋"], ["鶏がらスープ", 200, "ml"],
      ["オイスターソース", 1, "大さじ"], ["醤油", 1, "小さじ"], ["片栗粉", 1, "大さじ"], ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "tori-kuri-amakara", name: "鶏肉と栗の甘辛煮", genre: "chuka",
    seasons: ["autumn"], cost: 400, time: 35, emoji: "🌰",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["むき栗（甘栗）", 100, "g"], ["しいたけ", 3, "枚"], ["醤油", 2, "大さじ"],
      ["オイスターソース", 1, "大さじ"], ["砂糖", 1, "大さじ"], ["酒", 2, "大さじ"], ["水", 150, "ml"],
      ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "yamaimo-chuka", name: "長いもの中華炒め", genre: "chuka",
    seasons: ["autumn", "winter"], cost: 200, time: 15, emoji: "🥔",
    ingredients: [
      ["長いも", 200, "g"], ["豚バラ薄切り肉", 100, "g"], ["にんにく", 1, "かけ"], ["オイスターソース", 1, "大さじ"],
      ["醤油", 1, "小さじ"], ["ごま油", 1, "大さじ"], ["小ねぎ", 2, "本"],
    ],
  },
  {
    id: "saba-chuka-ankake", name: "さばの香味ソースがけ", genre: "chuka",
    seasons: ["autumn", "winter"], cost: 250, time: 20, emoji: "🐟",
    ingredients: [
      ["さば（半身）", 1, "枚"], ["片栗粉", null, "適量"], ["長ねぎ", 0.25, "本"], ["しょうが", 1, "かけ"],
      ["醤油", 2, "大さじ"], ["酢", 1, "大さじ"], ["砂糖", 1, "大さじ"], ["ごま油", 1, "小さじ"],
      ["サラダ油", 2, "大さじ"],
    ],
  },
  {
    id: "hakusai-uzura-umani", name: "白菜とうずら卵の中華うま煮", genre: "chuka",
    seasons: ["autumn", "winter"], cost: 250, time: 20, emoji: "🥬",
    ingredients: [
      ["白菜", 0.125, "個"], ["豚こま切れ肉", 100, "g"], ["うずらの卵（水煮）", 6, "個"], ["にんじん", 0.25, "本"],
      ["鶏がらスープ", 200, "ml"], ["オイスターソース", 1, "大さじ"], ["醤油", 1, "小さじ"], ["片栗粉", 1, "大さじ"],
      ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "jagaimo-chuka-itame", name: "じゃがいもの細切り炒め", genre: "chuka",
    seasons: ["all"], cost: 80, time: 15, emoji: "🥔",
    ingredients: [
      ["じゃがいも", 2, "個"], ["ピーマン", 1, "個"], ["酢", 1, "大さじ"], ["鶏がらスープの素", 0.5, "小さじ"],
      ["塩", null, "少々"], ["赤唐辛子", 0.5, "本"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "renkon-amazu-itame", name: "れんこんの甘酢炒め", genre: "chuka",
    seasons: ["autumn", "winter"], cost: 120, time: 15, emoji: "🪷",
    ingredients: [
      ["れんこん", 200, "g"], ["酢", 2, "大さじ"], ["砂糖", 1.5, "大さじ"], ["醤油", 1, "大さじ"],
      ["ごま油", 1, "大さじ"], ["赤唐辛子", 0.5, "本"],
    ],
  },
  {
    id: "shungiku-buta-itame", name: "春菊と豚肉の中華炒め", genre: "chuka",
    seasons: ["autumn", "winter"], cost: 250, time: 10, emoji: "🥬",
    ingredients: [
      ["春菊", 1, "束"], ["豚バラ薄切り肉", 150, "g"], ["にんにく", 1, "かけ"], ["オイスターソース", 1, "大さじ"],
      ["醤油", 1, "小さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "daikon-buta-chuka-ni", name: "大根と豚バラの中華煮", genre: "chuka",
    seasons: ["autumn", "winter"], cost: 250, time: 35, emoji: "🥢",
    ingredients: [
      ["大根", 10, "cm"], ["豚バラ薄切り肉", 150, "g"], ["しょうが", 1, "かけ"], ["鶏がらスープ", 300, "ml"],
      ["オイスターソース", 1.5, "大さじ"], ["醤油", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "hakusai-ankake", name: "白菜の中華クリーム煮", genre: "chuka",
    seasons: ["winter"], cost: 200, time: 20, emoji: "🥬",
    ingredients: [
      ["白菜", 0.25, "個"], ["ハム", 4, "枚"], ["鶏がらスープ", 200, "ml"], ["牛乳", 150, "ml"],
      ["塩", null, "少々"], ["片栗粉", 1, "大さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "chuka-nabe-tori", name: "鶏だんごの中華鍋", genre: "chuka",
    seasons: ["winter"], cost: 300, time: 30, emoji: "🍲",
    ingredients: [
      ["鶏ひき肉", 200, "g"], ["長ねぎ", 1, "本"], ["しょうが", 1, "かけ"], ["白菜", 0.125, "個"],
      ["チンゲン菜", 1, "株"], ["春雨", 30, "g"], ["しいたけ", 4, "枚"], ["水", 800, "ml"],
      ["鶏がらスープの素", 1.5, "大さじ"], ["醤油", 1, "大さじ"], ["片栗粉", 1, "大さじ"], ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "maabo-hakusai", name: "麻婆白菜", genre: "chuka",
    seasons: ["winter"], cost: 220, time: 20, emoji: "🌶️",
    ingredients: [
      ["白菜", 0.125, "個"], ["豚ひき肉", 120, "g"], ["長ねぎ", 0.25, "本"], ["にんにく", 1, "かけ"],
      ["豆板醤", 1, "小さじ"], ["甜麺醤", 1, "大さじ"], ["鶏がらスープ", 150, "ml"], ["醤油", 1, "小さじ"],
      ["片栗粉", 1, "大さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "kaki-oyster-itame", name: "かきとチンゲン菜のオイスター炒め", genre: "chuka",
    seasons: ["winter"], cost: 500, time: 15, emoji: "🦪",
    ingredients: [
      ["かき（加熱用）", 200, "g"], ["チンゲン菜", 2, "株"], ["しょうが", 1, "かけ"], ["オイスターソース", 1.5, "大さじ"],
      ["酒", 1, "大さじ"], ["醤油", 1, "小さじ"], ["片栗粉", null, "適量"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "daikon-tebamoto-soup", name: "大根と鶏手羽の中華スープ", genre: "chuka",
    seasons: ["winter"], cost: 250, time: 45, emoji: "🥣",
    ingredients: [
      ["鶏手羽元", 6, "本"], ["大根", 8, "cm"], ["しょうが", 1, "かけ"], ["長ねぎ", 0.5, "本"],
      ["水", 800, "ml"], ["鶏がらスープの素", 1, "小さじ"], ["酒", 2, "大さじ"], ["塩", 0.5, "小さじ"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "broccoli-ebi-shioitame", name: "ブロッコリーとえびの塩炒め", genre: "chuka",
    seasons: ["winter"], cost: 350, time: 15, emoji: "🥦",
    ingredients: [
      ["ブロッコリー", 1, "株"], ["むきえび", 120, "g"], ["にんにく", 1, "かけ"], ["鶏がらスープの素", 1, "小さじ"],
      ["酒", 1, "大さじ"], ["塩", null, "少々"], ["片栗粉", 1, "小さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "negi-chashu", name: "焼豚とねぎの和え物", genre: "chuka",
    seasons: ["winter"], cost: 250, time: 10, emoji: "🥢",
    ingredients: [
      ["焼豚（市販）", 100, "g"], ["長ねぎ", 1, "本"], ["ごま油", 1, "大さじ"], ["醤油", 1, "小さじ"],
      ["ラー油", null, "少々"], ["白いりごま", null, "少々"],
    ],
  },
  {
    id: "chingensai-hotate-cream", name: "チンゲン菜とホタテのクリーム煮", genre: "chuka",
    seasons: ["winter"], cost: 400, time: 15, emoji: "🥬",
    ingredients: [
      ["チンゲン菜", 2, "株"], ["ベビーほたて", 120, "g"], ["鶏がらスープ", 150, "ml"], ["牛乳", 150, "ml"],
      ["塩", null, "少々"], ["片栗粉", 1, "大さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "butabara-negishio", name: "豚バラとねぎの塩だれ炒め", genre: "chuka",
    seasons: ["winter"], cost: 250, time: 15, emoji: "🐖",
    ingredients: [
      ["豚バラ薄切り肉", 200, "g"], ["長ねぎ", 1, "本"], ["鶏がらスープの素", 1, "小さじ"], ["レモン汁", 1, "大さじ"],
      ["ごま油", 1, "大さじ"], ["にんにく", 1, "かけ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "chuka-zosui", name: "中華がゆ", genre: "chuka",
    seasons: ["winter"], cost: 150, time: 40, emoji: "🍚",
    ingredients: [
      ["米", 0.5, "合"], ["鶏ささみ", 2, "本"], ["しょうが", 1, "かけ"], ["水", 800, "ml"],
      ["鶏がらスープの素", 1, "大さじ"], ["塩", null, "少々"], ["ごま油", 1, "小さじ"], ["小ねぎ", 2, "本"],
      ["ザーサイ（味つき）", 20, "g"],
    ],
  },
  {
    id: "buri-chuka-teriyaki", name: "ぶりの中華照り焼き", genre: "chuka",
    seasons: ["winter"], cost: 400, time: 20, emoji: "🐟",
    ingredients: [
      ["ぶり", 2, "切れ"], ["長ねぎ", 0.5, "本"], ["片栗粉", null, "適量"], ["オイスターソース", 1, "大さじ"],
      ["醤油", 1, "大さじ"], ["砂糖", 1, "大さじ"], ["酒", 1, "大さじ"], ["にんにく", 1, "かけ"],
      ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "chuka-kabu-itame", name: "かぶと豚肉の中華炒め", genre: "chuka",
    seasons: ["winter"], cost: 220, time: 15, emoji: "🥬",
    ingredients: [
      ["かぶ", 3, "個"], ["かぶの葉", 1, "個分"], ["豚こま切れ肉", 150, "g"], ["オイスターソース", 1, "大さじ"],
      ["醤油", 1, "小さじ"], ["酒", 1, "大さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "dandan-nabe", name: "坦々鍋", genre: "chuka",
    seasons: ["winter"], cost: 400, time: 30, emoji: "🍲",
    ingredients: [
      ["豚ひき肉", 150, "g"], ["白菜", 0.125, "個"], ["ニラ", 0.5, "束"], ["もやし", 0.5, "袋"],
      ["木綿豆腐", 0.5, "丁"], ["練りごま", 3, "大さじ"], ["味噌", 1, "大さじ"], ["豆板醤", 1, "小さじ"],
      ["鶏がらスープ", 800, "ml"], ["醤油", 1, "大さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "shungiku-chuka-salad", name: "春菊と焼きのりの中華サラダ", genre: "chuka",
    seasons: ["winter"], cost: 120, time: 5, emoji: "🥗",
    ingredients: [
      ["春菊（葉の部分）", 1, "束"], ["焼きのり", 1, "枚"], ["醤油", 1, "大さじ"], ["ごま油", 1, "大さじ"],
      ["酢", 1, "小さじ"], ["白いりごま", 1, "小さじ"],
    ],
  },
  {
    id: "buta-niku-dango-ankake", name: "肉だんごの甘酢あん", genre: "chuka",
    seasons: ["all"], cost: 250, time: 30, emoji: "🧆",
    ingredients: [
      ["豚ひき肉", 250, "g"], ["玉ねぎ", 0.25, "個"], ["片栗粉", 1, "大さじ"], ["卵", 1, "個"],
      ["酢", 3, "大さじ"], ["砂糖", 3, "大さじ"], ["ケチャップ", 2, "大さじ"], ["醤油", 1, "大さじ"],
      ["水", 100, "ml"], ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "chinjao-gobo", name: "牛肉とごぼうの中華炒め", genre: "chuka",
    seasons: ["winter"], cost: 400, time: 15, emoji: "🥩",
    ingredients: [
      ["牛こま切れ肉", 150, "g"], ["ごぼう", 0.5, "本"], ["ピーマン", 2, "個"], ["オイスターソース", 1, "大さじ"],
      ["醤油", 1, "大さじ"], ["酒", 1, "大さじ"], ["片栗粉", 1, "小さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "tofu-egg-soup", name: "豆腐と卵の中華スープ", genre: "chuka",
    seasons: ["winter"], cost: 100, time: 10, emoji: "🥣",
    ingredients: [
      ["絹ごし豆腐", 0.5, "丁"], ["卵", 1, "個"], ["長ねぎ", 0.25, "本"], ["水", 400, "ml"],
      ["鶏がらスープの素", 2, "小さじ"], ["醤油", 1, "小さじ"], ["片栗粉", 1, "小さじ"], ["ごま油", null, "少々"],
    ],
  },
  {
    id: "chingensai-atsuage-itame", name: "チンゲン菜と厚揚げの炒め物", genre: "chuka",
    seasons: ["winter"], cost: 180, time: 10, emoji: "🥬",
    ingredients: [
      ["チンゲン菜", 2, "株"], ["厚揚げ", 1, "枚"], ["にんにく", 1, "かけ"], ["オイスターソース", 1, "大さじ"],
      ["醤油", 1, "小さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "negi-buta-misoitame", name: "長ねぎと豚肉の味噌炒め", genre: "chuka",
    seasons: ["winter"], cost: 220, time: 15, emoji: "🐖",
    ingredients: [
      ["長ねぎ", 2, "本"], ["豚バラ薄切り肉", 150, "g"], ["甜麺醤", 1.5, "大さじ"], ["豆板醤", 0.5, "小さじ"],
      ["醤油", 1, "小さじ"], ["酒", 1, "大さじ"], ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "chuka-kani-soup", name: "かにかまと白菜のとろみスープ", genre: "chuka",
    seasons: ["winter"], cost: 120, time: 15, emoji: "🥣",
    ingredients: [
      ["白菜", 2, "枚"], ["かに風味かまぼこ", 4, "本"], ["しょうが", 1, "かけ"], ["水", 400, "ml"],
      ["鶏がらスープの素", 2, "小さじ"], ["塩", null, "少々"], ["片栗粉", 1, "大さじ"], ["ごま油", null, "少々"],
    ],
  },
  {
    id: "tara-chuka-mushi", name: "たらの中華蒸し", genre: "chuka",
    seasons: ["winter"], cost: 350, time: 20, emoji: "🐟",
    ingredients: [
      ["生たら", 2, "切れ"], ["長ねぎ", 0.5, "本"], ["しょうが", 1, "かけ"], ["酒", 1, "大さじ"],
      ["醤油", 1.5, "大さじ"], ["ごま油", 1.5, "大さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "daikon-mochi", name: "大根もち", genre: "chuka",
    seasons: ["winter"], cost: 120, time: 25, emoji: "🥞",
    ingredients: [
      ["大根", 8, "cm"], ["片栗粉", 5, "大さじ"], ["ベーコン", 2, "枚"], ["小ねぎ", 2, "本"],
      ["鶏がらスープの素", 1, "小さじ"], ["ごま油", 1, "大さじ"], ["酢醤油", null, "適量"],
    ],
  },
  {
    id: "hakusai-buta-kasanemushi", name: "白菜と豚肉の重ね蒸し（中華だれ）", genre: "chuka",
    seasons: ["winter"], cost: 280, time: 20, emoji: "🥬",
    ingredients: [
      ["白菜", 0.125, "個"], ["豚バラ薄切り肉", 150, "g"], ["酒", 2, "大さじ"], ["醤油", 1.5, "大さじ"],
      ["酢", 1, "大さじ"], ["ごま油", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["ラー油", null, "少々"],
    ],
  },
  {
    id: "ankake-chahan", name: "あんかけチャーハン", genre: "chuka",
    seasons: ["winter"], cost: 250, time: 20, emoji: "🍚",
    ingredients: [
      ["ご飯", 2, "膳"], ["卵", 2, "個"], ["長ねぎ", 0.5, "本"], ["かに風味かまぼこ", 4, "本"],
      ["鶏がらスープ", 250, "ml"], ["醤油", 1, "大さじ"], ["片栗粉", 1, "大さじ"], ["サラダ油", 1.5, "大さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "chuka-shoyu-ramen", name: "醤油ラーメン", genre: "chuka",
    seasons: ["all"], cost: 300, time: 20, emoji: "🍜",
    ingredients: [
      ["中華麺", 2, "玉"], ["焼豚（市販）", 4, "枚"], ["ゆで卵", 1, "個"], ["メンマ（味つき）", 40, "g"],
      ["長ねぎ", 0.25, "本"], ["水", 800, "ml"], ["鶏がらスープの素", 1.5, "大さじ"], ["醤油", 3, "大さじ"],
      ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "miso-ramen", name: "野菜たっぷり味噌ラーメン", genre: "chuka",
    seasons: ["winter"], cost: 300, time: 20, emoji: "🍜",
    ingredients: [
      ["中華麺", 2, "玉"], ["豚ひき肉", 80, "g"], ["もやし", 1, "袋"], ["キャベツ", 2, "枚"],
      ["にんじん", 0.25, "本"], ["にんにく", 1, "かけ"], ["水", 800, "ml"], ["鶏がらスープの素", 1, "大さじ"],
      ["味噌", 3, "大さじ"], ["ごま油", 1, "大さじ"], ["コーン缶", 40, "g"],
    ],
  },
  {
    id: "wantan-soup", name: "ワンタンスープ", genre: "chuka",
    seasons: ["all"], cost: 200, time: 25, emoji: "🥟",
    ingredients: [
      ["豚ひき肉", 100, "g"], ["ワンタンの皮", 16, "枚"], ["長ねぎ", 0.25, "本"], ["しょうが", 1, "かけ"],
      ["水", 600, "ml"], ["鶏がらスープの素", 1, "大さじ"], ["醤油", 1, "小さじ"], ["ごま油", null, "少々"],
      ["チンゲン菜", 1, "株"],
    ],
  },
  {
    id: "buta-kimchi", name: "豚キムチ炒め", genre: "chuka",
    seasons: ["all"], cost: 250, time: 10, emoji: "🌶️",
    ingredients: [
      ["豚バラ薄切り肉", 150, "g"], ["キムチ", 150, "g"], ["ニラ", 0.5, "束"], ["醤油", 1, "小さじ"],
      ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "moyashi-niku-itame", name: "肉野菜炒め", genre: "chuka",
    seasons: ["all"], cost: 200, time: 15, emoji: "🥬",
    ingredients: [
      ["豚こま切れ肉", 150, "g"], ["キャベツ", 3, "枚"], ["もやし", 1, "袋"], ["にんじん", 0.25, "本"],
      ["ピーマン", 1, "個"], ["鶏がらスープの素", 1, "小さじ"], ["醤油", 1, "小さじ"], ["塩", null, "少々"],
      ["こしょう", null, "少々"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "mabo-don", name: "麻婆丼", genre: "chuka",
    seasons: ["all"], cost: 220, time: 20, emoji: "🍚",
    ingredients: [
      ["木綿豆腐", 1, "丁"], ["豚ひき肉", 100, "g"], ["長ねぎ", 0.5, "本"], ["にんにく", 1, "かけ"],
      ["豆板醤", 1, "小さじ"], ["甜麺醤", 1, "大さじ"], ["鶏がらスープ", 150, "ml"], ["醤油", 1, "小さじ"],
      ["片栗粉", 1, "大さじ"], ["ご飯", 2, "膳"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "tori-amazu-itame", name: "鶏肉の甘酢炒め", genre: "chuka",
    seasons: ["all"], cost: 250, time: 20, emoji: "🍗",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["玉ねぎ", 0.5, "個"], ["ピーマン", 2, "個"], ["片栗粉", null, "適量"],
      ["酢", 2, "大さじ"], ["砂糖", 2, "大さじ"], ["ケチャップ", 2, "大さじ"], ["醤油", 1, "大さじ"],
      ["水", 3, "大さじ"], ["サラダ油", 2, "大さじ"],
    ],
  },
  {
    id: "gyoza-sui", name: "水餃子", genre: "chuka",
    seasons: ["all"], cost: 200, time: 40, emoji: "🥟",
    ingredients: [
      ["豚ひき肉", 150, "g"], ["白菜", 2, "枚"], ["ニラ", 0.25, "束"], ["しょうが", 1, "かけ"],
      ["餃子の皮（厚めのもの）", 20, "枚"], ["醤油", 1, "小さじ"], ["ごま油", 1, "小さじ"], ["酢醤油", null, "適量"],
    ],
  },
  {
    id: "mushidori-negisauce", name: "蒸し鶏のねぎソース", genre: "chuka",
    seasons: ["all"], cost: 220, time: 25, emoji: "🍗",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["酒", 1, "大さじ"], ["長ねぎ", 0.5, "本"], ["しょうが", 1, "かけ"],
      ["醤油", 1.5, "大さじ"], ["酢", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["ごま油", 1, "大さじ"],
      ["レタス", 2, "枚"],
    ],
  },
  {
    id: "lettuce-chahan", name: "レタスチャーハン", genre: "chuka",
    seasons: ["all"], cost: 150, time: 15, emoji: "🍚",
    ingredients: [
      ["ご飯", 2, "膳"], ["卵", 2, "個"], ["レタス", 3, "枚"], ["ハム", 3, "枚"],
      ["長ねぎ", 0.25, "本"], ["鶏がらスープの素", 1, "小さじ"], ["醤油", 1, "小さじ"], ["サラダ油", 1.5, "大さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "hikiniku-harusame-itame", name: "ひき肉と春雨の炒め物", genre: "chuka",
    seasons: ["all"], cost: 180, time: 15, emoji: "🍜",
    ingredients: [
      ["春雨", 50, "g"], ["豚ひき肉", 100, "g"], ["ニラ", 0.5, "束"], ["にんにく", 1, "かけ"],
      ["醤油", 1.5, "大さじ"], ["オイスターソース", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["水", 150, "ml"],
      ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "daikon-buta-pirikara", name: "大根と豚肉のピリ辛炒め", genre: "chuka",
    seasons: ["all"], cost: 200, time: 15, emoji: "🌶️",
    ingredients: [
      ["大根", 8, "cm"], ["豚こま切れ肉", 150, "g"], ["豆板醤", 0.5, "小さじ"], ["醤油", 1.5, "大さじ"],
      ["砂糖", 1, "小さじ"], ["酒", 1, "大さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "tebasaki-amakara", name: "手羽先の甘辛揚げ", genre: "chuka",
    seasons: ["all"], cost: 280, time: 30, emoji: "🍗",
    ingredients: [
      ["鶏手羽先", 8, "本"], ["片栗粉", null, "適量"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"],
      ["砂糖", 1, "大さじ"], ["にんにく", 1, "かけ"], ["白いりごま", 1, "大さじ"], ["こしょう", null, "適量"],
      ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "gomoku-ankake-gohan", name: "五目あんかけご飯", genre: "chuka",
    seasons: ["all"], cost: 280, time: 20, emoji: "🍚",
    ingredients: [
      ["ご飯", 2, "膳"], ["豚こま切れ肉", 100, "g"], ["白菜", 2, "枚"], ["にんじん", 0.25, "本"],
      ["しいたけ", 2, "枚"], ["うずらの卵（水煮）", 4, "個"], ["鶏がらスープ", 250, "ml"], ["オイスターソース", 1, "大さじ"],
      ["醤油", 1, "小さじ"], ["片栗粉", 1, "大さじ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "chuka-cabbage-shio", name: "キャベツの塩昆布にんにく炒め", genre: "chuka",
    seasons: ["all"], cost: 80, time: 10, emoji: "🥬",
    ingredients: [
      ["キャベツ", 0.25, "個"], ["塩昆布", 8, "g"], ["にんにく", 1, "かけ"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "moyashi-namuru", name: "もやしの中華和え", genre: "chuka",
    seasons: ["all"], cost: 50, time: 10, emoji: "🥢",
    ingredients: [
      ["もやし", 1, "袋"], ["ごま油", 1, "大さじ"], ["鶏がらスープの素", 0.5, "小さじ"], ["醤油", 1, "小さじ"],
      ["白いりごま", 1, "小さじ"],
    ],
  },
  {
    id: "shiromi-amazu-ankake", name: "白身魚の甘酢あんかけ", genre: "chuka",
    seasons: ["all"], cost: 350, time: 20, emoji: "🐟",
    ingredients: [
      ["白身魚（たらなど）", 2, "切れ"], ["玉ねぎ", 0.5, "個"], ["にんじん", 0.25, "本"], ["ピーマン", 1, "個"],
      ["酢", 2, "大さじ"], ["砂糖", 2, "大さじ"], ["醤油", 1.5, "大さじ"], ["水", 100, "ml"],
      ["片栗粉", null, "適量"], ["サラダ油", 2, "大さじ"],
    ],
  },
  {
    id: "yakibuta-don", name: "焼豚丼", genre: "chuka",
    seasons: ["all"], cost: 280, time: 10, emoji: "🍚",
    ingredients: [
      ["焼豚（市販）", 150, "g"], ["ご飯", 2, "膳"], ["長ねぎ", 0.25, "本"], ["醤油", 1, "大さじ"],
      ["みりん", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["卵黄", 2, "個"],
    ],
  },
  {
    id: "chuka-wakame-soup", name: "わかめスープ", genre: "chuka",
    seasons: ["all"], cost: 50, time: 5, emoji: "🥣",
    ingredients: [
      ["乾燥わかめ", 3, "g"], ["長ねぎ", 0.25, "本"], ["水", 400, "ml"], ["鶏がらスープの素", 2, "小さじ"],
      ["醤油", 1, "小さじ"], ["白いりごま", 1, "小さじ"], ["ごま油", null, "少々"],
    ],
  },
  {
    id: "tomato-egg-ankakedon", name: "トマトと卵のあんかけ丼", genre: "chuka",
    seasons: ["summer"], cost: 180, time: 15, emoji: "🍅",
    ingredients: [
      ["トマト", 2, "個"], ["卵", 3, "個"], ["ご飯", 2, "膳"], ["鶏がらスープ", 150, "ml"],
      ["ケチャップ", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["片栗粉", 1, "小さじ"], ["サラダ油", 1.5, "大さじ"],
      ["塩", null, "少々"],
    ],
  },
  {
    id: "saba-tobanjan-ni", name: "さばの豆板醤煮", genre: "chuka",
    seasons: ["autumn", "winter"], cost: 250, time: 25, emoji: "🐟",
    ingredients: [
      ["さば（半身）", 1, "枚"], ["長ねぎ", 0.5, "本"], ["しょうが", 1, "かけ"], ["豆板醤", 1, "小さじ"],
      ["味噌", 1, "大さじ"], ["醤油", 1, "大さじ"], ["砂糖", 1, "大さじ"], ["酒", 2, "大さじ"],
      ["水", 150, "ml"],
    ],
  },
  {
    id: "ebi-broccoli-mayo", name: "えびとブロッコリーのマヨ炒め", genre: "chuka",
    seasons: ["all"], cost: 350, time: 15, emoji: "🍤",
    ingredients: [
      ["むきえび", 150, "g"], ["ブロッコリー", 0.5, "株"], ["マヨネーズ", 2, "大さじ"], ["ケチャップ", 1, "小さじ"],
      ["鶏がらスープの素", 0.5, "小さじ"], ["片栗粉", 1, "大さじ"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "agedashi-chuka-an", name: "揚げ出し豆腐の中華あん", genre: "chuka",
    seasons: ["all"], cost: 150, time: 20, emoji: "🧈",
    ingredients: [
      ["木綿豆腐", 1, "丁"], ["片栗粉", null, "適量"], ["豚ひき肉", 60, "g"], ["鶏がらスープ", 150, "ml"],
      ["オイスターソース", 1, "大さじ"], ["醤油", 1, "小さじ"], ["小ねぎ", 2, "本"], ["サラダ油", 3, "大さじ"],
    ],
  },
  {
    id: "nira-chijimi", name: "ニラとひき肉のチヂミ", genre: "chuka",
    seasons: ["all"], cost: 150, time: 20, emoji: "🥞",
    ingredients: [
      ["ニラ", 1, "束"], ["豚ひき肉", 80, "g"], ["小麦粉", 80, "g"], ["片栗粉", 2, "大さじ"],
      ["卵", 1, "個"], ["水", 100, "ml"], ["ごま油", 2, "大さじ"], ["醤油", 2, "大さじ"],
      ["酢", 1, "大さじ"],
    ],
  },
  {
    id: "rebanira", name: "レバニラ炒め", genre: "chuka",
    seasons: ["all"], cost: 220, time: 20, emoji: "🥬",
    ingredients: [
      ["豚レバー", 150, "g"], ["ニラ", 1, "束"], ["もやし", 0.5, "袋"], ["醤油", 1.5, "大さじ"],
      ["オイスターソース", 1, "大さじ"], ["酒", 1, "大さじ"], ["しょうが", 1, "かけ"], ["片栗粉", null, "適量"],
      ["サラダ油", 1.5, "大さじ"],
    ],
  },
  {
    id: "shiitake-nikuzume", name: "しいたけの肉詰め（中華だれ）", genre: "chuka",
    seasons: ["autumn"], cost: 220, time: 25, emoji: "🍄",
    ingredients: [
      ["しいたけ", 8, "枚"], ["豚ひき肉", 150, "g"], ["長ねぎ", 0.25, "本"], ["片栗粉", 1, "大さじ"],
      ["オイスターソース", 1, "大さじ"], ["醤油", 1, "小さじ"], ["酒", 1, "大さじ"], ["水", 3, "大さじ"],
      ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "yasai-tappuri-tanmen", name: "タンメン", genre: "chuka",
    seasons: ["all"], cost: 250, time: 20, emoji: "🍜",
    ingredients: [
      ["中華麺", 2, "玉"], ["豚こま切れ肉", 80, "g"], ["キャベツ", 2, "枚"], ["もやし", 0.5, "袋"],
      ["にんじん", 0.25, "本"], ["きくらげ（乾燥）", 3, "g"], ["水", 800, "ml"], ["鶏がらスープの素", 1.5, "大さじ"],
      ["塩", 0.5, "小さじ"], ["こしょう", null, "少々"], ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "tori-mune-chili", name: "鶏むね肉のチリソース", genre: "chuka",
    seasons: ["all"], cost: 200, time: 20, emoji: "🌶️",
    ingredients: [
      ["鶏むね肉", 1, "枚"], ["長ねぎ", 0.25, "本"], ["にんにく", 1, "かけ"], ["豆板醤", 1, "小さじ"],
      ["ケチャップ", 3, "大さじ"], ["砂糖", 1, "小さじ"], ["鶏がらスープ", 100, "ml"], ["片栗粉", null, "適量"],
      ["サラダ油", 2, "大さじ"],
    ],
  },
  {
    id: "kikurage-tamago", name: "きくらげと卵の炒め物", genre: "chuka",
    seasons: ["all"], cost: 130, time: 15, emoji: "🍳",
    ingredients: [
      ["きくらげ（乾燥）", 5, "g"], ["卵", 3, "個"], ["豚こま切れ肉", 80, "g"], ["長ねぎ", 0.25, "本"],
      ["鶏がらスープの素", 0.5, "小さじ"], ["醤油", 1, "小さじ"], ["ごま油", 1.5, "大さじ"],
    ],
  },
  {
    id: "shio-hoikoro", name: "塩回鍋肉", genre: "chuka",
    seasons: ["spring"], cost: 250, time: 15, emoji: "🥬",
    ingredients: [
      ["春キャベツ", 0.25, "個"], ["豚バラ薄切り肉", 150, "g"], ["ピーマン", 1, "個"], ["にんにく", 1, "かけ"],
      ["鶏がらスープの素", 1, "小さじ"], ["酒", 1, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
      ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "kabocha-chuka-amani", name: "かぼちゃの中華風甘煮", genre: "chuka",
    seasons: ["autumn"], cost: 120, time: 20, emoji: "🎃",
    ingredients: [
      ["かぼちゃ", 0.25, "個"], ["鶏がらスープ", 200, "ml"], ["オイスターソース", 1, "小さじ"], ["砂糖", 1, "大さじ"],
      ["醤油", 1, "小さじ"], ["ごま油", 1, "小さじ"],
    ],
  },
  {
    id: "banban-nasu", name: "棒々なす", genre: "chuka",
    seasons: ["summer"], cost: 130, time: 15, emoji: "🍆",
    ingredients: [
      ["なす", 3, "本"], ["きゅうり", 0.5, "本"], ["練りごま", 2, "大さじ"], ["醤油", 1, "大さじ"],
      ["酢", 1, "大さじ"], ["砂糖", 1, "大さじ"], ["ラー油", null, "少々"],
    ],
  },
  {
    id: "ebi-chahan", name: "えびチャーハン", genre: "chuka",
    seasons: ["all"], cost: 300, time: 15, emoji: "🍚",
    ingredients: [
      ["ご飯", 2, "膳"], ["むきえび", 100, "g"], ["卵", 2, "個"], ["長ねぎ", 0.5, "本"],
      ["グリーンピース", 20, "g"], ["鶏がらスープの素", 1, "小さじ"], ["醤油", 1, "小さじ"], ["サラダ油", 1.5, "大さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "buta-moyashi-ninniku", name: "豚肉ともやしのにんにく醤油炒め", genre: "chuka",
    seasons: ["all"], cost: 180, time: 10, emoji: "🥢",
    ingredients: [
      ["豚こま切れ肉", 150, "g"], ["もやし", 1, "袋"], ["ニラ", 0.5, "束"], ["にんにく", 1, "かけ"],
      ["醤油", 1.5, "大さじ"], ["酒", 1, "大さじ"], ["ごま油", 1, "大さじ"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "shiro-mabo-tofu", name: "白麻婆豆腐", genre: "chuka",
    seasons: ["all"], cost: 200, time: 20, emoji: "🧈",
    ingredients: [
      ["絹ごし豆腐", 1, "丁"], ["豚ひき肉", 100, "g"], ["長ねぎ", 0.5, "本"], ["にんにく", 1, "かけ"],
      ["しょうが", 1, "かけ"], ["鶏がらスープ", 200, "ml"], ["塩", 0.5, "小さじ"], ["片栗粉", 1, "大さじ"],
      ["ごま油", 1, "大さじ"], ["粉山椒", null, "少々"],
    ],
  },
  {
    id: "sake-negishio-yaki", name: "鮭のねぎ塩焼き", genre: "chuka",
    seasons: ["autumn"], cost: 300, time: 15, emoji: "🐟",
    ingredients: [
      ["生鮭", 2, "切れ"], ["長ねぎ", 0.5, "本"], ["鶏がらスープの素", 0.5, "小さじ"], ["レモン汁", 1, "大さじ"],
      ["ごま油", 1.5, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["小麦粉", null, "適量"],
    ],
  },
  {
    id: "konnyaku-pirikara", name: "こんにゃくのピリ辛炒め", genre: "chuka",
    seasons: ["all"], cost: 80, time: 15, emoji: "🌶️",
    ingredients: [
      ["こんにゃく", 1, "枚"], ["醤油", 1.5, "大さじ"], ["砂糖", 1, "小さじ"], ["みりん", 1, "大さじ"],
      ["赤唐辛子", 0.5, "本"], ["ごま油", 1, "大さじ"], ["白いりごま", null, "少々"],
    ],
  },
  {
    id: "tebamoto-oyster-ni", name: "手羽元のオイスター煮", genre: "chuka",
    seasons: ["all"], cost: 250, time: 35, emoji: "🍗",
    ingredients: [
      ["鶏手羽元", 8, "本"], ["ゆで卵", 2, "個"], ["しょうが", 1, "かけ"], ["オイスターソース", 2, "大さじ"],
      ["醤油", 2, "大さじ"], ["砂糖", 1, "大さじ"], ["酒", 2, "大さじ"], ["水", 200, "ml"],
      ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "kaiso-tofu-salad", name: "海藻と豆腐の中華サラダ", genre: "chuka",
    seasons: ["summer"], cost: 120, time: 10, emoji: "🥗",
    ingredients: [
      ["海藻ミックス（乾燥）", 5, "g"], ["絹ごし豆腐", 0.5, "丁"], ["レタス", 2, "枚"], ["きゅうり", 0.5, "本"],
      ["醤油", 1.5, "大さじ"], ["酢", 1, "大さじ"], ["ごま油", 1, "大さじ"], ["砂糖", 1, "小さじ"],
    ],
  },
  {
    id: "hakusai-ringo-salad", name: "白菜とりんごの中華サラダ", genre: "chuka",
    seasons: ["winter"], cost: 120, time: 10, emoji: "🥗",
    ingredients: [
      ["白菜", 2, "枚"], ["りんご", 0.25, "個"], ["ハム", 2, "枚"], ["酢", 1, "大さじ"],
      ["醤油", 1, "大さじ"], ["ごま油", 1, "大さじ"], ["砂糖", 1, "小さじ"],
    ],
  },
  {
    id: "kanitama-don", name: "かに玉丼", genre: "chuka",
    seasons: ["all"], cost: 200, time: 15, emoji: "🍳",
    ingredients: [
      ["卵", 4, "個"], ["かに風味かまぼこ", 6, "本"], ["長ねぎ", 0.25, "本"], ["ご飯", 2, "膳"],
      ["鶏がらスープ", 150, "ml"], ["醤油", 1, "大さじ"], ["砂糖", 1, "大さじ"], ["酢", 1, "大さじ"],
      ["片栗粉", 1, "小さじ"], ["サラダ油", 1.5, "大さじ"],
    ],
  },
  {
    id: "harusame-soup", name: "春雨スープ", genre: "chuka",
    seasons: ["all"], cost: 80, time: 10, emoji: "🥣",
    ingredients: [
      ["春雨", 20, "g"], ["にんじん", 0.25, "本"], ["しいたけ", 2, "枚"], ["小ねぎ", 1, "本"],
      ["水", 400, "ml"], ["鶏がらスープの素", 2, "小さじ"], ["醤油", 1, "小さじ"], ["ごま油", null, "少々"],
    ],
  },
  {
    id: "ebi-tamago-itame", name: "えびと卵の塩炒め", genre: "chuka",
    seasons: ["all"], cost: 300, time: 10, emoji: "🍤",
    ingredients: [
      ["むきえび", 120, "g"], ["卵", 3, "個"], ["小ねぎ", 3, "本"], ["鶏がらスープの素", 0.5, "小さじ"],
      ["酒", 1, "大さじ"], ["塩", null, "少々"], ["片栗粉", 1, "小さじ"], ["サラダ油", 1.5, "大さじ"],
    ],
  },
  {
    id: "atsuage-mabo", name: "厚揚げの麻婆風", genre: "chuka",
    seasons: ["all"], cost: 180, time: 15, emoji: "🌶️",
    ingredients: [
      ["厚揚げ", 2, "枚"], ["豚ひき肉", 80, "g"], ["長ねぎ", 0.25, "本"], ["豆板醤", 1, "小さじ"],
      ["甜麺醤", 1, "大さじ"], ["鶏がらスープ", 150, "ml"], ["醤油", 1, "小さじ"], ["片栗粉", 1, "小さじ"],
      ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "chingensai-ninniku", name: "チンゲン菜のにんにく炒め", genre: "chuka",
    seasons: ["all"], cost: 100, time: 10, emoji: "🥬",
    ingredients: [
      ["チンゲン菜", 2, "株"], ["にんにく", 1, "かけ"], ["鶏がらスープの素", 0.5, "小さじ"], ["塩", null, "少々"],
      ["ごま油", 1, "大さじ"],
    ],
  },
  {
    id: "shiso-gyoza", name: "しそ入り焼き餃子", genre: "chuka",
    seasons: ["summer"], cost: 220, time: 40, emoji: "🥟",
    ingredients: [
      ["豚ひき肉", 150, "g"], ["キャベツ", 2, "枚"], ["大葉", 10, "枚"], ["にんにく", 1, "かけ"],
      ["餃子の皮", 20, "枚"], ["醤油", 1, "小さじ"], ["ごま油", 1, "大さじ"], ["水", 80, "ml"],
    ],
  },
  {
    id: "gomoku-yakisoba", name: "五目焼きそば（醤油味）", genre: "chuka",
    seasons: ["all"], cost: 280, time: 20, emoji: "🍝",
    ingredients: [
      ["焼きそば用中華麺", 2, "玉"], ["豚こま切れ肉", 100, "g"], ["むきえび", 60, "g"], ["キャベツ", 2, "枚"],
      ["にんじん", 0.25, "本"], ["もやし", 0.5, "袋"], ["オイスターソース", 1.5, "大さじ"], ["醤油", 1, "大さじ"],
      ["ごま油", 1.5, "大さじ"],
    ],
  },
  {
    id: "tonyu-tantan-soup", name: "豆乳担々スープ", genre: "chuka",
    seasons: ["winter"], cost: 200, time: 15, emoji: "🥣",
    ingredients: [
      ["豚ひき肉", 80, "g"], ["チンゲン菜", 1, "株"], ["無調整豆乳", 300, "ml"], ["水", 200, "ml"],
      ["鶏がらスープの素", 2, "小さじ"], ["味噌", 1, "大さじ"], ["白すりごま", 2, "大さじ"], ["豆板醤", 0.5, "小さじ"],
      ["ごま油", 1, "小さじ"],
    ],
  },
  // ------------------------------ 洋食 ------------------------------
  {
    id: "hamburg", name: "ハンバーグ", genre: "yoshoku",
    seasons: ["all"], cost: 350, time: 40, emoji: "🍔",
    ingredients: [
      ["合いびき肉", 250, "g"], ["玉ねぎ", 0.5, "個"], ["パン粉", 4, "大さじ"],
      ["牛乳", 2, "大さじ"], ["卵", 1, "個"], ["塩こしょう", null, "少々"],
      ["サラダ油", 1, "小さじ"], ["ケチャップ", 2, "大さじ"], ["ウスターソース", 2, "大さじ"],
    ],
  },
  {
    id: "curry", name: "カレーライス", genre: "yoshoku",
    seasons: ["all"], cost: 250, time: 45, emoji: "🍛",
    ingredients: [
      ["豚こま切れ肉", 200, "g"], ["じゃがいも", 1, "個"], ["にんじん", 0.5, "本"],
      ["玉ねぎ", 1, "個"], ["カレールウ", 2, "皿分"], ["水", 400, "ml"],
      ["サラダ油", 0.5, "大さじ"], ["ご飯", 2, "杯分"],
    ],
  },
  {
    id: "cream-stew", name: "クリームシチュー", genre: "yoshoku",
    seasons: ["autumn", "winter"], cost: 300, time: 40, emoji: "🥛",
    ingredients: [
      ["鶏もも肉", 200, "g"], ["じゃがいも", 1, "個"], ["にんじん", 0.5, "本"],
      ["玉ねぎ", 1, "個"], ["ブロッコリー", 0.25, "株"], ["バター", 20, "g"],
      ["小麦粉", 2, "大さじ"], ["水", 200, "ml"], ["コンソメ（顆粒）", 2, "小さじ"],
      ["牛乳", 300, "ml"], ["塩こしょう", null, "少々"],
    ],
  },
  {
    id: "omurice", name: "オムライス", genre: "yoshoku",
    seasons: ["all"], cost: 250, time: 25, emoji: "🍳",
    ingredients: [
      ["ご飯", 300, "g"], ["鶏もも肉", 100, "g"], ["玉ねぎ", 0.25, "個"],
      ["ケチャップ", 4, "大さじ"], ["卵", 4, "個"], ["牛乳", 2, "大さじ"],
      ["バター", 20, "g"], ["サラダ油", 1, "小さじ"], ["塩こしょう", null, "少々"],
    ],
  },
  {
    id: "napolitan", name: "ナポリタン", genre: "yoshoku",
    seasons: ["all"], cost: 200, time: 20, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 200, "g"], ["ウインナー", 4, "本"], ["玉ねぎ", 0.5, "個"],
      ["ピーマン", 2, "個"], ["ケチャップ", 5, "大さじ"], ["バター", 10, "g"],
      ["サラダ油", 0.5, "大さじ"], ["塩（ゆで用）", null, "適量"], ["粉チーズ", null, "適量"],
    ],
  },
  {
    id: "meuniere", name: "鮭のムニエル", genre: "yoshoku",
    seasons: ["autumn"], cost: 300, time: 20, emoji: "🐟",
    ingredients: [
      ["生鮭", 2, "切れ"], ["塩こしょう", null, "少々"], ["小麦粉", 1, "大さじ"],
      ["バター", 15, "g"], ["サラダ油", 1, "小さじ"], ["レモン（くし切り）", 2, "切れ"],
    ],
  },
  {
    id: "gratin", name: "マカロニグラタン", genre: "yoshoku",
    seasons: ["winter"], cost: 300, time: 40, emoji: "🧀",
    ingredients: [
      ["マカロニ", 80, "g"], ["鶏もも肉", 150, "g"], ["玉ねぎ", 0.5, "個"],
      ["しめじ", 0.5, "パック"], ["バター", 30, "g"], ["小麦粉", 3, "大さじ"],
      ["牛乳", 400, "ml"], ["コンソメ（顆粒）", 1, "小さじ"], ["塩こしょう", null, "少々"],
      ["ピザ用チーズ", 50, "g"], ["パン粉", null, "適量"],
    ],
  },
  {
    id: "tomato-ni", name: "鶏肉のトマト煮", genre: "yoshoku",
    seasons: ["summer", "autumn"], cost: 350, time: 35, emoji: "🍅",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["玉ねぎ", 0.5, "個"], ["なす", 1, "本"],
      ["にんにく", 1, "かけ"], ["カットトマト缶", 1, "缶"], ["コンソメ（顆粒）", 1, "小さじ"],
      ["砂糖", 1, "小さじ"], ["オリーブオイル", 1, "大さじ"], ["塩こしょう", null, "少々"],
    ],
  },
  {
    id: "pot-au-feu", name: "ポトフ", genre: "yoshoku",
    seasons: ["winter"], cost: 300, time: 45, emoji: "🍲",
    ingredients: [
      ["ウインナー", 6, "本"], ["じゃがいも", 2, "個"], ["にんじん", 1, "本"],
      ["玉ねぎ", 1, "個"], ["キャベツ", 0.25, "個"], ["水", 600, "ml"],
      ["コンソメ（顆粒）", 2, "小さじ"], ["塩こしょう", null, "少々"], ["粒マスタード", null, "適量"],
    ],
  },
  {
    id: "cold-tomato-pasta", name: "冷製トマトパスタ", genre: "yoshoku",
    seasons: ["summer"], cost: 250, time: 20, emoji: "🍅",
    ingredients: [
      ["カッペリーニ（細いパスタ）", 160, "g"], ["トマト", 2, "個"], ["にんにく（すりおろし）", null, "少々"],
      ["オリーブオイル", 3, "大さじ"], ["レモン汁", 1, "小さじ"], ["塩", 0.5, "小さじ"],
      ["バジル（または大葉）", null, "適量"],
    ],
  },
  {
    id: "roll-cabbage", name: "ロールキャベツ", genre: "yoshoku",
    seasons: ["spring", "winter"], cost: 300, time: 50, emoji: "🥬",
    ingredients: [
      ["キャベツ", 4, "枚"], ["合いびき肉", 200, "g"], ["玉ねぎ", 0.25, "個"],
      ["パン粉", 3, "大さじ"], ["卵", 1, "個"], ["塩こしょう", null, "少々"],
      ["水", 400, "ml"], ["コンソメ（顆粒）", 2, "小さじ"],
    ],
  },
  {
    id: "kinoko-cream-pasta", name: "きのこのクリームパスタ", genre: "yoshoku",
    seasons: ["autumn"], cost: 300, time: 20, emoji: "🍄",
    ingredients: [
      ["スパゲッティ", 200, "g"], ["しめじ", 1, "パック"], ["エリンギ", 1, "本"],
      ["ベーコン", 60, "g"], ["にんにく", 1, "かけ"], ["バター", 10, "g"],
      ["生クリーム（または牛乳）", 200, "ml"], ["コンソメ（顆粒）", 0.5, "小さじ"],
      ["粉チーズ", 2, "大さじ"], ["塩こしょう", null, "少々"],
    ],
  },
  {
    id: "nanohana-peperoncino", name: "菜の花とベーコンのペペロンチーノ", genre: "yoshoku",
    seasons: ["spring"], cost: 250, time: 15, emoji: "🌼",
    ingredients: [
      ["スパゲッティ", 200, "g"], ["菜の花", 0.5, "束"], ["ベーコン", 60, "g"],
      ["にんにく", 2, "かけ"], ["赤唐辛子", 1, "本"], ["オリーブオイル", 3, "大さじ"],
      ["塩", null, "適量"],
    ],
  },
  {
    id: "beef-stew", name: "ビーフシチュー", genre: "yoshoku",
    seasons: ["winter"], cost: 500, time: 90, emoji: "🍷",
    ingredients: [
      ["牛肉（シチュー用）", 250, "g"], ["塩こしょう", null, "少々"], ["玉ねぎ", 1, "個"],
      ["にんじん", 0.5, "本"], ["じゃがいも", 1, "個"], ["サラダ油", 0.5, "大さじ"],
      ["水", 400, "ml"], ["赤ワイン（なくてもよい）", 50, "ml"], ["ビーフシチューのルウ", 2, "皿分"],
    ],
  },
  {
    id: "pork-saute", name: "ポークソテー", genre: "yoshoku",
    seasons: ["all"], cost: 350, time: 20, emoji: "🐖",
    ingredients: [
      ["豚ロース厚切り肉", 2, "枚"], ["塩こしょう", null, "少々"], ["小麦粉", 2, "小さじ"],
      ["サラダ油", 1, "小さじ"], ["玉ねぎ（すりおろし）", 0.25, "個"], ["醤油", 1.5, "大さじ"],
      ["みりん", 1, "大さじ"], ["はちみつ", 1, "小さじ"], ["バター", 10, "g"], ["キャベツ（千切り）", 2, "枚"],
    ],
  },
  {
    id: "minestrone", name: "ミネストローネ", genre: "yoshoku",
    seasons: ["summer"], cost: 250, time: 30, emoji: "🍅",
    ingredients: [
      ["ベーコン", 40, "g"], ["玉ねぎ", 0.5, "個"], ["にんじん", 40, "g"],
      ["じゃがいも", 1, "個"], ["キャベツ", 2, "枚"], ["にんにく", 1, "かけ"],
      ["カットトマト缶", 0.5, "缶"], ["水", 300, "ml"], ["コンソメ（顆粒）", 2, "小さじ"],
      ["オリーブオイル", 1, "大さじ"], ["塩こしょう", null, "少々"], ["粉チーズ", null, "適量"],
    ],
  },
  {
    id: "chicken-doria", name: "チキンドリア", genre: "yoshoku",
    seasons: ["winter"], cost: 300, time: 35, emoji: "🧀",
    ingredients: [
      ["ご飯", 300, "g"], ["鶏もも肉", 150, "g"], ["玉ねぎ", 0.5, "個"],
      ["しめじ", 0.5, "パック"], ["バター", 20, "g"], ["ケチャップ", 2, "大さじ"],
      ["小麦粉", 2, "大さじ"], ["牛乳", 300, "ml"], ["コンソメ（顆粒）", 1, "小さじ"],
      ["塩こしょう", null, "少々"], ["ピザ用チーズ", 50, "g"],
    ],
  },
  {
    id: "hayashi-rice", name: "ハヤシライス", genre: "yoshoku",
    seasons: ["all"], cost: 300, time: 30, emoji: "🍛",
    ingredients: [
      ["牛こま切れ肉", 200, "g"], ["玉ねぎ", 1, "個"], ["しめじ", 0.5, "パック"],
      ["サラダ油", 0.5, "大さじ"], ["水", 350, "ml"], ["ハヤシライスのルウ", 2, "皿分"],
      ["ご飯", 2, "杯分"],
    ],
  },
  {
    id: "meat-sauce", name: "ミートソーススパゲッティ", genre: "yoshoku",
    seasons: ["all"], cost: 300, time: 30, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 200, "g"], ["合いびき肉", 150, "g"], ["玉ねぎ", 0.5, "個"],
      ["にんじん", 40, "g"], ["にんにく", 1, "かけ"], ["カットトマト缶", 1, "缶"],
      ["ケチャップ", 2, "大さじ"], ["ウスターソース", 1, "大さじ"], ["コンソメ（顆粒）", 1, "小さじ"],
      ["砂糖", 1, "小さじ"], ["オリーブオイル", 1, "大さじ"], ["塩こしょう", null, "少々"],
      ["粉チーズ", null, "適量"],
    ],
  },
  {
    id: "ratatouille", name: "ラタトゥイユ", genre: "yoshoku",
    seasons: ["summer"], cost: 300, time: 30, emoji: "🍆",
    ingredients: [
      ["なす", 2, "本"], ["ズッキーニ", 1, "本"], ["ピーマン", 2, "個"],
      ["玉ねぎ", 0.5, "個"], ["トマト", 2, "個"], ["ベーコン", 40, "g"],
      ["にんにく", 1, "かけ"], ["オリーブオイル", 2, "大さじ"], ["コンソメ（顆粒）", 1, "小さじ"],
      ["塩こしょう", null, "少々"],
    ],
  },
  {
    id: "salmon-cream", name: "鮭のクリーム煮", genre: "yoshoku",
    seasons: ["autumn", "winter"], cost: 350, time: 25, emoji: "🐟",
    ingredients: [
      ["生鮭", 2, "切れ"], ["塩こしょう", null, "少々"], ["小麦粉", 1, "大さじ"],
      ["玉ねぎ", 0.5, "個"], ["しめじ", 0.5, "パック"], ["ブロッコリー", 0.25, "株"],
      ["バター", 15, "g"], ["牛乳", 200, "ml"], ["コンソメ（顆粒）", 1, "小さじ"],
    ],
  },
  {
    id: "cabbage-soup-pasta", name: "春キャベツとベーコンのスープパスタ", genre: "yoshoku",
    seasons: ["spring"], cost: 250, time: 20, emoji: "🥬",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["キャベツ", 200, "g"], ["ベーコン", 60, "g"],
      ["にんにく", 1, "かけ"], ["オリーブオイル", 1, "大さじ"], ["水", 600, "ml"],
      ["コンソメ（顆粒）", 2, "小さじ"], ["塩こしょう", null, "少々"], ["粉チーズ", null, "適量"],
    ],
  },
  {
    id: "croquette", name: "コロッケ", genre: "yoshoku",
    seasons: ["autumn"], cost: 150, time: 50, emoji: "🥔",
    ingredients: [
      ["じゃがいも", 3, "個"], ["合いびき肉", 100, "g"], ["玉ねぎ", 0.5, "個"],
      ["サラダ油", 1, "小さじ"], ["塩こしょう", null, "少々"], ["小麦粉", 3, "大さじ"],
      ["卵", 1, "個"], ["パン粉", null, "適量"], ["揚げ油", null, "適量"],
      ["キャベツ（千切り）", 2, "枚"], ["中濃ソース", null, "適量"],
    ],
  },
  {
    id: "harukyabetsu-anchovy-pasta", name: "春キャベツとアンチョビのパスタ", genre: "yoshoku",
    seasons: ["spring"], cost: 250, time: 20, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["春キャベツ", 0.25, "個"], ["アンチョビ", 4, "枚"], ["にんにく", 1, "かけ"],
      ["赤唐辛子", 1, "本"], ["オリーブ油", 2, "大さじ"], ["塩", null, "適量"],
    ],
  },
  {
    id: "aspara-bacon-saute", name: "アスパラとベーコンのソテー", genre: "yoshoku",
    seasons: ["spring"], cost: 200, time: 10, emoji: "🥓",
    ingredients: [
      ["グリーンアスパラ", 6, "本"], ["ベーコン", 2, "枚"], ["バター", 10, "g"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "shinjaga-rosemary", name: "新じゃがのローストポテト", genre: "yoshoku",
    seasons: ["spring"], cost: 120, time: 30, emoji: "🥔",
    ingredients: [
      ["新じゃがいも（小）", 10, "個"], ["にんにく", 2, "かけ"], ["オリーブ油", 2, "大さじ"], ["塩", 0.5, "小さじ"],
      ["乾燥ローズマリー", null, "少々"],
    ],
  },
  {
    id: "shintamanegi-steak", name: "新玉ねぎのステーキ", genre: "yoshoku",
    seasons: ["spring"], cost: 100, time: 20, emoji: "🧅",
    ingredients: [
      ["新玉ねぎ", 2, "個"], ["バター", 10, "g"], ["醤油", 1, "大さじ"], ["オリーブ油", 1, "大さじ"],
      ["こしょう", null, "少々"], ["パセリ", null, "少々"],
    ],
  },
  {
    id: "spring-quiche", name: "ほうれん草とベーコンのキッシュ風", genre: "yoshoku",
    seasons: ["spring"], cost: 250, time: 35, emoji: "🥧",
    ingredients: [
      ["卵", 3, "個"], ["牛乳", 100, "ml"], ["ほうれん草", 0.5, "束"], ["ベーコン", 2, "枚"],
      ["ピザ用チーズ", 40, "g"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["バター", 5, "g"],
    ],
  },
  {
    id: "nanohana-shirasu-pasta", name: "菜の花としらすのパスタ", genre: "yoshoku",
    seasons: ["spring"], cost: 300, time: 20, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["菜の花", 0.5, "束"], ["しらす", 40, "g"], ["にんにく", 1, "かけ"],
      ["赤唐辛子", 1, "本"], ["オリーブ油", 2, "大さじ"], ["醤油", 1, "小さじ"], ["塩", null, "適量"],
    ],
  },
  {
    id: "greenpeas-risotto", name: "グリーンピースのリゾット", genre: "yoshoku",
    seasons: ["spring"], cost: 200, time: 30, emoji: "🫛",
    ingredients: [
      ["米", 1, "合"], ["グリーンピース", 80, "g"], ["玉ねぎ", 0.25, "個"], ["コンソメ顆粒", 2, "小さじ"],
      ["湯", 600, "ml"], ["粉チーズ", 2, "大さじ"], ["バター", 10, "g"], ["オリーブ油", 1, "大さじ"],
      ["塩", null, "少々"],
    ],
  },
  {
    id: "chicken-herb-saute", name: "鶏もも肉のハーブソテー", genre: "yoshoku",
    seasons: ["spring"], cost: 250, time: 20, emoji: "🍗",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["ドライハーブミックス", 1, "小さじ"],
      ["にんにく", 1, "かけ"], ["オリーブ油", 1, "大さじ"], ["ミニトマト", 6, "個"], ["グリーンアスパラ", 4, "本"],
    ],
  },
  {
    id: "spring-cabbage-coleslaw", name: "コールスローサラダ", genre: "yoshoku",
    seasons: ["spring"], cost: 100, time: 15, emoji: "🥗",
    ingredients: [
      ["春キャベツ", 0.25, "個"], ["にんじん", 0.25, "本"], ["コーン缶", 40, "g"], ["マヨネーズ", 2, "大さじ"],
      ["酢", 1, "小さじ"], ["砂糖", 1, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "salmon-asparagus-cream", name: "鮭とアスパラのクリームパスタ", genre: "yoshoku",
    seasons: ["spring"], cost: 350, time: 20, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["生鮭", 1, "切れ"], ["グリーンアスパラ", 4, "本"], ["玉ねぎ", 0.25, "個"],
      ["牛乳", 200, "ml"], ["生クリーム", 50, "ml"], ["粉チーズ", 2, "大さじ"], ["バター", 10, "g"],
      ["塩", null, "適量"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "shinjaga-potage", name: "新じゃがのポタージュ", genre: "yoshoku",
    seasons: ["spring"], cost: 150, time: 30, emoji: "🥣",
    ingredients: [
      ["新じゃがいも", 2, "個"], ["玉ねぎ", 0.5, "個"], ["バター", 10, "g"], ["水", 200, "ml"],
      ["コンソメ顆粒", 1, "小さじ"], ["牛乳", 200, "ml"], ["塩", null, "少々"],
    ],
  },
  {
    id: "egg-benedict-toast", name: "エッグベネディクト風トースト", genre: "yoshoku",
    seasons: ["spring"], cost: 200, time: 15, emoji: "🍳",
    ingredients: [
      ["イングリッシュマフィン", 2, "個"], ["卵", 2, "個"], ["ハム", 2, "枚"], ["マヨネーズ", 2, "大さじ"],
      ["レモン汁", 1, "小さじ"], ["酢", 1, "大さじ"], ["ほうれん草", 0.25, "束"], ["バター", 5, "g"],
    ],
  },
  {
    id: "takenoko-gratin", name: "たけのこと鶏肉のグラタン", genre: "yoshoku",
    seasons: ["spring"], cost: 300, time: 35, emoji: "🧀",
    ingredients: [
      ["ゆでたけのこ", 100, "g"], ["鶏もも肉", 150, "g"], ["玉ねぎ", 0.5, "個"], ["バター", 20, "g"],
      ["小麦粉", 2, "大さじ"], ["牛乳", 300, "ml"], ["ピザ用チーズ", 50, "g"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "spring-consomme-soup", name: "春野菜のコンソメスープ", genre: "yoshoku",
    seasons: ["spring"], cost: 150, time: 20, emoji: "🥣",
    ingredients: [
      ["春キャベツ", 2, "枚"], ["新玉ねぎ", 0.5, "個"], ["にんじん", 0.25, "本"], ["ウインナー", 3, "本"],
      ["水", 500, "ml"], ["コンソメ顆粒", 2, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "strawberry-salad", name: "いちごとモッツァレラのサラダ", genre: "yoshoku",
    seasons: ["spring"], cost: 350, time: 10, emoji: "🍓",
    ingredients: [
      ["いちご", 8, "個"], ["モッツァレラチーズ", 1, "個"], ["ベビーリーフ", 1, "袋"], ["オリーブ油", 1, "大さじ"],
      ["バルサミコ酢（または酢）", 1, "大さじ"], ["はちみつ", 1, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "pork-shintamanegi-saute", name: "豚肉と新玉ねぎのバター醤油炒め", genre: "yoshoku",
    seasons: ["spring"], cost: 250, time: 15, emoji: "🧈",
    ingredients: [
      ["豚こま切れ肉", 200, "g"], ["新玉ねぎ", 1, "個"], ["バター", 10, "g"], ["醤油", 1.5, "大さじ"],
      ["みりん", 1, "大さじ"], ["にんにく", 1, "かけ"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "clam-chowder", name: "クラムチャウダー", genre: "yoshoku",
    seasons: ["spring", "winter"], cost: 300, time: 30, emoji: "🥣",
    ingredients: [
      ["あさり（砂抜き済み）", 200, "g"], ["じゃがいも", 1, "個"], ["玉ねぎ", 0.5, "個"], ["にんじん", 0.25, "本"],
      ["ベーコン", 2, "枚"], ["バター", 15, "g"], ["小麦粉", 1.5, "大さじ"], ["牛乳", 300, "ml"],
      ["白ワイン（または酒）", 50, "ml"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "egg-salad-sandwich", name: "たまごサンド", genre: "yoshoku",
    seasons: ["spring"], cost: 120, time: 20, emoji: "🥪",
    ingredients: [
      ["食パン（サンドイッチ用）", 4, "枚"], ["卵", 3, "個"], ["マヨネーズ", 3, "大さじ"], ["塩", null, "少々"],
      ["こしょう", null, "少々"], ["バター", 10, "g"],
    ],
  },
  {
    id: "snap-bacon-peperoncino", name: "スナップえんどうとベーコンのペペロンチーノ", genre: "yoshoku",
    seasons: ["spring"], cost: 250, time: 20, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["スナップえんどう", 10, "本"], ["ベーコン", 2, "枚"], ["にんにく", 1, "かけ"],
      ["赤唐辛子", 1, "本"], ["オリーブ油", 2, "大さじ"], ["塩", null, "適量"],
    ],
  },
  {
    id: "salmon-carpaccio", name: "サーモンのカルパッチョ", genre: "yoshoku",
    seasons: ["spring"], cost: 400, time: 10, emoji: "🐟",
    ingredients: [
      ["サーモン（刺身用）", 150, "g"], ["新玉ねぎ", 0.25, "個"], ["ベビーリーフ", 0.5, "袋"], ["オリーブ油", 1.5, "大さじ"],
      ["レモン汁", 1, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "tori-tsukune-hamburg", name: "鶏ひき肉のつくねハンバーグ（照り焼き）", genre: "yoshoku",
    seasons: ["all"], cost: 200, time: 25, emoji: "🍔",
    ingredients: [
      ["鶏ひき肉", 250, "g"], ["玉ねぎ", 0.25, "個"], ["パン粉", 3, "大さじ"], ["卵", 1, "個"],
      ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"], ["砂糖", 1, "小さじ"], ["サラダ油", 1, "小さじ"],
      ["レタス", 2, "枚"],
    ],
  },
  {
    id: "broccoli-egg-salad", name: "ブロッコリーと卵のサラダ", genre: "yoshoku",
    seasons: ["spring", "winter"], cost: 120, time: 15, emoji: "🥦",
    ingredients: [
      ["ブロッコリー", 0.5, "株"], ["卵", 2, "個"], ["マヨネーズ", 2, "大さじ"], ["粒マスタード", 1, "小さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "spring-potato-salad", name: "ポテトサラダ", genre: "yoshoku",
    seasons: ["spring"], cost: 120, time: 25, emoji: "🥔",
    ingredients: [
      ["じゃがいも", 2, "個"], ["きゅうり", 0.5, "本"], ["にんじん", 0.25, "本"], ["ハム", 2, "枚"],
      ["マヨネーズ", 3, "大さじ"], ["酢", 1, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "harukyabetsu-cream-ni", name: "春キャベツのクリーム煮", genre: "yoshoku",
    seasons: ["spring"], cost: 200, time: 20, emoji: "🥬",
    ingredients: [
      ["春キャベツ", 0.25, "個"], ["ウインナー", 4, "本"], ["玉ねぎ", 0.25, "個"], ["バター", 10, "g"],
      ["小麦粉", 1, "大さじ"], ["牛乳", 250, "ml"], ["コンソメ顆粒", 1, "小さじ"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "summer-curry", name: "夏野菜カレー", genre: "yoshoku",
    seasons: ["summer"], cost: 300, time: 30, emoji: "🍛",
    ingredients: [
      ["合いびき肉", 150, "g"], ["なす", 1, "本"], ["ズッキーニ", 0.5, "本"], ["パプリカ", 0.5, "個"],
      ["トマト", 1, "個"], ["玉ねぎ", 0.5, "個"], ["カレールー", 2, "皿分"], ["水", 300, "ml"],
      ["ご飯", 2, "膳"], ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "keema-curry", name: "キーマカレー", genre: "yoshoku",
    seasons: ["all"], cost: 250, time: 25, emoji: "🍛",
    ingredients: [
      ["合いびき肉", 200, "g"], ["玉ねぎ", 1, "個"], ["にんじん", 0.5, "本"], ["ピーマン", 1, "個"],
      ["カレールー", 2, "皿分"], ["ケチャップ", 1, "大さじ"], ["水", 150, "ml"], ["ご飯", 2, "膳"],
      ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "caprese", name: "カプレーゼ", genre: "yoshoku",
    seasons: ["summer"], cost: 300, time: 5, emoji: "🍅",
    ingredients: [
      ["トマト", 2, "個"], ["モッツァレラチーズ", 1, "個"], ["バジルの葉", 6, "枚"], ["オリーブ油", 1, "大さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "gazpacho", name: "ガスパチョ（冷たいトマトスープ）", genre: "yoshoku",
    seasons: ["summer"], cost: 200, time: 10, emoji: "🥣",
    ingredients: [
      ["トマト", 3, "個"], ["きゅうり", 0.5, "本"], ["玉ねぎ", 0.125, "個"], ["パプリカ", 0.25, "個"],
      ["にんにく", 0.5, "かけ"], ["オリーブ油", 2, "大さじ"], ["酢", 1, "大さじ"], ["塩", 0.5, "小さじ"],
    ],
  },
  {
    id: "eggplant-meat-gratin", name: "なすとミートソースのグラタン", genre: "yoshoku",
    seasons: ["summer"], cost: 300, time: 30, emoji: "🍆",
    ingredients: [
      ["なす", 2, "本"], ["合いびき肉", 150, "g"], ["玉ねぎ", 0.5, "個"], ["トマト缶（カット）", 0.5, "缶"],
      ["ケチャップ", 1, "大さじ"], ["ピザ用チーズ", 60, "g"], ["オリーブ油", 2, "大さじ"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "summer-pasta-genovese", name: "バジルのジェノベーゼパスタ", genre: "yoshoku",
    seasons: ["summer"], cost: 300, time: 20, emoji: "🌿",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["ジェノベーゼソース（市販）", 4, "大さじ"], ["じゃがいも", 1, "個"], ["さやいんげん", 8, "本"],
      ["粉チーズ", 2, "大さじ"], ["塩", null, "適量"],
    ],
  },
  {
    id: "chicken-tomato-cold", name: "蒸し鶏とトマトのサラダ", genre: "yoshoku",
    seasons: ["summer"], cost: 250, time: 20, emoji: "🥗",
    ingredients: [
      ["鶏むね肉", 1, "枚"], ["トマト", 1, "個"], ["レタス", 3, "枚"], ["きゅうり", 0.5, "本"],
      ["オリーブ油", 2, "大さじ"], ["酢", 1, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
      ["酒", 1, "大さじ"],
    ],
  },
  {
    id: "corn-potage", name: "コーンポタージュ", genre: "yoshoku",
    seasons: ["summer"], cost: 150, time: 15, emoji: "🌽",
    ingredients: [
      ["クリームコーン缶", 1, "缶"], ["玉ねぎ", 0.25, "個"], ["バター", 10, "g"], ["牛乳", 250, "ml"],
      ["コンソメ顆粒", 1, "小さじ"], ["塩", null, "少々"], ["パセリ", null, "少々"],
    ],
  },
  {
    id: "zucchini-gratin", name: "ズッキーニのチーズ焼き", genre: "yoshoku",
    seasons: ["summer"], cost: 200, time: 15, emoji: "🥒",
    ingredients: [
      ["ズッキーニ", 1, "本"], ["ピザ用チーズ", 40, "g"], ["ベーコン", 2, "枚"], ["オリーブ油", 1, "大さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "taco-rice", name: "タコライス", genre: "yoshoku",
    seasons: ["summer"], cost: 300, time: 20, emoji: "🌮",
    ingredients: [
      ["合いびき肉", 200, "g"], ["玉ねぎ", 0.5, "個"], ["ケチャップ", 3, "大さじ"], ["ウスターソース", 1, "大さじ"],
      ["カレー粉", 1, "小さじ"], ["レタス", 3, "枚"], ["トマト", 1, "個"], ["ピザ用チーズ", 40, "g"],
      ["ご飯", 2, "膳"], ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "tuna-tomato-cold-pasta", name: "ツナとトマトの冷製パスタ", genre: "yoshoku",
    seasons: ["summer"], cost: 250, time: 15, emoji: "🍝",
    ingredients: [
      ["カッペリーニ（またはスパゲッティ）", 160, "g"], ["トマト", 2, "個"], ["ツナ缶", 1, "缶"], ["大葉", 4, "枚"],
      ["オリーブ油", 2, "大さじ"], ["醤油", 1, "小さじ"], ["塩", null, "適量"],
    ],
  },
  {
    id: "nasu-bacon-tomato-pasta", name: "なすとベーコンのトマトパスタ", genre: "yoshoku",
    seasons: ["summer"], cost: 250, time: 25, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["なす", 2, "本"], ["ベーコン", 2, "枚"], ["トマト缶（カット）", 0.5, "缶"],
      ["にんにく", 1, "かけ"], ["オリーブ油", 3, "大さじ"], ["塩", null, "適量"], ["粉チーズ", null, "適量"],
    ],
  },
  {
    id: "piccata", name: "豚肉のピカタ", genre: "yoshoku",
    seasons: ["all"], cost: 250, time: 15, emoji: "🍳",
    ingredients: [
      ["豚ロース薄切り肉", 200, "g"], ["卵", 1, "個"], ["粉チーズ", 1, "大さじ"], ["小麦粉", null, "適量"],
      ["塩", null, "少々"], ["こしょう", null, "少々"], ["サラダ油", 1, "大さじ"], ["ケチャップ", null, "適量"],
    ],
  },
  {
    id: "summer-vegetable-soup", name: "夏野菜のトマトスープ", genre: "yoshoku",
    seasons: ["summer"], cost: 180, time: 20, emoji: "🥣",
    ingredients: [
      ["なす", 1, "本"], ["ズッキーニ", 0.5, "本"], ["玉ねぎ", 0.5, "個"], ["ウインナー", 3, "本"],
      ["トマト缶（カット）", 0.5, "缶"], ["水", 300, "ml"], ["コンソメ顆粒", 2, "小さじ"], ["オリーブ油", 1, "大さじ"],
      ["塩", null, "少々"],
    ],
  },
  {
    id: "chicken-salsa", name: "チキンソテー トマトサルサ添え", genre: "yoshoku",
    seasons: ["summer"], cost: 280, time: 20, emoji: "🍗",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["トマト", 1, "個"], ["玉ねぎ", 0.125, "個"], ["ピーマン", 0.5, "個"],
      ["レモン汁", 1, "大さじ"], ["オリーブ油", 1.5, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "cucumber-yogurt-soup", name: "きゅうりとヨーグルトの冷たいスープ", genre: "yoshoku",
    seasons: ["summer"], cost: 150, time: 10, emoji: "🥒",
    ingredients: [
      ["きゅうり", 2, "本"], ["プレーンヨーグルト", 200, "g"], ["牛乳", 100, "ml"], ["にんにく", 0.25, "かけ"],
      ["オリーブ油", 1, "大さじ"], ["塩", 0.5, "小さじ"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "pork-paprika-balsamic", name: "豚肉とパプリカのバルサミコ炒め", genre: "yoshoku",
    seasons: ["summer"], cost: 300, time: 15, emoji: "🫑",
    ingredients: [
      ["豚こま切れ肉", 200, "g"], ["パプリカ（赤・黄）", 1, "個"], ["玉ねぎ", 0.5, "個"], ["バルサミコ酢（または酢）", 2, "大さじ"],
      ["醤油", 1, "大さじ"], ["はちみつ", 1, "大さじ"], ["オリーブ油", 1, "大さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "cobb-salad", name: "コブサラダ", genre: "yoshoku",
    seasons: ["summer"], cost: 300, time: 20, emoji: "🥗",
    ingredients: [
      ["レタス", 4, "枚"], ["鶏ささみ", 2, "本"], ["ゆで卵", 2, "個"], ["アボカド", 1, "個"],
      ["トマト", 1, "個"], ["ベーコン", 2, "枚"], ["マヨネーズ", 2, "大さじ"], ["ケチャップ", 1, "大さじ"],
      ["牛乳", 1, "大さじ"],
    ],
  },
  {
    id: "okra-tomato-pasta", name: "オクラとベーコンのトマトスープパスタ", genre: "yoshoku",
    seasons: ["summer"], cost: 250, time: 20, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["オクラ", 6, "本"], ["ベーコン", 2, "枚"], ["トマト缶（カット）", 0.5, "缶"],
      ["水", 300, "ml"], ["コンソメ顆粒", 1, "小さじ"], ["にんにく", 1, "かけ"], ["オリーブ油", 1, "大さじ"],
      ["塩", null, "適量"],
    ],
  },
  {
    id: "tagliata", name: "牛肉のタリアータ", genre: "yoshoku",
    seasons: ["summer"], cost: 700, time: 20, emoji: "🥩",
    ingredients: [
      ["牛肉（ステーキ用）", 200, "g"], ["ルッコラ（またはベビーリーフ）", 1, "袋"], ["ミニトマト", 6, "個"], ["粉チーズ", 1, "大さじ"],
      ["オリーブ油", 2, "大さじ"], ["バルサミコ酢（または酢）", 1, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "spanish-omelette", name: "スパニッシュオムレツ", genre: "yoshoku",
    seasons: ["summer"], cost: 180, time: 25, emoji: "🍳",
    ingredients: [
      ["卵", 4, "個"], ["じゃがいも", 1, "個"], ["玉ねぎ", 0.25, "個"], ["ピーマン", 1, "個"],
      ["ウインナー", 2, "本"], ["牛乳", 2, "大さじ"], ["オリーブ油", 2, "大さじ"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "avocado-shrimp-salad", name: "えびとアボカドのサラダ", genre: "yoshoku",
    seasons: ["summer"], cost: 350, time: 10, emoji: "🥑",
    ingredients: [
      ["むきえび", 100, "g"], ["アボカド", 1, "個"], ["トマト", 1, "個"], ["マヨネーズ", 2, "大さじ"],
      ["レモン汁", 1, "小さじ"], ["醤油", 1, "小さじ"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "pork-chop", name: "ポークチャップ", genre: "yoshoku",
    seasons: ["all"], cost: 300, time: 20, emoji: "🐖",
    ingredients: [
      ["豚ロース肉（とんかつ用）", 2, "枚"], ["玉ねぎ", 0.5, "個"], ["小麦粉", null, "適量"], ["ケチャップ", 3, "大さじ"],
      ["ウスターソース", 1, "大さじ"], ["砂糖", 1, "小さじ"], ["水", 3, "大さじ"], ["サラダ油", 1, "大さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "torimune-lemon-butter", name: "鶏むね肉のレモンバター焼き", genre: "yoshoku",
    seasons: ["summer"], cost: 200, time: 15, emoji: "🍋",
    ingredients: [
      ["鶏むね肉", 1, "枚"], ["小麦粉", null, "適量"], ["バター", 15, "g"], ["レモン汁", 1, "大さじ"],
      ["醤油", 1, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["パセリ", null, "少々"],
    ],
  },
  {
    id: "kinoko-risotto", name: "きのこのリゾット", genre: "yoshoku",
    seasons: ["autumn"], cost: 250, time: 30, emoji: "🍄",
    ingredients: [
      ["米", 1, "合"], ["しめじ", 0.5, "パック"], ["まいたけ", 0.5, "パック"], ["玉ねぎ", 0.25, "個"],
      ["コンソメ顆粒", 2, "小さじ"], ["湯", 600, "ml"], ["粉チーズ", 3, "大さじ"], ["バター", 10, "g"],
      ["オリーブ油", 1, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "pumpkin-soup", name: "かぼちゃのポタージュ", genre: "yoshoku",
    seasons: ["autumn"], cost: 150, time: 25, emoji: "🎃",
    ingredients: [
      ["かぼちゃ", 200, "g"], ["玉ねぎ", 0.25, "個"], ["バター", 10, "g"], ["水", 200, "ml"],
      ["コンソメ顆粒", 1, "小さじ"], ["牛乳", 200, "ml"], ["塩", null, "少々"],
    ],
  },
  {
    id: "sweet-potato-salad", name: "さつまいものサラダ", genre: "yoshoku",
    seasons: ["autumn"], cost: 120, time: 20, emoji: "🍠",
    ingredients: [
      ["さつまいも", 1, "本"], ["きゅうり", 0.5, "本"], ["ハム", 2, "枚"], ["マヨネーズ", 3, "大さじ"],
      ["牛乳", 1, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "mushroom-hamburg", name: "きのこソースのハンバーグ", genre: "yoshoku",
    seasons: ["autumn"], cost: 350, time: 35, emoji: "🍄",
    ingredients: [
      ["合いびき肉", 250, "g"], ["玉ねぎ", 0.5, "個"], ["パン粉", 4, "大さじ"], ["牛乳", 3, "大さじ"],
      ["卵", 1, "個"], ["しめじ", 0.5, "パック"], ["エリンギ", 1, "本"], ["ケチャップ", 2, "大さじ"],
      ["ウスターソース", 2, "大さじ"], ["バター", 10, "g"], ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "salmon-mushroom-gratin", name: "鮭ときのこのグラタン", genre: "yoshoku",
    seasons: ["autumn"], cost: 350, time: 35, emoji: "🧀",
    ingredients: [
      ["生鮭", 2, "切れ"], ["しめじ", 0.5, "パック"], ["玉ねぎ", 0.5, "個"], ["マカロニ", 60, "g"],
      ["バター", 20, "g"], ["小麦粉", 2, "大さじ"], ["牛乳", 300, "ml"], ["ピザ用チーズ", 50, "g"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "chicken-mushroom-cream", name: "鶏肉ときのこのクリーム煮", genre: "yoshoku",
    seasons: ["autumn"], cost: 300, time: 25, emoji: "🍗",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["しめじ", 0.5, "パック"], ["マッシュルーム", 6, "個"], ["玉ねぎ", 0.5, "個"],
      ["小麦粉", 1, "大さじ"], ["牛乳", 200, "ml"], ["生クリーム", 50, "ml"], ["コンソメ顆粒", 1, "小さじ"],
      ["バター", 10, "g"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "mackerel-tomato", name: "さばのトマト煮", genre: "yoshoku",
    seasons: ["autumn"], cost: 250, time: 25, emoji: "🐟",
    ingredients: [
      ["さば（半身）", 1, "枚"], ["玉ねぎ", 0.5, "個"], ["にんにく", 1, "かけ"], ["トマト缶（カット）", 0.5, "缶"],
      ["小麦粉", null, "適量"], ["コンソメ顆粒", 1, "小さじ"], ["オリーブ油", 1.5, "大さじ"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "apple-pork-saute", name: "豚肉とりんごのソテー", genre: "yoshoku",
    seasons: ["autumn"], cost: 350, time: 20, emoji: "🍎",
    ingredients: [
      ["豚ロース肉（とんかつ用）", 2, "枚"], ["りんご", 0.5, "個"], ["バター", 10, "g"], ["醤油", 1, "大さじ"],
      ["はちみつ", 1, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["小麦粉", null, "適量"],
    ],
  },
  {
    id: "mushroom-ajillo", name: "きのことえびのアヒージョ", genre: "yoshoku",
    seasons: ["autumn"], cost: 300, time: 15, emoji: "🍄",
    ingredients: [
      ["マッシュルーム", 8, "個"], ["エリンギ", 1, "本"], ["むきえび", 100, "g"], ["にんにく", 2, "かけ"],
      ["赤唐辛子", 1, "本"], ["オリーブ油", 100, "ml"], ["塩", 0.5, "小さじ"], ["バゲット", 0.5, "本"],
    ],
  },
  {
    id: "tebamoto-pot-au-feu", name: "鶏手羽元のポトフ風煮込み", genre: "yoshoku",
    seasons: ["autumn", "winter"], cost: 300, time: 45, emoji: "🍲",
    ingredients: [
      ["鶏手羽元", 6, "本"], ["じゃがいも", 2, "個"], ["にんじん", 0.5, "本"], ["玉ねぎ", 1, "個"],
      ["キャベツ", 0.125, "個"], ["水", 800, "ml"], ["コンソメ顆粒", 2, "小さじ"], ["塩", null, "少々"],
      ["こしょう", null, "少々"], ["粒マスタード", null, "適量"],
    ],
  },
  {
    id: "sanma-herb", name: "さんまのハーブパン粉焼き", genre: "yoshoku",
    seasons: ["autumn"], cost: 250, time: 20, emoji: "🐟",
    ingredients: [
      ["さんま（三枚おろし）", 2, "尾分"], ["パン粉", 4, "大さじ"], ["粉チーズ", 1, "大さじ"], ["乾燥パセリ", 1, "小さじ"],
      ["にんにく", 0.5, "かけ"], ["オリーブ油", 2, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "beef-mushroom-stroganoff", name: "ビーフストロガノフ", genre: "yoshoku",
    seasons: ["autumn", "winter"], cost: 450, time: 25, emoji: "🥩",
    ingredients: [
      ["牛こま切れ肉", 200, "g"], ["玉ねぎ", 1, "個"], ["マッシュルーム", 6, "個"], ["小麦粉", 1, "大さじ"],
      ["ケチャップ", 2, "大さじ"], ["ウスターソース", 1, "大さじ"], ["水", 150, "ml"], ["生クリーム", 50, "ml"],
      ["バター", 15, "g"], ["ご飯", 2, "膳"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "kabocha-gratin", name: "かぼちゃのグラタン", genre: "yoshoku",
    seasons: ["autumn"], cost: 250, time: 30, emoji: "🎃",
    ingredients: [
      ["かぼちゃ", 200, "g"], ["ベーコン", 2, "枚"], ["玉ねぎ", 0.25, "個"], ["バター", 15, "g"],
      ["小麦粉", 1.5, "大さじ"], ["牛乳", 250, "ml"], ["ピザ用チーズ", 50, "g"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "mushroom-soup", name: "マッシュルームのクリームスープ", genre: "yoshoku",
    seasons: ["autumn"], cost: 200, time: 20, emoji: "🥣",
    ingredients: [
      ["マッシュルーム", 8, "個"], ["玉ねぎ", 0.25, "個"], ["バター", 10, "g"], ["小麦粉", 1, "大さじ"],
      ["水", 200, "ml"], ["コンソメ顆粒", 1, "小さじ"], ["牛乳", 200, "ml"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "carbonara", name: "カルボナーラ", genre: "yoshoku",
    seasons: ["all"], cost: 250, time: 20, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["ベーコン", 3, "枚"], ["卵", 2, "個"], ["粉チーズ", 4, "大さじ"],
      ["牛乳", 3, "大さじ"], ["にんにく", 1, "かけ"], ["オリーブ油", 1, "大さじ"], ["粗びき黒こしょう", null, "適量"],
      ["塩", null, "適量"],
    ],
  },
  {
    id: "tori-satsumaimo-honeymustard", name: "鶏肉とさつまいものハニーマスタード焼き", genre: "yoshoku",
    seasons: ["autumn"], cost: 280, time: 25, emoji: "🍠",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["さつまいも", 0.5, "本"], ["粒マスタード", 1, "大さじ"], ["はちみつ", 1, "大さじ"],
      ["醤油", 1, "大さじ"], ["オリーブ油", 1, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "kinoko-omelette", name: "きのこのオムレツ", genre: "yoshoku",
    seasons: ["autumn"], cost: 150, time: 15, emoji: "🍳",
    ingredients: [
      ["卵", 4, "個"], ["しめじ", 0.5, "パック"], ["マッシュルーム", 4, "個"], ["牛乳", 2, "大さじ"],
      ["バター", 15, "g"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["ケチャップ", null, "適量"],
    ],
  },
  {
    id: "pork-bean-stew", name: "豚肉と大豆のトマト煮", genre: "yoshoku",
    seasons: ["autumn", "winter"], cost: 280, time: 35, emoji: "🫘",
    ingredients: [
      ["豚こま切れ肉", 150, "g"], ["大豆水煮", 100, "g"], ["玉ねぎ", 0.5, "個"], ["にんじん", 0.5, "本"],
      ["トマト缶（カット）", 1, "缶"], ["コンソメ顆粒", 2, "小さじ"], ["にんにく", 1, "かけ"], ["オリーブ油", 1, "大さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "yakikinoko-marinade", name: "焼ききのこのマリネ", genre: "yoshoku",
    seasons: ["autumn"], cost: 180, time: 15, emoji: "🍄",
    ingredients: [
      ["エリンギ", 1, "パック"], ["しめじ", 0.5, "パック"], ["まいたけ", 0.5, "パック"], ["オリーブ油", 2, "大さじ"],
      ["酢", 1.5, "大さじ"], ["醤油", 1, "小さじ"], ["にんにく", 0.5, "かけ"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "meatloaf", name: "ミートローフ", genre: "yoshoku",
    seasons: ["autumn", "winter"], cost: 350, time: 50, emoji: "🍖",
    ingredients: [
      ["合いびき肉", 300, "g"], ["玉ねぎ", 0.5, "個"], ["にんじん", 0.25, "本"], ["パン粉", 5, "大さじ"],
      ["牛乳", 3, "大さじ"], ["卵", 1, "個"], ["ゆで卵", 2, "個"], ["ケチャップ", 3, "大さじ"],
      ["ウスターソース", 1, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "salmon-butter-soy", name: "鮭のバター醤油焼き", genre: "yoshoku",
    seasons: ["autumn"], cost: 280, time: 15, emoji: "🐟",
    ingredients: [
      ["生鮭", 2, "切れ"], ["小麦粉", null, "適量"], ["バター", 15, "g"], ["醤油", 1, "大さじ"],
      ["しめじ", 0.5, "パック"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "kinoko-wafu-pasta", name: "きのこの和風パスタ", genre: "yoshoku",
    seasons: ["autumn"], cost: 250, time: 20, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["しめじ", 0.5, "パック"], ["まいたけ", 0.5, "パック"], ["ベーコン", 2, "枚"],
      ["にんにく", 1, "かけ"], ["バター", 10, "g"], ["醤油", 1.5, "大さじ"], ["オリーブ油", 1, "大さじ"],
      ["刻みのり", null, "適量"], ["塩", null, "適量"],
    ],
  },
  {
    id: "potato-gratin", name: "じゃがいものグラタン", genre: "yoshoku",
    seasons: ["autumn", "winter"], cost: 180, time: 35, emoji: "🥔",
    ingredients: [
      ["じゃがいも", 3, "個"], ["牛乳", 200, "ml"], ["生クリーム", 50, "ml"], ["にんにく", 0.5, "かけ"],
      ["ピザ用チーズ", 50, "g"], ["塩", 0.5, "小さじ"], ["こしょう", null, "少々"], ["バター", 5, "g"],
    ],
  },
  {
    id: "soup-curry", name: "スープカレー", genre: "yoshoku",
    seasons: ["autumn"], cost: 350, time: 40, emoji: "🍛",
    ingredients: [
      ["鶏手羽元", 6, "本"], ["じゃがいも", 1, "個"], ["にんじん", 0.5, "本"], ["なす", 1, "本"],
      ["かぼちゃ", 100, "g"], ["ピーマン", 1, "個"], ["カレー粉", 1, "大さじ"], ["コンソメ顆粒", 2, "小さじ"],
      ["トマト缶（カット）", 0.5, "缶"], ["水", 600, "ml"], ["サラダ油", 2, "大さじ"], ["ご飯", 2, "膳"],
      ["塩", null, "少々"],
    ],
  },
  {
    id: "cream-croquette", name: "かにクリームコロッケ", genre: "yoshoku",
    seasons: ["winter"], cost: 300, time: 60, emoji: "🦀",
    ingredients: [
      ["かに風味かまぼこ", 6, "本"], ["玉ねぎ", 0.25, "個"], ["バター", 30, "g"], ["小麦粉", 4, "大さじ"],
      ["牛乳", 250, "ml"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["卵", 1, "個"],
      ["パン粉", null, "適量"], ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "salmon-cream-stew", name: "鮭のクリームシチュー", genre: "yoshoku",
    seasons: ["winter"], cost: 350, time: 35, emoji: "🥣",
    ingredients: [
      ["生鮭", 2, "切れ"], ["じゃがいも", 1, "個"], ["にんじん", 0.5, "本"], ["玉ねぎ", 0.5, "個"],
      ["ブロッコリー", 0.25, "株"], ["シチュールー", 2, "皿分"], ["水", 300, "ml"], ["牛乳", 150, "ml"],
      ["サラダ油", 1, "大さじ"],
    ],
  },
  {
    id: "cheese-fondue", name: "チーズフォンデュ", genre: "yoshoku",
    seasons: ["winter"], cost: 450, time: 25, emoji: "🧀",
    ingredients: [
      ["ピザ用チーズ", 200, "g"], ["牛乳", 150, "ml"], ["片栗粉", 1, "大さじ"], ["にんにく", 0.5, "かけ"],
      ["ブロッコリー", 0.5, "株"], ["じゃがいも", 1, "個"], ["ウインナー", 4, "本"], ["バゲット", 0.5, "本"],
    ],
  },
  {
    id: "oyster-gratin", name: "かきのグラタン", genre: "yoshoku",
    seasons: ["winter"], cost: 500, time: 35, emoji: "🦪",
    ingredients: [
      ["かき（加熱用）", 150, "g"], ["ほうれん草", 0.5, "束"], ["玉ねぎ", 0.5, "個"], ["マカロニ", 60, "g"],
      ["バター", 20, "g"], ["小麦粉", 2, "大さじ"], ["牛乳", 300, "ml"], ["ピザ用チーズ", 50, "g"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "beef-shank-wine-stew", name: "牛すね肉の赤ワイン煮込み", genre: "yoshoku",
    seasons: ["winter"], cost: 700, time: 120, emoji: "🍷",
    ingredients: [
      ["牛肉（すね・かたまり）", 300, "g"], ["玉ねぎ", 1, "個"], ["にんじん", 1, "本"], ["マッシュルーム", 6, "個"],
      ["赤ワイン", 200, "ml"], ["トマト缶（カット）", 0.5, "缶"], ["水", 300, "ml"], ["コンソメ顆粒", 2, "小さじ"],
      ["小麦粉", null, "適量"], ["バター", 10, "g"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "cabbage-sausage-nikomi", name: "ザワークラウト風キャベツとソーセージの煮込み", genre: "yoshoku",
    seasons: ["winter"], cost: 250, time: 30, emoji: "🌭",
    ingredients: [
      ["キャベツ", 0.25, "個"], ["ウインナー", 6, "本"], ["玉ねぎ", 0.5, "個"], ["酢", 2, "大さじ"],
      ["水", 300, "ml"], ["コンソメ顆粒", 2, "小さじ"], ["砂糖", 1, "小さじ"], ["粒マスタード", null, "適量"],
      ["オリーブ油", 1, "大さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "hakusai-bacon-cream", name: "白菜とベーコンのクリーム煮", genre: "yoshoku",
    seasons: ["winter"], cost: 220, time: 20, emoji: "🥬",
    ingredients: [
      ["白菜", 0.125, "個"], ["ベーコン", 3, "枚"], ["バター", 10, "g"], ["小麦粉", 1, "大さじ"],
      ["牛乳", 250, "ml"], ["コンソメ顆粒", 1, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "broccoli-shrimp-gratin", name: "えびとブロッコリーのグラタン", genre: "yoshoku",
    seasons: ["winter"], cost: 400, time: 35, emoji: "🦐",
    ingredients: [
      ["むきえび", 120, "g"], ["ブロッコリー", 0.5, "株"], ["玉ねぎ", 0.5, "個"], ["マカロニ", 60, "g"],
      ["バター", 20, "g"], ["小麦粉", 2, "大さじ"], ["牛乳", 300, "ml"], ["ピザ用チーズ", 50, "g"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "onion-gratin-soup", name: "オニオングラタンスープ", genre: "yoshoku",
    seasons: ["winter"], cost: 200, time: 40, emoji: "🧅",
    ingredients: [
      ["玉ねぎ", 2, "個"], ["バター", 15, "g"], ["水", 500, "ml"], ["コンソメ顆粒", 2, "小さじ"],
      ["バゲット（薄切り）", 4, "枚"], ["ピザ用チーズ", 40, "g"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "roast-chicken-leg", name: "ローストチキン（骨付きもも）", genre: "yoshoku",
    seasons: ["winter"], cost: 450, time: 50, emoji: "🍗",
    ingredients: [
      ["骨付き鶏もも肉", 2, "本"], ["にんにく", 1, "かけ"], ["醤油", 2, "大さじ"], ["はちみつ", 1, "大さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"], ["じゃがいも", 1, "個"], ["オリーブ油", 1, "大さじ"],
    ],
  },
  {
    id: "salmon-hakusai-milksoup", name: "鮭と白菜のミルクスープ", genre: "yoshoku",
    seasons: ["winter"], cost: 300, time: 25, emoji: "🥣",
    ingredients: [
      ["生鮭", 2, "切れ"], ["白菜", 2, "枚"], ["じゃがいも", 1, "個"], ["玉ねぎ", 0.25, "個"],
      ["水", 200, "ml"], ["牛乳", 300, "ml"], ["コンソメ顆粒", 1, "小さじ"], ["バター", 10, "g"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "menchikatsu", name: "メンチカツ", genre: "yoshoku",
    seasons: ["all"], cost: 300, time: 35, emoji: "🍖",
    ingredients: [
      ["合いびき肉", 250, "g"], ["玉ねぎ", 0.5, "個"], ["キャベツ", 1, "枚"], ["パン粉（たね用）", 3, "大さじ"],
      ["卵", 1, "個"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["小麦粉", null, "適量"],
      ["パン粉", null, "適量"], ["揚げ油", null, "適量"], ["ウスターソース", null, "適量"],
    ],
  },
  {
    id: "borscht", name: "ボルシチ風スープ", genre: "yoshoku",
    seasons: ["winter"], cost: 350, time: 50, emoji: "🥣",
    ingredients: [
      ["牛こま切れ肉", 150, "g"], ["ビーツ水煮缶", 0.5, "缶"], ["キャベツ", 2, "枚"], ["じゃがいも", 1, "個"],
      ["にんじん", 0.5, "本"], ["玉ねぎ", 0.5, "個"], ["トマト缶（カット）", 0.5, "缶"], ["水", 600, "ml"],
      ["コンソメ顆粒", 2, "小さじ"], ["プレーンヨーグルト", 4, "大さじ"], ["サラダ油", 1, "大さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "meat-doria", name: "ミートドリア", genre: "yoshoku",
    seasons: ["winter"], cost: 300, time: 30, emoji: "🧀",
    ingredients: [
      ["ご飯", 2, "膳"], ["合いびき肉", 150, "g"], ["玉ねぎ", 0.5, "個"], ["トマト缶（カット）", 0.5, "缶"],
      ["ケチャップ", 2, "大さじ"], ["ウスターソース", 1, "大さじ"], ["バター", 10, "g"], ["ピザ用チーズ", 60, "g"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "cauliflower-soup", name: "カリフラワーのポタージュ", genre: "yoshoku",
    seasons: ["winter"], cost: 180, time: 25, emoji: "🥣",
    ingredients: [
      ["カリフラワー", 0.5, "株"], ["玉ねぎ", 0.25, "個"], ["バター", 10, "g"], ["水", 200, "ml"],
      ["コンソメ顆粒", 1, "小さじ"], ["牛乳", 200, "ml"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "pot-pie", name: "ポットパイ（クリームシチュー）", genre: "yoshoku",
    seasons: ["winter"], cost: 350, time: 40, emoji: "🥧",
    ingredients: [
      ["鶏もも肉", 150, "g"], ["玉ねぎ", 0.5, "個"], ["にんじん", 0.25, "本"], ["しめじ", 0.5, "パック"],
      ["シチュールー", 2, "皿分"], ["水", 250, "ml"], ["牛乳", 100, "ml"], ["冷凍パイシート", 1, "枚"],
      ["卵黄", 1, "個"], ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "spinach-bacon-cream-pasta", name: "ほうれん草とベーコンのクリームパスタ", genre: "yoshoku",
    seasons: ["winter"], cost: 280, time: 20, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["ほうれん草", 0.5, "束"], ["ベーコン", 2, "枚"], ["玉ねぎ", 0.25, "個"],
      ["牛乳", 200, "ml"], ["粉チーズ", 3, "大さじ"], ["バター", 10, "g"], ["塩", null, "適量"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "piman-nikuzume", name: "ピーマンの肉詰め", genre: "yoshoku",
    seasons: ["all"], cost: 250, time: 25, emoji: "🫑",
    ingredients: [
      ["ピーマン", 4, "個"], ["合いびき肉", 200, "g"], ["玉ねぎ", 0.25, "個"], ["パン粉", 3, "大さじ"],
      ["卵", 1, "個"], ["小麦粉", null, "適量"], ["ケチャップ", 2, "大さじ"], ["ウスターソース", 1, "大さじ"],
      ["サラダ油", 1, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "bagna-cauda", name: "温野菜のバーニャカウダ", genre: "yoshoku",
    seasons: ["winter"], cost: 300, time: 25, emoji: "🥦",
    ingredients: [
      ["ブロッコリー", 0.5, "株"], ["カリフラワー", 0.25, "株"], ["にんじん", 0.5, "本"], ["かぶ", 2, "個"],
      ["にんにく", 3, "かけ"], ["アンチョビ", 4, "枚"], ["牛乳", 50, "ml"], ["オリーブ油", 4, "大さじ"],
    ],
  },
  {
    id: "beef-demiglace", name: "牛肉のデミグラス煮込み", genre: "yoshoku",
    seasons: ["winter"], cost: 500, time: 40, emoji: "🥩",
    ingredients: [
      ["牛こま切れ肉", 200, "g"], ["玉ねぎ", 1, "個"], ["マッシュルーム", 6, "個"], ["デミグラスソース缶", 0.5, "缶"],
      ["ケチャップ", 2, "大さじ"], ["赤ワイン（または水）", 100, "ml"], ["水", 100, "ml"], ["バター", 10, "g"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "kabocha-cheese-risotto", name: "かぼちゃとチーズのリゾット", genre: "yoshoku",
    seasons: ["winter"], cost: 220, time: 30, emoji: "🎃",
    ingredients: [
      ["米", 1, "合"], ["かぼちゃ", 150, "g"], ["玉ねぎ", 0.25, "個"], ["コンソメ顆粒", 2, "小さじ"],
      ["湯", 600, "ml"], ["粉チーズ", 3, "大さじ"], ["バター", 10, "g"], ["オリーブ油", 1, "大さじ"],
      ["塩", null, "少々"],
    ],
  },
  {
    id: "german-potato", name: "ジャーマンポテト", genre: "yoshoku",
    seasons: ["all"], cost: 150, time: 15, emoji: "🥔",
    ingredients: [
      ["じゃがいも", 2, "個"], ["ウインナー", 4, "本"], ["玉ねぎ", 0.5, "個"], ["にんにく", 1, "かけ"],
      ["オリーブ油", 1, "大さじ"], ["塩", null, "少々"], ["粗びき黒こしょう", null, "少々"], ["パセリ", null, "少々"],
    ],
  },
  {
    id: "tomato-nabe", name: "トマト鍋", genre: "yoshoku",
    seasons: ["winter"], cost: 350, time: 30, emoji: "🍲",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["ウインナー", 4, "本"], ["キャベツ", 0.125, "個"], ["玉ねぎ", 0.5, "個"],
      ["しめじ", 0.5, "パック"], ["ブロッコリー", 0.25, "株"], ["トマト缶（カット）", 1, "缶"], ["水", 400, "ml"],
      ["コンソメ顆粒", 1, "大さじ"], ["にんにく", 1, "かけ"], ["ピザ用チーズ", 50, "g"],
    ],
  },
  {
    id: "pork-beer-stew", name: "豚肉のビール煮", genre: "yoshoku",
    seasons: ["winter"], cost: 400, time: 60, emoji: "🍺",
    ingredients: [
      ["豚肩ロースかたまり肉", 300, "g"], ["玉ねぎ", 1, "個"], ["にんじん", 0.5, "本"], ["ビール", 350, "ml"],
      ["コンソメ顆粒", 1, "小さじ"], ["はちみつ", 1, "大さじ"], ["粒マスタード", 1, "大さじ"], ["小麦粉", null, "適量"],
      ["バター", 10, "g"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "chicken-katsu", name: "チキンカツ", genre: "yoshoku",
    seasons: ["all"], cost: 220, time: 25, emoji: "🍗",
    ingredients: [
      ["鶏むね肉", 1, "枚"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["小麦粉", null, "適量"],
      ["卵", 1, "個"], ["パン粉", null, "適量"], ["キャベツ", 3, "枚"], ["とんかつソース", null, "適量"],
      ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "ebi-fry", name: "えびフライ", genre: "yoshoku",
    seasons: ["all"], cost: 400, time: 25, emoji: "🍤",
    ingredients: [
      ["えび（大）", 8, "尾"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["小麦粉", null, "適量"],
      ["卵", 1, "個"], ["パン粉", null, "適量"], ["タルタルソース（市販）", null, "適量"], ["キャベツ", 2, "枚"],
      ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "aji-fry", name: "あじフライ", genre: "yoshoku",
    seasons: ["summer"], cost: 300, time: 25, emoji: "🐟",
    ingredients: [
      ["あじ（開いたもの）", 2, "尾"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["小麦粉", null, "適量"],
      ["卵", 1, "個"], ["パン粉", null, "適量"], ["キャベツ", 2, "枚"], ["ウスターソース", null, "適量"],
      ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "beef-steak", name: "ビーフステーキ", genre: "yoshoku",
    seasons: ["all"], cost: 900, time: 20, emoji: "🥩",
    ingredients: [
      ["牛肉（ステーキ用）", 2, "枚"], ["塩", null, "少々"], ["粗びき黒こしょう", null, "少々"], ["にんにく", 1, "かけ"],
      ["サラダ油", 1, "大さじ"], ["醤油", 1, "大さじ"], ["バター", 10, "g"], ["じゃがいも", 1, "個"],
      ["ブロッコリー", 0.25, "株"],
    ],
  },
  {
    id: "cheese-in-hamburg", name: "チーズインハンバーグ", genre: "yoshoku",
    seasons: ["all"], cost: 350, time: 35, emoji: "🧀",
    ingredients: [
      ["合いびき肉", 250, "g"], ["玉ねぎ", 0.5, "個"], ["パン粉", 4, "大さじ"], ["牛乳", 3, "大さじ"],
      ["卵", 1, "個"], ["スライスチーズ", 2, "枚"], ["ケチャップ", 3, "大さじ"], ["ウスターソース", 2, "大さじ"],
      ["サラダ油", 1, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "pork-fillet-mustard", name: "豚ヒレ肉のソテー マスタードソース", genre: "yoshoku",
    seasons: ["all"], cost: 400, time: 20, emoji: "🐖",
    ingredients: [
      ["豚ヒレ肉", 250, "g"], ["塩", null, "少々"], ["こしょう", null, "少々"], ["小麦粉", null, "適量"],
      ["粒マスタード", 1, "大さじ"], ["生クリーム", 50, "ml"], ["醤油", 1, "小さじ"], ["バター", 10, "g"],
      ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "seafood-pilaf", name: "シーフードピラフ（炊飯器）", genre: "yoshoku",
    seasons: ["all"], cost: 300, time: 60, emoji: "🍚",
    ingredients: [
      ["米", 1.5, "合"], ["冷凍シーフードミックス", 150, "g"], ["玉ねぎ", 0.25, "個"], ["にんじん", 0.25, "本"],
      ["ピーマン", 1, "個"], ["コンソメ顆粒", 2, "小さじ"], ["バター", 15, "g"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "chicken-rice", name: "チキンライス", genre: "yoshoku",
    seasons: ["all"], cost: 200, time: 20, emoji: "🍚",
    ingredients: [
      ["ご飯", 2, "膳"], ["鶏もも肉", 100, "g"], ["玉ねぎ", 0.25, "個"], ["ピーマン", 1, "個"],
      ["ケチャップ", 4, "大さじ"], ["バター", 10, "g"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "seafood-doria", name: "シーフードドリア", genre: "yoshoku",
    seasons: ["all"], cost: 350, time: 30, emoji: "🧀",
    ingredients: [
      ["ご飯", 2, "膳"], ["冷凍シーフードミックス", 150, "g"], ["玉ねぎ", 0.5, "個"], ["バター", 20, "g"],
      ["小麦粉", 2, "大さじ"], ["牛乳", 300, "ml"], ["ピザ用チーズ", 50, "g"], ["ケチャップ", 2, "大さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "peperoncino", name: "ペペロンチーノ", genre: "yoshoku",
    seasons: ["all"], cost: 120, time: 15, emoji: "🌶️",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["にんにく", 2, "かけ"], ["赤唐辛子", 1, "本"], ["オリーブ油", 3, "大さじ"],
      ["塩", null, "適量"], ["パセリ", null, "少々"],
    ],
  },
  {
    id: "tarako-pasta", name: "たらこスパゲッティ", genre: "yoshoku",
    seasons: ["all"], cost: 250, time: 15, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["たらこ", 1, "腹"], ["バター", 20, "g"], ["醤油", 1, "小さじ"],
      ["刻みのり", null, "適量"], ["大葉", 4, "枚"], ["塩", null, "適量"],
    ],
  },
  {
    id: "tuna-cabbage-wafu-pasta", name: "ツナとキャベツの和風パスタ", genre: "yoshoku",
    seasons: ["all"], cost: 200, time: 15, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["キャベツ", 3, "枚"], ["ツナ缶", 1, "缶"], ["にんにく", 1, "かけ"],
      ["醤油", 1.5, "大さじ"], ["バター", 10, "g"], ["オリーブ油", 1, "大さじ"], ["塩", null, "適量"],
    ],
  },
  {
    id: "lasagna", name: "ラザニア（簡単版）", genre: "yoshoku",
    seasons: ["winter"], cost: 400, time: 45, emoji: "🧀",
    ingredients: [
      ["ラザニア用パスタ（ゆで不要タイプ）", 4, "枚"], ["合いびき肉", 150, "g"], ["玉ねぎ", 0.5, "個"], ["トマト缶（カット）", 0.5, "缶"],
      ["ケチャップ", 1, "大さじ"], ["バター", 20, "g"], ["小麦粉", 2, "大さじ"], ["牛乳", 300, "ml"],
      ["ピザ用チーズ", 60, "g"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "ham-cheese-hotsand", name: "ハムとチーズのホットサンド", genre: "yoshoku",
    seasons: ["all"], cost: 150, time: 10, emoji: "🥪",
    ingredients: [
      ["食パン（8枚切り）", 4, "枚"], ["ハム", 4, "枚"], ["スライスチーズ", 2, "枚"], ["バター", 15, "g"],
      ["マヨネーズ", 1, "大さじ"], ["トマト", 0.5, "個"],
    ],
  },
  {
    id: "pizza-toast", name: "ピザトースト", genre: "yoshoku",
    seasons: ["all"], cost: 150, time: 10, emoji: "🍕",
    ingredients: [
      ["食パン（6枚切り）", 2, "枚"], ["ケチャップ", 2, "大さじ"], ["ウインナー", 2, "本"], ["ピーマン", 1, "個"],
      ["玉ねぎ", 0.125, "個"], ["ピザ用チーズ", 50, "g"],
    ],
  },
  {
    id: "french-toast", name: "フレンチトースト", genre: "yoshoku",
    seasons: ["all"], cost: 100, time: 15, emoji: "🍞",
    ingredients: [
      ["食パン（6枚切り）", 2, "枚"], ["卵", 2, "個"], ["牛乳", 150, "ml"], ["砂糖", 2, "大さじ"],
      ["バター", 15, "g"], ["メープルシロップ", null, "適量"],
    ],
  },
  {
    id: "tuna-potato-galette", name: "ツナとじゃがいものガレット", genre: "yoshoku",
    seasons: ["all"], cost: 120, time: 20, emoji: "🥔",
    ingredients: [
      ["じゃがいも", 2, "個"], ["ツナ缶", 1, "缶"], ["ピザ用チーズ", 30, "g"], ["片栗粉", 1, "大さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"], ["オリーブ油", 2, "大さじ"],
    ],
  },
  {
    id: "cabbage-bacon-consomme", name: "キャベツとベーコンのコンソメスープ", genre: "yoshoku",
    seasons: ["all"], cost: 100, time: 15, emoji: "🥣",
    ingredients: [
      ["キャベツ", 2, "枚"], ["ベーコン", 2, "枚"], ["玉ねぎ", 0.25, "個"], ["水", 400, "ml"],
      ["コンソメ顆粒", 2, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "caesar-salad", name: "シーザーサラダ", genre: "yoshoku",
    seasons: ["all"], cost: 200, time: 10, emoji: "🥗",
    ingredients: [
      ["ロメインレタス（またはレタス）", 0.5, "個"], ["ベーコン", 2, "枚"], ["温泉卵", 1, "個"], ["粉チーズ", 2, "大さじ"],
      ["マヨネーズ", 2, "大さじ"], ["牛乳", 1, "大さじ"], ["レモン汁", 1, "小さじ"], ["クルトン", null, "適量"],
      ["粗びき黒こしょう", null, "少々"],
    ],
  },
  {
    id: "macaroni-salad", name: "マカロニサラダ", genre: "yoshoku",
    seasons: ["all"], cost: 120, time: 20, emoji: "🥗",
    ingredients: [
      ["マカロニ", 60, "g"], ["きゅうり", 0.5, "本"], ["にんじん", 0.25, "本"], ["ハム", 2, "枚"],
      ["マヨネーズ", 3, "大さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "chicken-teriyaki-burger", name: "照り焼きチキンサンド", genre: "yoshoku",
    seasons: ["all"], cost: 250, time: 20, emoji: "🍔",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["バンズ（またはロールパン）", 2, "個"], ["レタス", 2, "枚"], ["醤油", 1.5, "大さじ"],
      ["みりん", 1.5, "大さじ"], ["砂糖", 1, "小さじ"], ["マヨネーズ", 1, "大さじ"], ["サラダ油", 1, "小さじ"],
    ],
  },
  {
    id: "omelette-plain", name: "プレーンオムレツ", genre: "yoshoku",
    seasons: ["all"], cost: 80, time: 10, emoji: "🍳",
    ingredients: [
      ["卵", 4, "個"], ["牛乳", 2, "大さじ"], ["バター", 15, "g"], ["塩", null, "少々"],
      ["こしょう", null, "少々"], ["ケチャップ", null, "適量"],
    ],
  },
  {
    id: "spinach-corn-butter", name: "ほうれん草とコーンのバターソテー", genre: "yoshoku",
    seasons: ["all"], cost: 100, time: 10, emoji: "🌽",
    ingredients: [
      ["ほうれん草", 1, "束"], ["コーン缶", 50, "g"], ["バター", 10, "g"], ["醤油", 1, "小さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "hashed-pork", name: "ハッシュドポーク", genre: "yoshoku",
    seasons: ["all"], cost: 280, time: 25, emoji: "🍛",
    ingredients: [
      ["豚こま切れ肉", 200, "g"], ["玉ねぎ", 1, "個"], ["しめじ", 0.5, "パック"], ["小麦粉", 1, "大さじ"],
      ["ケチャップ", 4, "大さじ"], ["ウスターソース", 2, "大さじ"], ["水", 200, "ml"], ["バター", 10, "g"],
      ["ご飯", 2, "膳"],
    ],
  },
  {
    id: "hamburg-wafu-oroshi", name: "和風おろしハンバーグ", genre: "yoshoku",
    seasons: ["all"], cost: 330, time: 35, emoji: "🍔",
    ingredients: [
      ["合いびき肉", 250, "g"], ["玉ねぎ", 0.5, "個"], ["パン粉", 4, "大さじ"], ["牛乳", 3, "大さじ"],
      ["卵", 1, "個"], ["大根", 6, "cm"], ["ポン酢", 3, "大さじ"], ["大葉", 4, "枚"],
      ["サラダ油", 1, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "butter-chicken-curry", name: "バターチキンカレー", genre: "yoshoku",
    seasons: ["all"], cost: 350, time: 35, emoji: "🍛",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["プレーンヨーグルト", 100, "g"], ["玉ねぎ", 0.5, "個"], ["にんにく", 1, "かけ"],
      ["しょうが", 1, "かけ"], ["トマト缶（カット）", 0.5, "缶"], ["カレー粉", 1, "大さじ"], ["バター", 20, "g"],
      ["生クリーム", 100, "ml"], ["砂糖", 1, "小さじ"], ["塩", 0.5, "小さじ"], ["ご飯", 2, "膳"],
    ],
  },
  {
    id: "seafood-paella", name: "フライパンパエリア", genre: "yoshoku",
    seasons: ["summer"], cost: 450, time: 40, emoji: "🥘",
    ingredients: [
      ["米", 1.5, "合"], ["えび", 6, "尾"], ["あさり（砂抜き済み）", 150, "g"], ["鶏もも肉", 100, "g"],
      ["玉ねぎ", 0.25, "個"], ["パプリカ", 0.5, "個"], ["にんにく", 1, "かけ"], ["トマト缶（カット）", 0.25, "缶"],
      ["湯", 400, "ml"], ["コンソメ顆粒", 2, "小さじ"], ["カレー粉（またはターメリック）", 0.5, "小さじ"], ["オリーブ油", 2, "大さじ"],
    ],
  },
  {
    id: "pork-curry-classic", name: "ポークカレー", genre: "yoshoku",
    seasons: ["all"], cost: 250, time: 40, emoji: "🍛",
    ingredients: [
      ["豚こま切れ肉", 200, "g"], ["じゃがいも", 2, "個"], ["にんじん", 0.5, "本"], ["玉ねぎ", 1, "個"],
      ["カレールー", 2, "皿分"], ["水", 400, "ml"], ["サラダ油", 1, "大さじ"], ["ご飯", 2, "膳"],
    ],
  },
  {
    id: "chicken-curry-spinach", name: "ほうれん草カレー", genre: "yoshoku",
    seasons: ["winter"], cost: 300, time: 30, emoji: "🍛",
    ingredients: [
      ["鶏もも肉", 1, "枚"], ["ほうれん草", 1, "束"], ["玉ねぎ", 1, "個"], ["カレールー", 2, "皿分"],
      ["水", 300, "ml"], ["牛乳", 100, "ml"], ["サラダ油", 1, "大さじ"], ["ご飯", 2, "膳"],
    ],
  },
  {
    id: "pork-ketchup-saute", name: "豚肉の生姜焼き風ソテー（洋風）", genre: "yoshoku",
    seasons: ["all"], cost: 280, time: 15, emoji: "🐖",
    ingredients: [
      ["豚ロース薄切り肉", 200, "g"], ["玉ねぎ", 0.5, "個"], ["ケチャップ", 2, "大さじ"], ["ウスターソース", 1, "大さじ"],
      ["しょうが", 1, "かけ"], ["バター", 10, "g"], ["小麦粉", null, "適量"], ["キャベツ", 2, "枚"],
    ],
  },
  {
    id: "tomato-cream-pasta", name: "トマトクリームパスタ", genre: "yoshoku",
    seasons: ["all"], cost: 280, time: 20, emoji: "🍝",
    ingredients: [
      ["スパゲッティ", 160, "g"], ["ベーコン", 2, "枚"], ["玉ねぎ", 0.25, "個"], ["トマト缶（カット）", 0.5, "缶"],
      ["生クリーム", 100, "ml"], ["にんにく", 1, "かけ"], ["オリーブ油", 1, "大さじ"], ["粉チーズ", 2, "大さじ"],
      ["塩", null, "適量"],
    ],
  },
  {
    id: "tara-meuniere-tartar", name: "たらのムニエル タルタルソース", genre: "yoshoku",
    seasons: ["winter"], cost: 300, time: 20, emoji: "🐟",
    ingredients: [
      ["生たら", 2, "切れ"], ["小麦粉", null, "適量"], ["バター", 15, "g"], ["ゆで卵", 1, "個"],
      ["玉ねぎ", 0.125, "個"], ["マヨネーズ", 3, "大さじ"], ["レモン汁", 1, "小さじ"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "green-salad", name: "グリーンサラダ（フレンチドレッシング）", genre: "yoshoku",
    seasons: ["all"], cost: 100, time: 10, emoji: "🥗",
    ingredients: [
      ["レタス", 4, "枚"], ["きゅうり", 0.5, "本"], ["ミニトマト", 6, "個"], ["玉ねぎ", 0.125, "個"],
      ["オリーブ油", 2, "大さじ"], ["酢", 1, "大さじ"], ["砂糖", 0.5, "小さじ"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "roast-beef", name: "ローストビーフ（フライパン）", genre: "yoshoku",
    seasons: ["winter"], cost: 800, time: 40, emoji: "🥩",
    ingredients: [
      ["牛肉（ももかたまり）", 300, "g"], ["塩", 0.5, "小さじ"], ["粗びき黒こしょう", null, "少々"], ["にんにく", 1, "かけ"],
      ["サラダ油", 1, "大さじ"], ["醤油", 2, "大さじ"], ["みりん", 2, "大さじ"], ["玉ねぎ", 0.25, "個"],
    ],
  },
  {
    id: "chicken-macaroni-soup", name: "マカロニと鶏肉のミルクスープ", genre: "yoshoku",
    seasons: ["winter"], cost: 200, time: 20, emoji: "🥣",
    ingredients: [
      ["鶏もも肉", 100, "g"], ["マカロニ", 30, "g"], ["玉ねぎ", 0.25, "個"], ["にんじん", 0.25, "本"],
      ["水", 200, "ml"], ["牛乳", 250, "ml"], ["コンソメ顆粒", 1, "小さじ"], ["バター", 10, "g"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "tuna-melt-toast", name: "ツナメルトトースト", genre: "yoshoku",
    seasons: ["all"], cost: 150, time: 10, emoji: "🍞",
    ingredients: [
      ["食パン（6枚切り）", 2, "枚"], ["ツナ缶", 1, "缶"], ["玉ねぎ", 0.125, "個"], ["マヨネーズ", 2, "大さじ"],
      ["スライスチーズ", 2, "枚"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "white-bean-sausage-stew", name: "白いんげん豆とソーセージの煮込み", genre: "yoshoku",
    seasons: ["winter"], cost: 280, time: 30, emoji: "🫘",
    ingredients: [
      ["白いんげん豆水煮", 1, "缶"], ["ウインナー", 4, "本"], ["玉ねぎ", 0.5, "個"], ["にんじん", 0.25, "本"],
      ["トマト缶（カット）", 0.5, "缶"], ["水", 200, "ml"], ["コンソメ顆粒", 1, "小さじ"], ["にんにく", 1, "かけ"],
      ["オリーブ油", 1, "大さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "kabocha-salad", name: "かぼちゃサラダ", genre: "yoshoku",
    seasons: ["autumn"], cost: 120, time: 15, emoji: "🎃",
    ingredients: [
      ["かぼちゃ", 200, "g"], ["玉ねぎ", 0.125, "個"], ["レーズン", 1, "大さじ"], ["マヨネーズ", 2, "大さじ"],
      ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "torimune-spring-soup", name: "鶏むね肉と春野菜のスープ煮", genre: "yoshoku",
    seasons: ["spring"], cost: 250, time: 25, emoji: "🍲",
    ingredients: [
      ["鶏むね肉", 1, "枚"], ["新じゃがいも", 2, "個"], ["新玉ねぎ", 0.5, "個"], ["春キャベツ", 2, "枚"],
      ["グリーンアスパラ", 3, "本"], ["水", 500, "ml"], ["コンソメ顆粒", 2, "小さじ"], ["塩", null, "少々"],
      ["こしょう", null, "少々"],
    ],
  },
  {
    id: "salmon-marinade", name: "サーモンのマリネ", genre: "yoshoku",
    seasons: ["summer"], cost: 350, time: 15, emoji: "🐟",
    ingredients: [
      ["サーモン（刺身用）", 150, "g"], ["玉ねぎ", 0.25, "個"], ["パプリカ", 0.25, "個"], ["オリーブ油", 2, "大さじ"],
      ["酢", 1.5, "大さじ"], ["はちみつ", 1, "小さじ"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "chicken-wings-garlic", name: "手羽中のガーリック焼き", genre: "yoshoku",
    seasons: ["all"], cost: 250, time: 25, emoji: "🍗",
    ingredients: [
      ["鶏手羽中", 12, "本"], ["にんにく", 2, "かけ"], ["塩", 0.5, "小さじ"], ["粗びき黒こしょう", null, "適量"],
      ["オリーブ油", 1, "大さじ"], ["レモン", 0.25, "個"],
    ],
  },
  {
    id: "broccoli-potato-cheese", name: "ブロッコリーとじゃがいものチーズ焼き", genre: "yoshoku",
    seasons: ["winter"], cost: 180, time: 20, emoji: "🥦",
    ingredients: [
      ["ブロッコリー", 0.5, "株"], ["じゃがいも", 1, "個"], ["ベーコン", 2, "枚"], ["マヨネーズ", 2, "大さじ"],
      ["ピザ用チーズ", 40, "g"], ["塩", null, "少々"], ["こしょう", null, "少々"],
    ],
  },
  {
    id: "yaki-curry", name: "焼きカレー", genre: "yoshoku",
    seasons: ["all"], cost: 220, time: 20, emoji: "🍛",
    ingredients: [
      ["ご飯", 2, "膳"], ["カレー（残りのものでも可）", 300, "ml"], ["卵", 2, "個"], ["ピザ用チーズ", 50, "g"],
      ["パセリ", null, "少々"],
    ],
  },
  {
    id: "napolitan-udon", name: "ナポリタンうどん", genre: "yoshoku",
    seasons: ["all"], cost: 180, time: 15, emoji: "🍜",
    ingredients: [
      ["ゆでうどん", 2, "玉"], ["ウインナー", 3, "本"], ["玉ねぎ", 0.25, "個"], ["ピーマン", 1, "個"],
      ["ケチャップ", 4, "大さじ"], ["ウスターソース", 1, "小さじ"], ["バター", 10, "g"], ["粉チーズ", null, "適量"],
    ],
  },
  {
    id: "pork-cutlet-cheese", name: "豚肉のチーズ巻きフライ", genre: "yoshoku",
    seasons: ["all"], cost: 280, time: 25, emoji: "🧀",
    ingredients: [
      ["豚ロース薄切り肉", 8, "枚"], ["スライスチーズ", 4, "枚"], ["大葉", 8, "枚"], ["小麦粉", null, "適量"],
      ["卵", 1, "個"], ["パン粉", null, "適量"], ["塩", null, "少々"], ["こしょう", null, "少々"],
      ["揚げ油", null, "適量"],
    ],
  },
  {
    id: "tomato-risotto", name: "トマトリゾット", genre: "yoshoku",
    seasons: ["summer"], cost: 200, time: 25, emoji: "🍅",
    ingredients: [
      ["ご飯", 2, "膳"], ["トマト", 2, "個"], ["ベーコン", 2, "枚"], ["玉ねぎ", 0.25, "個"],
      ["水", 200, "ml"], ["コンソメ顆粒", 1, "小さじ"], ["粉チーズ", 2, "大さじ"], ["オリーブ油", 1, "大さじ"],
      ["塩", null, "少々"],
    ],
  },
  {
    id: "apple-satsumaimo-salad", name: "りんごとさつまいものサラダ", genre: "yoshoku",
    seasons: ["autumn"], cost: 150, time: 15, emoji: "🍎",
    ingredients: [
      ["さつまいも", 0.5, "本"], ["りんご", 0.5, "個"], ["プレーンヨーグルト", 2, "大さじ"], ["マヨネーズ", 2, "大さじ"],
      ["はちみつ", 1, "小さじ"], ["塩", null, "少々"],
    ],
  },
  {
    id: "beef-curry-classic", name: "ビーフカレー", genre: "yoshoku",
    seasons: ["all"], cost: 400, time: 60, emoji: "🍛",
    ingredients: [
      ["牛肉（カレー用）", 200, "g"], ["玉ねぎ", 2, "個"], ["にんじん", 0.5, "本"], ["じゃがいも", 1, "個"],
      ["カレールー", 2, "皿分"], ["水", 400, "ml"], ["サラダ油", 1, "大さじ"], ["ご飯", 2, "膳"],
    ],
  },
];

// =====================================================================
// 特売の食材（チラシの読み取り結果や、手でのチェックに使う一覧）
// ---------------------------------------------------------------------
//   id           : 区別するための英字の名前（重複しないように）
//   label        : 画面に出す名前
//   group        : 画面で分ける見出し
//   match        : レシピの材料名にこの言葉が含まれていれば「その食材を使う」とみなす
//   exclude      : （任意）この言葉が含まれる材料は対象外にする
//   flyer        : チラシの読み取り結果にこの言葉があれば「特売の食材が見つかった」とみなす
//                  （チラシでは「玉葱」「人参」「どりモモ」のような書き方も多いため、別に用意する）
//   flyerExclude : （任意）チラシの読み取り結果からこの言葉を取り除いてから探す
//                  （例：「ねぎ」を探す前に「玉ねぎ」を取り除く）
// 例：「豚肉」は "豚" で、豚こま切れ肉・豚バラ薄切り肉・豚ひき肉 などに当てはまる
// =====================================================================

const SALE_ITEMS = [
  { id: "pork",     label: "豚肉",       group: "肉",   match: ["豚"], exclude: ["焼豚"],
    flyer: ["豚", "ポーク"], flyerExclude: ["焼豚", "豚汁"] },
  { id: "beef",     label: "牛肉",       group: "肉",   match: ["牛こま", "牛肉"],
    flyer: ["牛"], flyerExclude: ["牛乳", "牛蒡"] },
  { id: "chicken",  label: "鶏肉",       group: "肉",   match: ["鶏もも", "鶏むね", "ささみ", "手羽"],
    flyer: ["鶏", "チキン", "とり肉", "どりモモ", "どりもも", "どりムネ", "どりむね", "とりモモ", "とりもも", "とりむね", "手羽"], flyerExclude: ["鶏がら"] },
  { id: "minced",   label: "ひき肉",     group: "肉",   match: ["ひき肉", "合いびき肉"],
    flyer: ["挽肉", "挽き肉", "ひき肉", "合挽", "合いびき", "ミンチ"] },
  { id: "processed",label: "ベーコン・ウインナー・ハム", group: "肉", match: ["ベーコン", "ウインナー", "ハム"],
    flyer: ["ベーコン", "ウインナー", "ソーセージ", "ハム"], flyerExclude: ["ハムカツ"] },

  { id: "salmon",   label: "鮭",         group: "魚介", match: ["鮭", "サーモン"],
    flyer: ["鮭", "サーモン"] },
  { id: "mackerel", label: "さば",       group: "魚介", match: ["さば"],
    flyer: ["さば", "サバ", "鯖"] },
  { id: "yellowtail", label: "ぶり",     group: "魚介", match: ["ぶり"],
    flyer: ["ぶり", "ブリ", "鰤"] },
  { id: "shrimp",   label: "えび",       group: "魚介", match: ["えび"], exclude: ["桜えび"],
    flyer: ["えび", "エビ", "海老"] },
  { id: "clam",     label: "あさり",     group: "魚介", match: ["あさり"],
    flyer: ["あさり", "アサリ"] },

  { id: "potato",   label: "じゃがいも", group: "野菜", match: ["じゃがいも"],
    flyer: ["じゃがいも", "ジャガイモ", "馬鈴薯", "メークイン", "男爵いも"] },
  { id: "onion",    label: "玉ねぎ",     group: "野菜", match: ["玉ねぎ"],
    flyer: ["玉ねぎ", "玉葱", "たまねぎ", "タマネギ", "玉ネギ"] },
  { id: "carrot",   label: "にんじん",   group: "野菜", match: ["にんじん"],
    flyer: ["にんじん", "人参", "ニンジン"] },
  { id: "cabbage",  label: "キャベツ",   group: "野菜", match: ["キャベツ"],
    flyer: ["キャベツ"] },
  { id: "hakusai",  label: "白菜",       group: "野菜", match: ["白菜"],
    flyer: ["白菜", "はくさい"] },
  { id: "daikon",   label: "大根",       group: "野菜", match: ["大根"], exclude: ["切り干し"],
    flyer: ["大根", "だいこん"] },
  { id: "eggplant", label: "なす",       group: "野菜", match: ["なす"],
    flyer: ["なす", "茄子", "ナス"], flyerExclude: ["ナストロ"] },
  { id: "pepper",   label: "ピーマン",   group: "野菜", match: ["ピーマン"],
    flyer: ["ピーマン"] },
  { id: "cucumber", label: "きゅうり",   group: "野菜", match: ["きゅうり"],
    flyer: ["きゅうり", "胡瓜", "キュウリ"] },
  { id: "tomato",   label: "トマト",     group: "野菜", match: ["トマト"], exclude: ["缶"],
    flyer: ["トマト"], flyerExclude: ["トマト缶", "ケチャップ"] },
  { id: "broccoli", label: "ブロッコリー", group: "野菜", match: ["ブロッコリー"],
    flyer: ["ブロッコリー"] },
  { id: "negi",     label: "ねぎ",       group: "野菜", match: ["長ねぎ", "小ねぎ"],
    flyer: ["ねぎ", "葱", "ネギ"], flyerExclude: ["玉ねぎ", "玉葱", "玉ネギ", "たまねぎ", "タマネギ"] },
  { id: "lotus",    label: "れんこん",   group: "野菜", match: ["れんこん"],
    flyer: ["れんこん", "蓮根", "レンコン"] },
  { id: "burdock",  label: "ごぼう",     group: "野菜", match: ["ごぼう"],
    flyer: ["ごぼう", "牛蒡", "ゴボウ"] },
  { id: "lettuce",  label: "レタス",     group: "野菜", match: ["レタス"],
    flyer: ["レタス"] },
  { id: "nira",     label: "ニラ",       group: "野菜", match: ["ニラ"],
    flyer: ["ニラ", "にら", "韮"] },
  { id: "nanohana", label: "菜の花",     group: "野菜", match: ["菜の花"],
    flyer: ["菜の花", "なばな"] },
  { id: "ginger",   label: "しょうが",   group: "野菜", match: ["しょうが"], exclude: ["紅しょうが"],
    flyer: ["しょうが", "生姜", "ショウガ"], flyerExclude: ["紅しょうが", "紅生姜"] },
  { id: "mushroom", label: "きのこ",     group: "野菜", match: ["しめじ", "エリンギ", "しいたけ", "まいたけ", "舞茸", "えのき"],
    flyer: ["しめじ", "エリンギ", "しいたけ", "椎茸", "まいたけ", "舞茸", "マイタケ", "えのき", "きのこ"] },

  { id: "egg",      label: "卵",         group: "卵・乳製品・その他", match: ["卵"],
    flyer: ["卵", "たまご", "玉子", "タマゴ"] },
  { id: "tofu",     label: "豆腐",       group: "卵・乳製品・その他", match: ["豆腐"],
    flyer: ["豆腐", "とうふ"] },
  { id: "milk",     label: "牛乳",       group: "卵・乳製品・その他", match: ["牛乳"],
    flyer: ["牛乳"] },
  { id: "cheese",   label: "チーズ",     group: "卵・乳製品・その他", match: ["チーズ"],
    flyer: ["チーズ"] },
  { id: "noodles",  label: "麺・パスタ", group: "卵・乳製品・その他", match: ["うどん", "中華麺", "スパゲッティ", "カッペリーニ", "マカロニ", "パスタ", "そうめん", "そば"],
    flyer: ["うどん", "中華麺", "スパゲッティ", "スパゲティ", "パスタ", "マカロニ", "そうめん", "そば"] },
];
