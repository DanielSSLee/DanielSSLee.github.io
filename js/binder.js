const CARD_DIR = "assets/cards/";

// Row-major order for a 3-column binder page:
// Col 1 (left):   Bulbasaur -> Ivysaur -> Venusaur ex
// Col 2 (middle): Charizard ex -> Charmeleon -> Charmander
// Col 3 (right):  Squirtle -> Wartortle -> Blastoise ex
const PAGES = [
    {
        title: "Scarlet & Violet 151 — Starter Evolution Wall",
        cards: [
            // Row 1
            { name: "Bulbasaur", set: "Scarlet & Violet 151", num: "Illustration Rare · #166/165", foil: "ir", type: "grass", img: `${CARD_DIR}Bulbasaur.MEW.166.48531.webp` },
            { name: "Charizard ex", set: "Scarlet & Violet 151", num: "Special Illustration Rare · #199/165", foil: "sir", type: "fire", img: `${CARD_DIR}Charizard-ex.MEW.199.49520.webp` },
            { name: "Squirtle", set: "Scarlet & Violet 151", num: "Illustration Rare · #170/165", foil: "ir", type: "water", img: `${CARD_DIR}Squirtle.MEW.170.48533.webp` },

            // Row 2
            { name: "Ivysaur", set: "Scarlet & Violet 151", num: "Illustration Rare · #167/165", foil: "ir", type: "grass", img: `${CARD_DIR}Ivysaur.MEW.167.49498.webp` },
            { name: "Charmeleon", set: "Scarlet & Violet 151", num: "Illustration Rare · #169/165", foil: "ir", type: "fire", img: `${CARD_DIR}Charmeleon.MEW.169.49499.webp` },
            { name: "Wartortle", set: "Scarlet & Violet 151", num: "Illustration Rare · #171/165", foil: "ir", type: "water", img: `${CARD_DIR}Wartortle.MEW.171.49500.webp` },

            // Row 3
            { name: "Venusaur ex", set: "Scarlet & Violet 151", num: "Special Illustration Rare · #198/165", foil: "sir", type: "grass", img: `${CARD_DIR}Venusaur-ex.MEW.198.49519.webp` },
            { name: "Charmander", set: "Scarlet & Violet 151", num: "Illustration Rare · #168/165", foil: "ir", type: "fire", img: `${CARD_DIR}Charmander.MEW.167.48532.webp` },
            { name: "Blastoise ex", set: "Scarlet & Violet 151", num: "Special Illustration Rare · #200/165", foil: "sir", type: "water", img: `${CARD_DIR}Blastoise-ex.MEW.200.49349.webp` }
        ]
    }
];

const binderPage = document.getElementById("binderPage");
const binderPageTitle = document.getElementById("binderPageTitle");
const binderControls = document.getElementById("binderControls");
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

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let currentPage = 0;
let isFlipping = false;
let pulledSlot = null;

function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
}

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

