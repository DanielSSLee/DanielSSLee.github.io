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
    document.getElementById("modalTitle").textContent = card.dataset.title || "";
    document.getElementById("modalTags").textContent = card.dataset.tags || "";
    document.getElementById("modalSummary").textContent = card.dataset.summary || "";

    const fullPageLink = document.getElementById("modalFullPageLink");
    if (card.dataset.page) {
        fullPageLink.hidden = false;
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
    } else {
        fullPageLink.hidden = true;
        fullPageLink.removeAttribute("href");
    }

    const repoLink = document.getElementById("modalRepoLink");
    if (card.dataset.repo) {
        repoLink.hidden = false;
        repoLink.href = card.dataset.repo;
    } else {
        repoLink.hidden = true;
        repoLink.removeAttribute("href");
    }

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

// 4. Graceful image fallback for mouse showcase photos
document.querySelectorAll(".mouse-photo").forEach((img) => {
    const markMissing = () => {
        const wrap = img.closest(".mouse-photo-wrap");
        if (wrap) wrap.classList.add("photo-missing");
    };
    img.addEventListener("error", markMissing);
    if (img.complete && img.naturalWidth === 0) markMissing();
});

// 5. Full Mouse Collection Modal
const mouseCollectionModal = document.getElementById("mouseCollectionModal");
const openMouseCollectionBtn = document.getElementById("openMouseCollectionBtn");
const closeMouseCollectionBtn = document.getElementById("closeMouseCollectionBtn");

function openMouseCollection() {
    if (!mouseCollectionModal) return;
    mouseCollectionModal.classList.add("open");
    mouseCollectionModal.setAttribute("aria-hidden", "false");
}

function closeMouseCollection() {
    if (!mouseCollectionModal) return;
    mouseCollectionModal.classList.remove("open");
    mouseCollectionModal.setAttribute("aria-hidden", "true");
}

if (openMouseCollectionBtn) {
    openMouseCollectionBtn.addEventListener("click", openMouseCollection);
}

if (closeMouseCollectionBtn) {
    closeMouseCollectionBtn.addEventListener("click", closeMouseCollection);
}

if (mouseCollectionModal) {
    mouseCollectionModal.addEventListener("click", (e) => {
        if (e.target === mouseCollectionModal) closeMouseCollection();
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mouseCollectionModal && mouseCollectionModal.classList.contains("open")) {
        closeMouseCollection();
    }
});

// 6. Projects Page Category Filter
const filterBtns = document.querySelectorAll(".filter-btn[data-project-filter]");
const projectEntries = document.querySelectorAll(".project-entry[data-category]");
if (filterBtns.length && projectEntries.length) {
    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.projectFilter;
            filterBtns.forEach((other) => {
                const isActive = other === btn;
                other.classList.toggle("active", isActive);
                other.setAttribute("aria-pressed", String(isActive));
            });
            projectEntries.forEach((entry) => {
                const match = filter === "all" || entry.dataset.category === filter;
                entry.hidden = !match;
            });
        });
    });
}