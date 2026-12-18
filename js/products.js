/* GAL's Fitting — product catalogue (placeholder stock).
   To use a real photo later, set `image: "assets/img/products/xxx.jpg"` on an item;
   until then a drawn placeholder is generated from `kind` and `colors`. */

window.GF_PRODUCTS = [
  // ---------- Jewelry ----------
  {
    id: "heart-gummy-necklace", cat: "jewelry", kind: "necklace", colors: ["#ffd6ec", "#ff5fae"], price: 4800, badge: "new",
    name: { en: "Heart Gummy Necklace", ja: "ハートグミネックレス" },
    desc: {
      en: "A squishy-looking resin heart that catches the light like real candy, on a fine gold-tone chain. Layer it or wear it solo.",
      ja: "本物のキャンディみたいにキラッと光る、ぷるぷる質感のレジンハート。華奢なゴールドカラーチェーンで、重ね付けにも一本使いにも。"
    },
    details: {
      en: ["Resin pendant, gold-plated brass chain", "Chain 40cm + 5cm adjuster", "Nickel-free"],
      ja: ["レジンチャーム／真鍮ゴールドメッキチェーン", "チェーン40cm＋アジャスター5cm", "ニッケルフリー"]
    }
  },
  {
    id: "twinkle-star-ring", cat: "jewelry", kind: "ring", colors: ["#fff3b8", "#ffcf1f"], price: 3600,
    name: { en: "Twinkle Star Ring", ja: "トゥインクルスターリング" },
    desc: {
      en: "A chunky little star set with a clear crystal. Open back, so it fits most fingers — stack three for full gal energy.",
      ja: "クリアストーン付きのぷっくりスター。フリーサイズなので重ねづけもOK。3本重ねで最強ギャルに。"
    },
    details: {
      en: ["Silver-plated brass, glass crystal", "Adjustable (approx. size 7–13)"],
      ja: ["真鍮シルバーメッキ／ガラスストーン", "フリーサイズ（約7〜13号）"]
    }
  },
  {
    id: "rainbow-bear-earrings", cat: "jewelry", kind: "earrings", colors: ["#e7f9ff", "#3ccbf4"], price: 3200, badge: "popular",
    name: { en: "Rainbow Bear Earrings", ja: "レインボーベアピアス" },
    desc: {
      en: "Mismatched gummy bears in our signature rainbow — every pair comes in a slightly different colour combo.",
      ja: "看板カラーのレインボーグミベアを左右アシメで。カラーの組み合わせはひとつひとつ少しずつ違います。"
    },
    details: {
      en: ["Acrylic charms, surgical steel posts", "Drop approx. 3.5cm", "Clip-on version available in store"],
      ja: ["アクリルチャーム／サージカルステンレスポスト", "全長約3.5cm", "イヤリング仕様は店頭で承ります"]
    }
  },
  {
    id: "candy-bead-bracelet", cat: "jewelry", kind: "bracelet", colors: ["#eee5ff", "#b99bff"], price: 2800,
    name: { en: "Candy Bead Bracelet", ja: "キャンディビーズブレス" },
    desc: {
      en: "Stretchy, stackable and sweet. Pastel beads with tiny letter blocks — ask us in store to spell your name.",
      ja: "伸びるから着けやすい、重ねづけ前提のパステルビーズ。アルファベットビーズは店頭でお名前にカスタムできます。"
    },
    details: {
      en: ["Acrylic and glass beads, elastic cord", "One size (approx. 16cm)"],
      ja: ["アクリル・ガラスビーズ／ゴムコード", "フリーサイズ（約16cm）"]
    }
  },
  {
    id: "bubble-pearl-choker", cat: "jewelry", kind: "necklace", colors: ["#fff0f7", "#ffffff"], price: 5400,
    name: { en: "Bubble Pearl Choker", ja: "バブルパールチョーカー" },
    desc: {
      en: "Oversized faux pearls with a pink heart clasp at the front. Instantly turns a plain tee into an outfit.",
      ja: "大粒フェイクパールに、フロントのピンクハートがポイント。無地Tに合わせるだけでコーデが完成。"
    },
    details: {
      en: ["Glass pearls, enamel heart charm", "33cm + 7cm adjuster"],
      ja: ["ガラスパール／エナメルハートチャーム", "33cm＋アジャスター7cm"]
    }
  },
  {
    id: "angel-wing-hoops", cat: "jewelry", kind: "earrings", colors: ["#fff7d6", "#ff9fd2"], price: 4200, badge: "new",
    name: { en: "Angel Wing Hoops", ja: "エンジェルウイングフープ" },
    desc: {
      en: "Lightweight hoops with tiny enamel wings. Heaven-sent for both everyday and night-out looks.",
      ja: "小さなエナメルの羽が揺れる軽量フープ。普段にもお出かけにも、天使級にかわいい。"
    },
    details: {
      en: ["Gold-plated brass, enamel", "Hoop diameter 2.5cm"],
      ja: ["真鍮ゴールドメッキ／エナメル", "フープ直径2.5cm"]
    }
  },

  // ---------- Apparel ----------
  {
    id: "gal-power-baby-tee", cat: "apparel", kind: "tee", colors: ["#ffe1f0", "#ff5fae"], price: 5900, badge: "new",
    name: { en: "“GAL POWER” Baby Tee", ja: "「GAL POWER」ベビーT" },
    desc: {
      en: "Our best-selling cropped baby tee with a puffy-print logo. Cut short and fitted, made to pair with low-rise everything.",
      ja: "ぷっくりプリントロゴの、当店定番クロップドベビーT。短め＆ジャストフィットで、ローライズボトムとの相性◎。"
    },
    details: {
      en: ["Cotton 95%, elastane 5%", "Sizes: S / M", "Made in Japan"],
      ja: ["綿95%・ポリウレタン5%", "サイズ：S／M", "日本製"]
    }
  },
  {
    id: "fluffy-bunny-hoodie", cat: "apparel", kind: "hoodie", colors: ["#fff0f7", "#ffa6d6"], price: 9800, badge: "popular",
    name: { en: "Fluffy Bunny Hoodie", ja: "ふわもこバニーパーカー" },
    desc: {
      en: "Super-soft fleece hoodie with floppy bunny ears on the hood. Oversized fit — sleeves made for sweater paws.",
      ja: "フードにたれ耳がついた、ふわふわフリースのパーカー。オーバーサイズで萌え袖になるゆったり感。"
    },
    details: {
      en: ["Polyester fleece", "One size (oversized)", "Also in Mint and Lavender"],
      ja: ["ポリエステルフリース", "フリーサイズ（オーバーサイズ）", "ミント・ラベンダーもあり"]
    }
  },
  {
    id: "pleated-heart-skirt", cat: "apparel", kind: "skirt", colors: ["#e7f9ff", "#3ccbf4"], price: 6900,
    name: { en: "Pleated Heart Mini Skirt", ja: "ハートプリーツミニスカート" },
    desc: {
      en: "A swishy pleated mini with a hidden heart print inside the pleats. Built-in shorts so you can dance freely.",
      ja: "揺れるたびにプリーツの内側からハート柄がのぞくミニスカ。インナーパンツ付きで安心。"
    },
    details: {
      en: ["Polyester 100%", "Sizes: S / M / L", "Built-in shorts"],
      ja: ["ポリエステル100%", "サイズ：S／M／L", "インナーパンツ付き"]
    }
  },
  {
    id: "pastel-rainbow-cardigan", cat: "apparel", kind: "cardigan", colors: ["#eee5ff", "#b99bff"], price: 8800,
    name: { en: "Pastel Rainbow Cardigan", ja: "パステルレインボーカーディガン" },
    desc: {
      en: "Chunky knit cardigan in our rainbow stripe, finished with heart-shaped buttons. Cropped to sit right at the waist.",
      ja: "レインボーボーダーのざっくりニットカーデ。ハート型ボタンがポイントで、ウエスト丈のショート丈。"
    },
    details: {
      en: ["Acrylic 70%, wool 30%", "One size (cropped)"],
      ja: ["アクリル70%・ウール30%", "フリーサイズ（ショート丈）"]
    }
  },
  {
    id: "hibiscus-gal-tee", cat: "apparel", kind: "tee", colors: ["#fff3b8", "#ff8a3d"], price: 5500,
    name: { en: "Hibiscus Gal Tee", ja: "ハイビスカスギャルT" },
    desc: {
      en: "A love letter to classic summer gal style — sunset-orange hibiscus print on a relaxed, slightly cropped tee.",
      ja: "王道サマーギャルへのオマージュ。サンセットオレンジのハイビスカス柄、ややショート丈のゆるT。"
    },
    details: {
      en: ["Cotton 100%", "Sizes: M / L"],
      ja: ["綿100%", "サイズ：M／L"]
    }
  },
  {
    id: "charm-denim-mini", cat: "apparel", kind: "skirt", colors: ["#dbeaff", "#5b8fe0"], price: 7400,
    name: { en: "Charm Denim Mini", ja: "チャーム付きデニムミニ" },
    desc: {
      en: "Low-rise denim mini with a removable charm chain on the belt loop. Swap the charms for any from our jewelry wall.",
      ja: "ベルトループに取り外せるチャームチェーン付きのローライズデニミニ。チャームは店内のジュエリーと付け替えOK。"
    },
    details: {
      en: ["Cotton 98%, elastane 2%", "Sizes: S / M / L"],
      ja: ["綿98%・ポリウレタン2%", "サイズ：S／M／L"]
    }
  },

  // ---------- Accessories ----------
  {
    id: "big-ribbon-clip", cat: "accessories", kind: "hairclip", colors: ["#ffe1f0", "#ff5fae"], price: 1800, badge: "popular",
    name: { en: "Big Ribbon Hair Clip", ja: "ビッグリボンヘアクリップ" },
    desc: {
      en: "A satin ribbon the size of your palm on a strong snap clip. Half-up, ponytail, or clipped to your bag.",
      ja: "手のひらサイズのサテンリボン。ハーフアップにもポニーテールにも、バッグにつけても◎。"
    },
    details: {
      en: ["Polyester satin, metal clip", "Width approx. 12cm"],
      ja: ["ポリエステルサテン／金属クリップ", "幅約12cm"]
    }
  },
  {
    id: "sparkle-loose-socks", cat: "accessories", kind: "socks", colors: ["#f4f4ff", "#ffffff"], price: 1500,
    name: { en: "Sparkle Loose Socks", ja: "キラキラルーズソックス" },
    desc: {
      en: "The gal classic, upgraded with a lurex sparkle thread. Extra long so they slouch perfectly.",
      ja: "ギャルの定番ルーズソックスに、ラメ糸でキラキラをプラス。たっぷり長めでキレイにたるみます。"
    },
    details: {
      en: ["Cotton blend with lurex", "Length approx. 80cm", "Fits 22–25cm"],
      ja: ["綿混・ラメ糸", "丈約80cm", "22〜25cm対応"]
    }
  },
  {
    id: "heart-mirror-bag", cat: "accessories", kind: "bag", colors: ["#ffe1f0", "#e8308f"], price: 6200, badge: "new",
    name: { en: "Heart Mirror Mini Bag", ja: "ハートミラーミニバッグ" },
    desc: {
      en: "Glossy mini shoulder bag with a heart-shaped mirror on the flap — touch-up checks, anywhere.",
      ja: "フラップにハート型ミラーがついた、ツヤツヤのミニショルダー。いつでもどこでも前髪チェック。"
    },
    details: {
      en: ["PU leather", "W18 × H12 × D6cm", "Removable chain strap"],
      ja: ["合成皮革", "W18×H12×D6cm", "チェーンストラップ取り外し可"]
    }
  },
  {
    id: "star-clip-set", cat: "accessories", kind: "hairclip", colors: ["#fff7d6", "#ffcf1f"], price: 1600,
    name: { en: "Star Clip Set (6 pcs)", ja: "スターヘアピン6本セット" },
    desc: {
      en: "Six glittery star clips in mixed pastels. Scatter them through your hair for an instant y2k moment.",
      ja: "パステルミックスのラメスターピン6本セット。髪にちりばめるだけで一気にY2K気分。"
    },
    details: {
      en: ["Acrylic, metal clip", "Each approx. 3cm"],
      ja: ["アクリル／金属ピン", "各約3cm"]
    }
  }
];

