const CARD_DIR = "assets/cards/";

const PAGES = [
    {
        title: "Page 1 — Mega Evolution Grails",
        cards: [
            { name: "Mega Charizard X ex", set: "Phantasmal Flames", num: "SIR · #125/094", foil: "sir", img: `${CARD_DIR}Mega-Charizard-X-ex.PFL.125.59730.webp` },
            { name: "Mega Gardevoir ex", set: "Mega Evolution Base", num: "SIR · #178", foil: "sir", img: `${CARD_DIR}Mega-Gardevoir-ex.MEG.178.59436.webp` },
            { name: "Mega Lucario ex", set: "Mega Evolution Base", num: "SIR · #179", foil: "sir", img: `${CARD_DIR}Mega-Lucario-ex.MEG.179.59437.webp` },
            { name: "Mega Darkrai ex", set: "Pitch Black", num: "SIR", foil: "dark", img: "" },
            { name: "Mega Charizard X", set: "Phantasmal Flames", num: "Gold · #130/094", foil: "gold", img: `${CARD_DIR}Mega-Charizard-X-ex.PFL.130.59735.webp` },
            { name: "Mega Charizard Y", set: "Ascended Heroes", num: "Gold · #294", foil: "gold", img: `${CARD_DIR}Mega-Charizard-Y-ex.ASC.294.60561.webp` },
            { name: "Mega Dragonite", set: "Mega Evolution", num: "Gold Hyper Rare", foil: "gold", img: "" },
            { name: "Mega Lucario ex", set: "Mega Evolution", num: "Gold · #188", foil: "gold", img: `${CARD_DIR}Mega-Lucario-ex.MEG.188.59446.webp` },
            { name: "Mega Gardevoir ex", set: "Mega Evolution", num: "Gold · #187", foil: "gold", img: `${CARD_DIR}Mega-Gardevoir-ex.MEG.187.59445.webp` }
        ]
    },
    {
        title: "Page 2 — Prismatic Evolutions God Pack",
        cards: [
            { name: "Leafeon ex", set: "Prismatic Evolutions", num: "SIR · #144/131", foil: "sir", img: `${CARD_DIR}Leafeon-ex.PRE.144.55701.webp` },
            { name: "Flareon ex", set: "Prismatic Evolutions", num: "SIR · #146/131", foil: "sir", img: `${CARD_DIR}Flareon-ex.PRE.146.55702.webp` },
            { name: "Vaporeon ex", set: "Prismatic Evolutions", num: "SIR · #149/131", foil: "sir", img: `${CARD_DIR}Vaporeon-ex.PRE.149.55704.webp` },
            { name: "Glaceon ex", set: "Prismatic Evolutions", num: "SIR · #150/131", foil: "sir", img: `${CARD_DIR}Glaceon-ex.PRE.150.55705.webp` },
            { name: "Jolteon ex", set: "Prismatic Evolutions", num: "SIR · #153/131", foil: "sir", img: `${CARD_DIR}Jolteon-ex.PRE.153.55511.webp` },
            { name: "Espeon ex", set: "Prismatic Evolutions", num: "SIR · #155/131", foil: "sir", img: `${CARD_DIR}Espeon-ex.PRE.155.55453.webp` },
            { name: "Sylveon ex", set: "Prismatic Evolutions", num: "SIR · #156/131", foil: "sir", img: `${CARD_DIR}Sylveon-ex.PRE.156.55707.webp` },
            { name: "Umbreon ex", set: "Prismatic Evolutions", num: "SIR · #161/131", foil: "dark", img: `${CARD_DIR}Umbreon-ex.PRE.161.55456.webp` },
            { name: "Eevee ex", set: "Prismatic Evolutions", num: "SIR · #167/131", foil: "sir", img: `${CARD_DIR}Eevee-ex.PRE.167.55714.webp` }
        ]
    },
    {
        title: "Page 3 — Scarlet & Violet 151 Starters",
        cards: [
            { name: "Bulbasaur", set: "Scarlet & Violet 151", num: "IR · #166/165", foil: "sir", img: `${CARD_DIR}Bulbasaur.MEW.166.48531.webp` },
            { name: "Ivysaur", set: "Scarlet & Violet 151", num: "IR · #167/165", foil: "sir", img: `${CARD_DIR}Ivysaur.MEW.167.49498.webp` },
            { name: "Venusaur ex", set: "Scarlet & Violet 151", num: "SIR · #198/165", foil: "sir", img: `${CARD_DIR}Venusaur-ex.MEW.198.49519.webp` },
            { name: "Charmander", set: "Scarlet & Violet 151", num: "IR · #168/165", foil: "sir", img: `${CARD_DIR}Charmander.MEW.167.48532.webp` },
            { name: "Charmeleon", set: "Scarlet & Violet 151", num: "IR · #169/165", foil: "sir", img: `${CARD_DIR}Charmeleon.MEW.169.49499.webp` },
            { name: "Charizard ex", set: "Scarlet & Violet 151", num: "SIR · #199/165", foil: "sir", img: `${CARD_DIR}Charizard-ex.MEW.199.49520.webp` },
            { name: "Squirtle", set: "Scarlet & Violet 151", num: "IR · #170/165", foil: "sir", img: `${CARD_DIR}Squirtle.MEW.170.48533.webp` },
            { name: "Wartortle", set: "Scarlet & Violet 151", num: "IR · #171/165", foil: "sir", img: `${CARD_DIR}Wartortle.MEW.171.49500.webp` },
            { name: "Blastoise ex", set: "Scarlet & Violet 151", num: "SIR · #200/165", foil: "sir", img: `${CARD_DIR}Blastoise-ex.MEW.200.49349.webp` }
        ]
    },
    {
        title: "Page 4 — Ascended Heroes Pikachu ex Wall",
        cards: Array.from({ length: 9 }, (_, i) => ({
            name: "Pikachu ex",
            set: "Ascended Heroes",
            num: `SIR · #276/217 (${i + 1}/9)`,
            foil: "sir",
            img: `${CARD_DIR}Pikachu-ex.ASC.276.60547.webp`
        }))
    }
];