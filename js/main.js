const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const projectCards = document.querySelectorAll(".project-card");
const allCards = document.querySelectorAll(".card");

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
    document.getElementById("modalFullPageLink").href = card.dataset.page;
    document.getElementById("modalRepoLink").href = card.dataset.repo;

    const bulletsList = document.getElementById("modalBullets");
    bulletsList.innerHTML = "";
    card.dataset.bullets.split("|").forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        bulletsList.appendChild(li);
    });

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    history.replaceState(null, "", `#${card.dataset.modalId}`);
}

function closeCardModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    history.replaceState(null, "", window.location.pathname);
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