/* ---------- Placeholder art ---------- */
window.GF_PLACEHOLDER = (function () {
  const ink = "#5b2650";
  const shapes = {
    necklace: (c) => `
      <path d="M110 110 Q200 300 290 110" fill="none" stroke="#d6a93b" stroke-width="5" stroke-dasharray="2 8" stroke-linecap="round"/>
      <path d="M200 205 C170 170 140 200 165 230 L200 265 L235 230 C260 200 230 170 200 205 Z" fill="${c}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <ellipse cx="180" cy="215" rx="9" ry="6" fill="#fff" opacity=".8" transform="rotate(-30 180 215)"/>`,
    ring: (c) => `
      <circle cx="200" cy="235" r="62" fill="none" stroke="${ink}" stroke-width="22"/>
      <circle cx="200" cy="235" r="62" fill="none" stroke="#e9e9f5" stroke-width="13"/>
      <path d="M200 105 L214 140 L252 142 L222 166 L232 202 L200 182 L168 202 L178 166 L148 142 L186 140 Z" fill="${c}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="200" cy="158" r="8" fill="#fff"/>`,
    earrings: (c) => [130, 270].map((x, i) => `
      <path d="M${x} 110 q-18 0 -18 18" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>
      <line x1="${x}" y1="110" x2="${x}" y2="150" stroke="#d6a93b" stroke-width="5"/>
      <g transform="translate(${x} ${195 + i * 12})">
        <circle cx="-22" cy="-34" r="14" fill="${i ? "#ffe04a" : c}" stroke="${ink}" stroke-width="5"/>
        <circle cx="22" cy="-34" r="14" fill="${i ? "#ffe04a" : c}" stroke="${ink}" stroke-width="5"/>
        <ellipse cx="0" cy="5" rx="40" ry="44" fill="${i ? "#ffe04a" : c}" stroke="${ink}" stroke-width="5"/>
        <circle cx="-13" cy="-2" r="4.5" fill="${ink}"/><circle cx="13" cy="-2" r="4.5" fill="${ink}"/>
        <path d="M-7 12 q7 7 14 0" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>
      </g>`).join(""),
    bracelet: (c) => {
      const cols = [c, "#ffe04a", "#3ccbf4", "#ff9fd2", "#8fe3b0", "#fff"];
      let s = "";
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        s += `<circle cx="${200 + Math.cos(a) * 105}" cy="${215 + Math.sin(a) * 60}" r="20" fill="${cols[i % cols.length]}" stroke="${ink}" stroke-width="4"/>`;
      }
      return s;
    },
    hairclip: (c) => `
      <path d="M200 200 C150 120 90 140 95 200 C90 260 150 280 200 200 Z" fill="${c}" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M200 200 C250 120 310 140 305 200 C310 260 250 280 200 200 Z" fill="${c}" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M185 205 L150 300 L180 290 L195 310 Z M215 205 L250 300 L220 290 L205 310 Z" fill="${c}" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="178" y="178" width="44" height="46" rx="16" fill="${c}" stroke="${ink}" stroke-width="6"/>
      <path d="M120 180 q20 -20 40 -10" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>`,
    tee: (c) => `
      <path d="M150 95 Q200 125 250 95 L325 135 L300 190 L270 175 L270 310 L130 310 L130 175 L100 190 L75 135 Z" fill="${c}" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M200 200 C185 182 162 196 177 214 L200 236 L223 214 C238 196 215 182 200 200 Z" fill="#fff" stroke="${ink}" stroke-width="4"/>`,
    hoodie: (c) => `
      <path d="M150 105 Q200 135 250 105 L320 140 L330 290 L295 295 L285 190 L275 315 L125 315 L115 190 L105 295 L70 290 L80 140 Z" fill="${c}" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M150 105 Q160 55 200 55 Q240 55 250 105 Q200 140 150 105 Z" fill="${c}" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M160 70 Q130 10 150 5 Q175 10 175 60 M240 70 Q270 10 250 5 Q225 10 225 60" fill="${c}" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M155 240 L245 240 L235 285 L165 285 Z" fill="none" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>`,
    cardigan: (c) => {
      const stripes = ["#ff9fd2", "#ffe04a", "#8fe3b0", "#3ccbf4", c];
      let s = `<clipPath id="cg"><path d="M150 95 L250 95 L320 140 L330 300 L295 300 L285 185 L275 280 L125 280 L115 185 L105 300 L70 300 L80 140 Z"/></clipPath><g clip-path="url(#cg)">`;
      for (let i = 0; i < 9; i++) s += `<rect x="60" y="${95 + i * 24}" width="280" height="24" fill="${stripes[i % stripes.length]}"/>`;
      s += `</g><path d="M150 95 L250 95 L320 140 L330 300 L295 300 L285 185 L275 280 L125 280 L115 185 L105 300 L70 300 L80 140 Z" fill="none" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M150 95 L200 170 L250 95 M200 170 L200 280" fill="none" stroke="${ink}" stroke-width="5"/>`;
      [195, 225, 255].forEach((y) => (s += `<path d="M214 ${y} c-5 -6 -13 -1 -8 5 l8 8 l8 -8 c5 -6 -3 -11 -8 -5z" fill="#fff" stroke="${ink}" stroke-width="3"/>`));
      return s;
    },
    skirt: (c) => {
      let s = `<rect x="140" y="105" width="120" height="30" rx="8" fill="${c}" stroke="${ink}" stroke-width="6"/>
        <path d="M140 135 L260 135 L310 300 L90 300 Z" fill="${c}" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>`;
      for (let i = 1; i < 6; i++) { const t = i / 6; s += `<line x1="${140 + 120 * t}" y1="140" x2="${90 + 220 * t}" y2="296" stroke="${ink}" stroke-width="3" opacity=".45"/>`; }
      return s;
    },
    socks: (c) => [140, 245].map((x, i) => `
      <path d="M${x - 30} 80 L${x + 30} 80 L${x + 30} 250 Q${x + 30} 270 ${x + 50} 280 L${x + 70} 290 Q${x + 85} 320 ${x + 55} 325 L${x - 5} 318 Q${x - 35} 312 ${x - 32} 285 Z"
        fill="${c}" stroke="${ink}" stroke-width="6" stroke-linejoin="round" transform="rotate(${i ? 6 : -6} ${x} 200)"/>
      <path d="M${x - 30} 120 q15 10 30 0 t30 0 M${x - 30} 160 q15 10 30 0 t30 0 M${x - 30} 200 q15 10 30 0 t30 0" fill="none" stroke="${ink}" stroke-width="3" opacity=".35" transform="rotate(${i ? 6 : -6} ${x} 200)"/>
      <path d="M${x - 10} 140 l4 9 l10 1 l-8 6 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -6 l10 -1z" fill="#ffe04a" stroke="${ink}" stroke-width="2.5" transform="rotate(${i ? 6 : -6} ${x} 200)"/>`).join(""),
    bag: (c) => `
      <path d="M140 165 Q140 80 200 80 Q260 80 260 165" fill="none" stroke="#d6a93b" stroke-width="7" stroke-dasharray="4 7" stroke-linecap="round"/>
      <rect x="95" y="160" width="210" height="145" rx="34" fill="${c}" stroke="${ink}" stroke-width="6"/>
      <path d="M95 200 Q95 160 135 160 L265 160 Q305 160 305 200 L305 230 Q200 262 95 230 Z" fill="${c}" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M200 215 C185 197 160 210 177 230 L200 252 L223 230 C240 210 215 197 200 215 Z" fill="#dff6ff" stroke="${ink}" stroke-width="4"/>
      <path d="M185 220 l8 -6" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`
  };

  function dots(color) {
    let s = "";
    for (let y = 20; y < 400; y += 50) for (let x = (y / 50) % 2 ? 45 : 20; x < 400; x += 50) s += `<circle cx="${x}" cy="${y}" r="5" fill="${color}" opacity=".55"/>`;
    return s;
  }

  return function (p) {
    const [bg, main] = p.colors;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="${bg}"/>${dots("#fff")}
      <ellipse cx="200" cy="345" rx="120" ry="14" fill="#5b2650" opacity=".08"/>
      ${(shapes[p.kind] || shapes.tee)(main)}
      <g transform="translate(400 400) rotate(-45)"><rect x="-90" y="-62" width="180" height="26" fill="#5b2650" opacity=".85"/>
      <text x="0" y="-43" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="3" fill="#fff">SAMPLE</text></g>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };
})();

window.GF_IMG = (p) => p.image || window.GF_PLACEHOLDER(p);
