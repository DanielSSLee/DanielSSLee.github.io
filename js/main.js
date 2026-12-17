const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const projectCards = document.querySelectorAll(".project-card");
const allCards = document.querySelectorAll(".card");
const modalPanel = modal ? modal.querySelector(".modal-panel") : null;
const embedWrap = document.getElementById("modalEmbedWrap");
const modalIframe = document.getElementById("modalIframe");
const reloadEmbedBtn = document.getElementById("reloadEmbedBtn");
const expandEmbedBtn = document.getElementById("expandEmbedBtn");

function resetEmbedExpandState() {
    if (modalPanel) {
        modalPanel.classList.remove("fullscreen-embed");
    }
    if (expandEmbedBtn) {
        expandEmbedBtn.textContent = "Expand";
        expandEmbedBtn.setAttribute("aria-pressed", "false");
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

    resetEmbedExpandState();

    const embedUrl = card.dataset.embed;
    if (embedUrl && embedWrap && modalIframe) {
        modalIframe.src = embedUrl;
        embedWrap.hidden = false;
        if (modalPanel) modalPanel.classList.add("has-embed");
    } else if (embedWrap && modalIframe) {
        modalIframe.src = "";
        embedWrap.hidden = true;
        if (modalPanel) modalPanel.classList.remove("has-embed");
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
    resetEmbedExpandState();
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
        const isFullscreen = modalPanel.classList.toggle("fullscreen-embed");
        expandEmbedBtn.textContent = isFullscreen ? "Compact" : "Expand";
        expandEmbedBtn.setAttribute("aria-pressed", String(isFullscreen));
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