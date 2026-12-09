document.addEventListener("DOMContentLoaded", function () {
    var modal = document.getElementById("storyModal");
    if (!modal) return;

    var modalImage = document.getElementById("modalImage");
    var modalTag = document.getElementById("modalTag");
    var modalTitle = document.getElementById("modalTitle");
    var modalText = document.getElementById("modalText");
    var modalMeta = document.getElementById("modalMeta");
    var modalSource = document.getElementById("modalSource");
    var closeButton = document.getElementById("closeModal");

    function closeModal() {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    function openModal(card) {
        var data = card.dataset;
        var image = data.image || card.querySelector("img")?.getAttribute("src") || "";

        modalImage.src = image;
        modalImage.alt = data.title || card.querySelector("h2, h3")?.textContent || "";
        modalTag.textContent = data.category || "";
        modalTitle.textContent = data.title || card.querySelector("h2, h3")?.textContent || "";
        modalText.textContent = data.summary || "";
        modalMeta.textContent = data.meta || "";
        modalSource.href = data.url || "#";

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeButton.focus();
    }

    document.querySelectorAll("[data-story]").forEach(function (card) {
        card.addEventListener("click", function () {
            openModal(card);
        });
        card.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openModal(card);
            }
        });
    });

    closeButton.addEventListener("click", closeModal);
    modal.addEventListener("click", function (event) {
        if (event.target === modal) closeModal();
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
});