function createHoloController(target, boundsEl, { maxTiltX = 0, maxTiltY = 0, restOpacity = 0 } = {}) {
    const state = {
        px: 0.5,
        py: 0.5,
        op: restOpacity,
        targetPx: 0.5,
        targetPy: 0.5,
        targetOp: restOpacity,
        rafId: null
    };

    function applyStyles() {
        const px = state.px;
        const py = state.py;
        const dx = px - 0.5;
        const dy = py - 0.5;
        const fromCenter = clamp(Math.hypot(dx * 2, dy * 2), 0, 1);

        const bgx = 37 + px * 26;
        const bgy = 33 + py * 34;

        target.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
        target.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);
        target.style.setProperty("--bgx", `${bgx.toFixed(2)}%`);
        target.style.setProperty("--bgy", `${bgy.toFixed(2)}%`);
        target.style.setProperty("--from-center", fromCenter.toFixed(3));
        target.style.setProperty("--from-left", px.toFixed(3));
        target.style.setProperty("--from-top", py.toFixed(3));
        target.style.setProperty("--card-opacity", state.op.toFixed(3));
        target.style.setProperty("--sir-angle", `${(dx * 55).toFixed(2)}deg`);
        target.style.setProperty("--shift", `${maxTiltY > 10 ? 3 : 2}px`);

        if (!prefersReducedMotion && (maxTiltX || maxTiltY)) {
            const rotY = dx * maxTiltY * 2;
            const rotX = -dy * maxTiltX * 2;
            target.style.setProperty("--rx", `${rotX.toFixed(2)}deg`);
            target.style.setProperty("--ry", `${rotY.toFixed(2)}deg`);
            target.style.setProperty("--sx", `${(-dx * 28).toFixed(1)}px`);
            target.style.setProperty("--sy", `${(24 - dy * 22).toFixed(1)}px`);
        }
    }

    function tick() {
        const ease = prefersReducedMotion ? 1 : 0.16;
        state.px += (state.targetPx - state.px) * ease;
        state.py += (state.targetPy - state.py) * ease;
        state.op += (state.targetOp - state.op) * (prefersReducedMotion ? 1 : 0.14);

        applyStyles();

        const settled =
            Math.abs(state.targetPx - state.px) < 0.001 &&
            Math.abs(state.targetPy - state.py) < 0.001 &&
            Math.abs(state.targetOp - state.op) < 0.002;

        if (settled) {
            state.px = state.targetPx;
            state.py = state.targetPy;
            state.op = state.targetOp;
            applyStyles();
            state.rafId = null;
        } else {
            state.rafId = requestAnimationFrame(tick);
        }
    }

    function schedule() {
        if (!state.rafId) state.rafId = requestAnimationFrame(tick);
    }

    function updateFromPointer(e) {
        const rect = boundsEl.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        state.targetPx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
        state.targetPy = clamp((e.clientY - rect.top) / rect.height, 0, 1);
        state.targetOp = 1;
        schedule();
    }

    function reset(immediate = false) {
        state.targetPx = 0.5;
        state.targetPy = 0.5;
        state.targetOp = restOpacity;
        if (immediate) {
            state.px = 0.5;
            state.py = 0.5;
            state.op = restOpacity;
            if (state.rafId) {
                cancelAnimationFrame(state.rafId);
                state.rafId = null;
            }
            applyStyles();
        } else {
            schedule();
        }
    }

    boundsEl.addEventListener("pointerenter", updateFromPointer);
    boundsEl.addEventListener("pointermove", updateFromPointer);
    boundsEl.addEventListener("pointerleave", () => reset(false));
    boundsEl.addEventListener("pointercancel", () => reset(false));

    applyStyles();
    return { reset };
}

const inspectController = inspectCard
    ? createHoloController(inspectCard, inspectCardWrap || inspectCard, {
          maxTiltX: 16,
          maxTiltY: 18,
          restOpacity: 0.45
      })
    : null;

function openInspect(card, slot) {
    if (!inspectOverlay || !inspectCard || !inspectArt) return;
    if (pulledSlot) pulledSlot.classList.remove("is-pulled");
    pulledSlot = slot;
    if (pulledSlot) pulledSlot.classList.add("is-pulled");

    inspectCard.dataset.foil = card.foil || "ir";
    inspectCard.dataset.type = card.type || "";
    if (inspectController) inspectController.reset(true);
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
    if (binderControls) binderControls.hidden = PAGES.length <= 1;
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
        cardEl.dataset.foil = card.foil || "ir";
        cardEl.dataset.type = card.type || "";

        const art = document.createElement("div");
        art.className = "tcg-card-art";
        buildCardArt(art, card);

        const holo = document.createElement("div");
        holo.className = "tcg-card-holo";
        const texture = document.createElement("div");
        texture.className = "tcg-card-texture";
        const sparkle = document.createElement("div");
        sparkle.className = "tcg-card-sparkle";
        const glare = document.createElement("div");
        glare.className = "tcg-card-glare";
        const glare2 = document.createElement("div");
        glare2.className = "tcg-card-glare2";

        cardEl.append(art, holo, texture, sparkle, glare, glare2);
        createHoloController(cardEl, slot, { maxTiltX: 5, maxTiltY: 6, restOpacity: 0 });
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
