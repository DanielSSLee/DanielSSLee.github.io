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

const binderPage = document.getElementById("binderPage");
const binderPageTitle = document.getElementById("binderPageTitle");
const pageIndicator = document.getElementById("pageIndicator");
const prevPageBtn = document.getElementById("prevPageBtn");
const nextPageBtn = document.getElementById("nextPageBtn");

const inspectOverlay = document.getElementById("inspectOverlay");
const inspectBackdrop = document.getElementById("inspectBackdrop");
const inspectCardWrap = document.getElementById("inspectCardWrap");
const inspectCard = document.getElementById("inspectCard");
const inspectArt = document.getElementById("inspectArt");
const inspectSet = document.getElementById("inspectSet");
const inspectName = document.getElementById("inspectName");
const inspectRarity = document.getElementById("inspectRarity");
const closeInspectBtn = document.getElementById("closeInspectBtn");

let currentPage = 0;
let isFlipping = false;
let pulledSlot = null;

function buildCardArt(container, card) {
    container.innerHTML = "";

    const renderPlaceholder = () => {
        container.innerHTML = "";
        const top = document.createElement("div");
        top.className = "tcg-card-placeholder-top";
        const tag = document.createElement("span");
        tag.className = "tcg-set-tag";
        tag.textContent = card.set;
        top.appendChild(tag);

        const bottom = document.createElement("div");
        bottom.className = "tcg-card-placeholder-bottom";
        const name = document.createElement("div");
        name.className = "tcg-card-name";
        name.textContent = card.name;
        const num = document.createElement("span");
        num.className = "tcg-card-num";
        num.textContent = card.num;
        bottom.appendChild(name);
        bottom.appendChild(num);

        container.appendChild(top);
        container.appendChild(bottom);
    };

    if (card.img) {
        const img = document.createElement("img");
        img.src = card.img;
        img.alt = `${card.name} — ${card.set}`;
        img.loading = "lazy";
        img.addEventListener("error", renderPlaceholder, { once: true });
        container.appendChild(img);
    } else {
        renderPlaceholder();
    }
}

function attachHoloPointer(target, boundsEl = target, withTilt = false) {
    boundsEl.addEventListener("pointermove", (e) => {
        const rect = boundsEl.getBoundingClientRect();
        const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        target.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        target.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        if (withTilt) {
            const rotY = (px - 0.5) * 26;
            const rotX = (0.5 - py) * 22;
            target.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        }
    });

    boundsEl.addEventListener("pointerleave", () => {
        target.style.setProperty("--mx", "50%");
        target.style.setProperty("--my", "50%");
        if (withTilt) {
            target.style.transform = "rotateX(0deg) rotateY(0deg)";
        }
    });
}

function openInspect(card, slot) {
    if (!inspectOverlay || !inspectCard || !inspectArt) return;
    if (pulledSlot) pulledSlot.classList.remove("is-pulled");
    pulledSlot = slot;
    if (pulledSlot) pulledSlot.classList.add("is-pulled");

    inspectCard.dataset.foil = card.foil || "sir";
    inspectCard.style.setProperty("--mx", "50%");
    inspectCard.style.setProperty("--my", "50%");
    inspectCard.style.transform = "rotateX(0deg) rotateY(0deg)";
    buildCardArt(inspectArt, card);

    if (inspectSet) inspectSet.textContent = card.set;
    if (inspectName) inspectName.textContent = card.name;
    if (inspectRarity) inspectRarity.textContent = card.num;

    inspectOverlay.classList.add("open");
    inspectOverlay.setAttribute("aria-hidden", "false");
}

function closeInspect() {
    if (!inspectOverlay) return;
    inspectOverlay.classList.remove("open");
    inspectOverlay.setAttribute("aria-hidden", "true");
    if (pulledSlot) {
        pulledSlot.classList.remove("is-pulled");
        pulledSlot = null;
    }
}

function renderPage(index) {
    const page = PAGES[index];
    if (!page || !binderPage) return;

    if (binderPageTitle) binderPageTitle.textContent = page.title;
    if (pageIndicator) pageIndicator.textContent = `${index + 1} / ${PAGES.length}`;
    if (prevPageBtn) prevPageBtn.disabled = index === 0;
    if (nextPageBtn) nextPageBtn.disabled = index === PAGES.length - 1;

    binderPage.innerHTML = "";
    pulledSlot = null;

    page.cards.forEach((card) => {
        const slot = document.createElement("div");
        slot.className = "binder-slot";
        slot.tabIndex = 0;
        slot.setAttribute("role", "button");
        slot.setAttribute("aria-label", `Inspect ${card.name} (${card.set})`);

        const cardEl = document.createElement("div");
        cardEl.className = "tcg-card";
        cardEl.dataset.foil = card.foil || "sir";

        const art = document.createElement("div");
        art.className = "tcg-card-art";
        buildCardArt(art, card);

        const holo = document.createElement("div");
        holo.className = "tcg-card-holo";
        const texture = document.createElement("div");
        texture.className = "tcg-card-texture";
        const glare = document.createElement("div");
        glare.className = "tcg-card-glare";

        cardEl.append(art, holo, texture, glare);
        attachHoloPointer(cardEl, slot, false);
        slot.appendChild(cardEl);

        const handleOpen = () => openInspect(card, slot);
        slot.addEventListener("click", handleOpen);
        slot.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleOpen();
            }
        });

        binderPage.appendChild(slot);
    });
}

function flipToPage(nextIndex) {
    if (isFlipping || nextIndex < 0 || nextIndex >= PAGES.length || nextIndex === currentPage) return;
    if (inspectOverlay && inspectOverlay.classList.contains("open")) closeInspect();
    isFlipping = true;

    const goingForward = nextIndex > currentPage;
    binderPage.classList.add(goingForward ? "flipping-out" : "flipping-in");

    setTimeout(() => {
        currentPage = nextIndex;
        renderPage(currentPage);
        binderPage.classList.remove("flipping-out", "flipping-in");
        binderPage.classList.add(goingForward ? "flipping-in" : "flipping-out");
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                binderPage.classList.remove("flipping-in", "flipping-out");
                setTimeout(() => {
                    isFlipping = false;
                }, 260);
            });
        });
    }, 180);
}

if (prevPageBtn) prevPageBtn.addEventListener("click", () => flipToPage(currentPage - 1));
if (nextPageBtn) nextPageBtn.addEventListener("click", () => flipToPage(currentPage + 1));
if (closeInspectBtn) closeInspectBtn.addEventListener("click", closeInspect);
if (inspectBackdrop) inspectBackdrop.addEventListener("click", closeInspect);
if (inspectCard) attachHoloPointer(inspectCard, inspectCardWrap || inspectCard, true);

document.addEventListener("keydown", (e) => {
    const isInspectOpen = inspectOverlay && inspectOverlay.classList.contains("open");
    if (e.key === "Escape" && isInspectOpen) {
        closeInspect();
    } else if (!isInspectOpen && e.key === "ArrowLeft") {
        flipToPage(currentPage - 1);
    } else if (!isInspectOpen && e.key === "ArrowRight") {
        flipToPage(currentPage + 1);
    }
});

renderPage(currentPage);