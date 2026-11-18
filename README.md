# aqua – stylish water bottles

Offline e-commerce demo based on the wtfproof Framer layout.
Aqua sells stylish water bottles plus tumblers, kids' cups, filter bottles, carafes, spare lids, straws, carry sleeves, flavour add-ons and gift sets.

## Products

110 custom-designed products live in `ai/products.json` (the catalog the shop grid, the item page and the assistant all use),
grouped by a `category` field. The home gallery shows only the 20 bottles; the grid under it shows everything with category filter chips.
Photos are `generated/aqua-<id>.jpg` (1024px), with a white-sand `generated/aqua-<id>-hover.jpg` shown on hover.
Lids, sleeves and similar accessories list the bottle ids they fit in `fits`; gift sets list their contents in `includes`.

| Name | Category | Type | Price | Page |
|------|----------|------|-------|------|
| ONYX | Bottles | matte bottle | $249 | `products/item.html?id=onyx` |
| VERDA | Bottles | bamboo-cap bottle | $189 | `products/item.html?id=verda` |
| SOLÉ | Bottles | loop-handle bottle | $179 | `products/item.html?id=sole` |
| TIDEL | Bottles | frosted glass bottle | $329 | `products/item.html?id=tidel` |
| NORTHA | Bottles | straw-lid sports bottle | $119 | `products/item.html?id=northa` |
| LUNO | Bottles | pastel flask | $199 | `products/item.html?id=luno` |
| HARBR | Bottles | strap travel bottle | $229 | `products/item.html?id=harbr` |
| goodsip | Bottles | two-tone bottle | $139 | `products/item.html?id=goodsip` |
| KAIRO | Bottles | cork-top bottle | $279 | `products/item.html?id=kairo` |
| PEBL | Bottles | pebble-cap bottle | $159 | `products/item.html?id=pebl` |
| AURA | Bottles | pearl steel bottle | $309 | `products/item.html?id=aura` |
| BRISK | Bottles | flip-spout sports bottle | $129 | `products/item.html?id=brisk` |
| MOSSA | Bottles | leather-loop bottle | $219 | `products/item.html?id=mossa` |
| CITRA | Bottles | gloss colour bottle | $149 | `products/item.html?id=citra` |
| DUNE | Bottles | ceramic-coated bottle | $259 | `products/item.html?id=dune` |
| RIPPLE | Bottles | ombre bottle | $169 | `products/item.html?id=ripple` |
| VOLTA | Bottles | chrome-cap flask | $209 | `products/item.html?id=volta` |
| QUILL | Bottles | slim copper-cap bottle | $239 | `products/item.html?id=quill` |
| TOTO | Bottles | kids straw bottle | $124 | `products/item.html?id=toto` |
| ORBIT | Bottles | wide-mouth bottle | $269 | `products/item.html?id=orbit` |
| STOKE | Tumblers & travel mugs | handle tumbler | $49 | `products/item.html?id=stoke` |
| KUPPA | Tumblers & travel mugs | ceramic-coated travel mug | $42 | `products/item.html?id=kuppa` |
| CAIRN | Tumblers & travel mugs | 30 oz straw tumbler | $59 | `products/item.html?id=cairn` |
| DAYO | Tumblers & travel mugs | slide-lock coffee mug | $38 | `products/item.html?id=dayo` |
| LUMEN | Tumblers & travel mugs | espresso travel mug | $45 | `products/item.html?id=lumen` |
| TROVE | Tumblers & travel mugs | 40 oz quencher tumbler | $69 | `products/item.html?id=trove` |
| PIPPA | Tumblers & travel mugs | mini coffee tumbler | $35 | `products/item.html?id=pippa` |
| VENTO | Tumblers & travel mugs | boot tumbler | $54 | `products/item.html?id=vento` |
| BASALT | Tumblers & travel mugs | stemless tumbler | $39 | `products/item.html?id=basalt` |
| SUMMIT | Tumblers & travel mugs | flip-top travel mug | $52 | `products/item.html?id=summit` |
| PEBBO | Kids' sippy & lunch bottles | soft-spout sippy cup | $29 | `products/item.html?id=pebbo` |
| NIBBLE | Kids' sippy & lunch bottles | lunch bottle with straw | $32 | `products/item.html?id=nibble` |
| WADDLE | Kids' sippy & lunch bottles | flip-straw kids bottle | $28 | `products/item.html?id=waddle` |
| KIKO | Kids' sippy & lunch bottles | boot spout kids bottle | $34 | `products/item.html?id=kiko` |
| BLOOP | Kids' sippy & lunch bottles | pastel flip-straw bottle | $30 | `products/item.html?id=bloop` |
| ZUZU | Kids' sippy & lunch bottles | weighted-straw toddler cup | $26 | `products/item.html?id=zuzu` |
| TIKO | Kids' sippy & lunch bottles | loop-cap kids bottle | $33 | `products/item.html?id=tiko` |
| MIMSY | Kids' sippy & lunch bottles | silicone sleeve sippy bottle | $27 | `products/item.html?id=mimsy` |
| ROO | Kids' sippy & lunch bottles | lunchbox-friendly kids bottle | $36 | `products/item.html?id=roo` |
| FENN | Kids' sippy & lunch bottles | flip-straw kids insulated bottle | $31 | `products/item.html?id=fenn` |
| CLARIO | Filter bottles | steel filter bottle | $52 | `products/item.html?id=clario` |
| RILL | Filter bottles | frosted filter bottle | $34 | `products/item.html?id=rill` |
| SPRY | Filter bottles | soft squeeze filter bottle | $29 | `products/item.html?id=spry` |
| BROOK | Filter bottles | straw filter bottle | $58 | `products/item.html?id=brook` |
| FONTA | Filter bottles | glass filter bottle | $44 | `products/item.html?id=fonta` |
| FILO | Filter bottles | collapsible filter flask | $39 | `products/item.html?id=filo` |
| TREKKA | Filter bottles | trail filter bottle | $55 | `products/item.html?id=trekka` |
| TARN | Filter bottles | slim filter bottle | $49 | `products/item.html?id=tarn` |
| WELLA | Filter bottles | bamboo-lid filter bottle | $56 | `products/item.html?id=wella` |
| LAGUNA | Filter bottles | flip-top filter bottle | $46 | `products/item.html?id=laguna` |
| ELMA | Glass carafes & pitchers | glass carafe | $46 | `products/item.html?id=elma` |
| VESSA | Glass carafes & pitchers | infuser glass pitcher | $64 | `products/item.html?id=vessa` |
| NORI | Glass carafes & pitchers | bedside glass carafe | $42 | `products/item.html?id=nori` |
| POURA | Glass carafes & pitchers | large infuser pitcher | $72 | `products/item.html?id=poura` |
| TILDA | Glass carafes & pitchers | frosted glass carafe | $48 | `products/item.html?id=tilda` |
| OSLA | Glass carafes & pitchers | wide glass jug | $78 | `products/item.html?id=osla` |
| MARLO | Glass carafes & pitchers | glass carafe with infuser rod | $58 | `products/item.html?id=marlo` |
| CORVA | Glass carafes & pitchers | flip-lid glass pitcher | $66 | `products/item.html?id=corva` |
| ALBA | Glass carafes & pitchers | blue glass carafe | $38 | `products/item.html?id=alba` |
| BRIO | Glass carafes & pitchers | large party infuser pitcher | $84 | `products/item.html?id=brio` |
| REEDA | Spare lids & caps | straw lid | $22 | `products/item.html?id=reeda` |
| SPRINT | Spare lids & caps | sport spout cap | $18 | `products/item.html?id=sprint` |
| GULP | Spare lids & caps | chug cap | $24 | `products/item.html?id=gulp` |
| FLIPT | Spare lids & caps | flip-top straw lid | $26 | `products/item.html?id=flipt` |
| LOOPA | Spare lids & caps | loop cap | $17 | `products/item.html?id=loopa` |
| HALO | Spare lids & caps | wide-mouth screw cap | $28 | `products/item.html?id=halo` |
| CREST | Spare lids & caps | handle spout lid | $32 | `products/item.html?id=crest` |
| TWIRL | Spare lids & caps | twist-lock spout lid | $19 | `products/item.html?id=twirl` |
| BREE | Spare lids & caps | kids straw lid | $21 | `products/item.html?id=bree` |
| TUCK | Spare lids & caps | low-profile cork cap | $16 | `products/item.html?id=tuck` |
| REEDY | Straws & cleaning kits | steel straw set | $18 | `products/item.html?id=reedy` |
| SILKA | Straws & cleaning kits | silicone straw set | $14 | `products/item.html?id=silka` |
| CULM | Straws & cleaning kits | bamboo straw set | $12 | `products/item.html?id=culm` |
| GLASSA | Straws & cleaning kits | glass straw set | $22 | `products/item.html?id=glassa` |
| SCRUBA | Straws & cleaning kits | cleaning brush trio | $16 | `products/item.html?id=scruba` |
| FIZZ | Straws & cleaning kits | cleaning tablets | $13 | `products/item.html?id=fizz` |
| WHISKA | Straws & cleaning kits | long bottle brush | $15 | `products/item.html?id=whiska` |
| DRYA | Straws & cleaning kits | bottle drying rack | $29 | `products/item.html?id=drya` |
| PIPA | Straws & cleaning kits | straw cleaning brushes | $12 | `products/item.html?id=pipa` |
| KITTA | Straws & cleaning kits | travel clean kit | $27 | `products/item.html?id=kitta` |
| SLINGA | Carry slings, sleeves & boots | canvas carry sling | $38 | `products/item.html?id=slinga` |
| BOOTO | Carry slings, sleeves & boots | silicone bumper boot | $24 | `products/item.html?id=booto` |
| SLEEVA | Carry slings, sleeves & boots | neoprene insulated sleeve | $32 | `products/item.html?id=sleeva` |
| CROSSA | Carry slings, sleeves & boots | crossbody bottle bag | $45 | `products/item.html?id=crossa` |
| HOLDA | Carry slings, sleeves & boots | leather bottle holder strap | $28 | `products/item.html?id=holda` |
| PADDO | Carry slings, sleeves & boots | padded insulated sleeve | $42 | `products/item.html?id=paddo` |
| NUDGE | Carry slings, sleeves & boots | mini bumper boots (pair) | $22 | `products/item.html?id=nudge` |
| KNITA | Carry slings, sleeves & boots | knitted bottle sleeve | $34 | `products/item.html?id=knita` |
| PEDLA | Carry slings, sleeves & boots | bike cage adapter | $36 | `products/item.html?id=pedla` |
| GRIPPA | Carry slings, sleeves & boots | silicone grip sleeve | $26 | `products/item.html?id=grippa` |
| FRUITA | Flavour & hydration add-ons | glass fruit infuser rod | $24 | `products/item.html?id=fruita` |
| DROPA | Flavour & hydration add-ons | electrolyte drops (lemon) | $18 | `products/item.html?id=dropa` |
| LYTE | Flavour & hydration add-ons | electrolyte powder sticks (berry) | $22 | `products/item.html?id=lyte` |
| ZESTO | Flavour & hydration add-ons | dried citrus infusion slices | $16 | `products/item.html?id=zesto` |
| MINTA | Flavour & hydration add-ons | mint & cucumber infusion sachets | $15 | `products/item.html?id=minta` |
| BERRI | Flavour & hydration add-ons | freeze-dried berry infusion | $19 | `products/item.html?id=berri` |
| SALTA | Flavour & hydration add-ons | electrolyte tablets (lime & sea salt) | $20 | `products/item.html?id=salta` |
| GINGA | Flavour & hydration add-ons | ginger & lime flavour concentrate | $17 | `products/item.html?id=ginga` |
| HIBI | Flavour & hydration add-ons | dried hibiscus infusion | $14 | `products/item.html?id=hibi` |
| TROPA | Flavour & hydration add-ons | electrolyte drops (mango pineapple) | $18 | `products/item.html?id=tropa` |
| COMMUTE SET | Gift sets & bundles | gift set · bottle, sleeve and lid | $259 | `products/item.html?id=commute-set` |
| TRAIL SET | Gift sets & bundles | gift set · large bottle, handle lid and padded sleeve | $259 | `products/item.html?id=trail-set` |
| LITTLE SIPS SET | Gift sets & bundles | gift set · kids bottle, straw lid and boots | $150 | `products/item.html?id=little-sips-set` |
| GLOW SET | Gift sets & bundles | gift set · bottle, infuser rod and straws | $299 | `products/item.html?id=glow-set` |
| TABLE SET | Gift sets & bundles | gift set · two infuser pitchers and dried citrus | $155 | `products/item.html?id=table-set` |
| GYM SET | Gift sets & bundles | gift set · bottle, sport cap and crossbody bag | $179 | `products/item.html?id=gym-set` |
| GIFT SET | Gift sets & bundles | gift set · glass bottle, glass straws and infusion tea | $319 | `products/item.html?id=gift-set` |
| TUMBLER TRIO | Gift sets & bundles | set · three tumblers | $159 | `products/item.html?id=tumbler-trio` |
| BOOST SET | Gift sets & bundles | gift set · bottle, electrolyte tablets and drops | $209 | `products/item.html?id=boost-set` |
| FRESH START SET | Gift sets & bundles | gift set · bottle, cleaning brushes and tablets | $179 | `products/item.html?id=fresh-start-set` |

The home page slider is Framer-rendered from the handover data in `index.html`; the grid under it is built by
`assets/aqua-more.js`. Every card opens the shared page `products/item.html?id=<id>`
(`products/<id>.html` is a tiny redirect to it). The earlier downloaded bottles were removed on 2026-11-18.

## Run locally

```bash
cd aqua-site
cp .env.example .env   # then add your ANTHROPIC_API_KEY
node --env-file-if-exists=.env server.mjs
# open http://localhost:8818
```

## Ask Aqua (AI assistant)

- `server.mjs` serves the site and `POST /api/chat` (AI SDK `streamText` + Claude Haiku, `AQUA_MODEL` overrides).
- `assets/aqua-chat.js` streams replies into a side panel and renders them as OpenUI generative UI.
- The prompt holds one summary line per product; for care, materials, weight, FAQ and other full details the model calls the `getProduct` tool (full records, up to 6 ids).
- `ai/products.json` is the catalog the assistant may sell. `ai/system-prompt.txt` is generated from `ai/library.ts`:
  `../node_modules/.bin/openui generate ai/library.ts --export openuiChatLibrary --prompt-options openuiChatPromptOptions --out ai/system-prompt.txt`
