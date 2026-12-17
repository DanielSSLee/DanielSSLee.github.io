const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const projectCards = document.querySelectorAll(".project-card");
const allCards = document.querySelectorAll(".card");
const modalPanel = modal ? modal.querySelector(".modal-panel") : null;
const embedWrap = document.getElementById("modalEmbedWrap");
const modalIframe = document.getElementById("modalIframe");
const reloadEmbedBtn = document.getElementById("reloadEmbedBtn");
const expandEmbedBtn = document.getElementById("expandEmbedBtn");

function setEmbedFullscreen(isFullscreen) {
    if (modalPanel) {
        modalPanel.classList.toggle("fullscreen-embed", isFullscreen);
    }
    if (expandEmbedBtn) {
        expandEmbedBtn.textContent = isFullscreen ? "Compact" : "Expand";
        expandEmbedBtn.setAttribute("aria-pressed", String(isFullscreen));
    }
}

// 1. Stagger index + Raycast/Linear cursor-tracking radial spotlight
allCards.forEach((card, index) => {
    card.style.setProperty("--stagger", index);

    card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
});

// 2. Quick-Preview Modal & Hash Sync
function openCardModal(card) {
    document.getElementById("modalTitle").textContent = card.dataset.title;
    document.getElementById("modalTags").textContent = card.dataset.tags;
    document.getElementById("modalSummary").textContent = card.dataset.summary;

    const fullPageLink = document.getElementById("modalFullPageLink");
    fullPageLink.href = card.dataset.page;
    if (card.dataset.page.startsWith("http")) {
        fullPageLink.textContent = "Open in New Tab ↗";
        fullPageLink.target = "_blank";
        fullPageLink.rel = "noopener noreferrer";
    } else {
        fullPageLink.textContent = "Read Full Write-up →";
        fullPageLink.removeAttribute("target");
        fullPageLink.removeAttribute("rel");
    }

    document.getElementById("modalRepoLink").href = card.dataset.repo;

    const bulletsList = document.getElementById("modalBullets");
    bulletsList.innerHTML = "";
    card.dataset.bullets.split("|").forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        bulletsList.appendChild(li);
    });

    const embedUrl = card.dataset.embed;
    if (embedUrl && embedWrap && modalIframe) {
        modalIframe.src = embedUrl;
        embedWrap.hidden = false;
        if (modalPanel) modalPanel.classList.add("has-embed");
        setEmbedFullscreen(true);
    } else if (embedWrap && modalIframe) {
        modalIframe.src = "";
        embedWrap.hidden = true;
        if (modalPanel) modalPanel.classList.remove("has-embed");
        setEmbedFullscreen(false);
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    history.replaceState(null, "", `#${card.dataset.modalId}`);
}

function closeCardModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (modalIframe && embedWrap) {
        modalIframe.src = "";
        embedWrap.hidden = true;
    }
    if (modalPanel) {
        modalPanel.classList.remove("has-embed");
    }
    setEmbedFullscreen(false);
    history.replaceState(null, "", window.location.pathname);
}

if (reloadEmbedBtn && modalIframe) {
    reloadEmbedBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (modalIframe.src) {
            modalIframe.src = modalIframe.src;
        }
    });
}

if (expandEmbedBtn && modalPanel) {
    expandEmbedBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setEmbedFullscreen(!modalPanel.classList.contains("fullscreen-embed"));
    });
}

projectCards.forEach((card) => {
    card.addEventListener("click", () => openCardModal(card));
});

if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeCardModal);
}

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeCardModal();
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
        closeCardModal();
    }
});

// Open modal directly if loaded with a matching hash (e.g., /#cmms)
window.addEventListener("DOMContentLoaded", () => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
        const targetCard = document.querySelector(`[data-modal-id="${hash}"]`);
        if (targetCard) openCardModal(targetCard);
    }
});

// 3. Tactile Copy Email Button
const copyBtn = document.getElementById("copyEmailBtn");
if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
        await navigator.clipboard.writeText(copyBtn.dataset.email);
        const original = copyBtn.textContent;
        copyBtn.textContent = "Copied ✓";
        setTimeout(() => {
            copyBtn.textContent = original;
        }, 1800);
    });
}

// 4. Interactive Mouse Shape Comparator
const mouseLabCard = document.querySelector(".mouse-lab-card");
if (mouseLabCard) {
    const chips = mouseLabCard.querySelectorAll(".mouse-chip[data-mouse-toggle]");
    const specItems = mouseLabCard.querySelectorAll(".mouse-spec-item[data-mouse-spec]");
    const activeMice = new Set(["x2f", "achilles", "beastx"]);

    function syncMouseComparator() {
        chips.forEach((chip) => {
            const id = chip.dataset.mouseToggle;
            const isActive = activeMice.has(id);
            chip.classList.toggle("active", isActive);
            chip.setAttribute("aria-pressed", String(isActive));
        });

        mouseLabCard.querySelectorAll(".mouse-shape[data-mouse]").forEach((shape) => {
            shape.classList.toggle("is-hidden", !activeMice.has(shape.dataset.mouse));
        });

        specItems.forEach((item) => {
            item.classList.toggle("is-dimmed", !activeMice.has(item.dataset.mouseSpec));
        });

        if (mouseLabCard.dataset.highlight && !activeMice.has(mouseLabCard.dataset.highlight)) {
            delete mouseLabCard.dataset.highlight;
        }
    }

    chips.forEach((chip) => {
        const id = chip.dataset.mouseToggle;
        chip.addEventListener("click", () => {
            if (activeMice.has(id) && activeMice.size === 1) return;
            if (activeMice.has(id)) {
                activeMice.delete(id);
            } else {
                activeMice.add(id);
            }
            syncMouseComparator();
        });

        const setHighlight = () => {
            if (activeMice.has(id)) mouseLabCard.dataset.highlight = id;
        };
        const clearHighlight = () => {
            if (mouseLabCard.dataset.highlight === id) delete mouseLabCard.dataset.highlight;
        };
        chip.addEventListener("pointerenter", setHighlight);
        chip.addEventListener("focus", setHighlight);
        chip.addEventListener("pointerleave", clearHighlight);
        chip.addEventListener("blur", clearHighlight);
    });

    specItems.forEach((item) => {
        const id = item.dataset.mouseSpec;
        item.addEventListener("pointerenter", () => {
            if (activeMice.has(id)) mouseLabCard.dataset.highlight = id;
        });
        item.addEventListener("pointerleave", () => {
            if (mouseLabCard.dataset.highlight === id) delete mouseLabCard.dataset.highlight;
        });
    });
}