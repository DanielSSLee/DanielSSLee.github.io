const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const cards = document.querySelectorAll(".project-card");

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

cards.forEach((card) => {
    card.addEventListener("click", () => openCardModal(card));
});

closeModalBtn.addEventListener("click", closeCardModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeCardModal();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeCardModal();
});

// Support direct hash links (e.g., DanielSSLee.github.io/#cmms)
window.addEventListener("DOMContentLoaded", () => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
        const targetCard = document.querySelector(`[data-modal-id="${hash}"]`);
        if (targetCard) openCardModal(targetCard);
    }
});

// Copy email button
const copyBtn = document.getElementById("copyEmailBtn");
if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
        await navigator.clipboard.writeText(copyBtn.dataset.email);
        const original = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(() => (copyBtn.textContent = original), 1800);
    });
}