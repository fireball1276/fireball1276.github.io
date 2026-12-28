const menu = document.querySelector("#menu");

document.querySelectorAll("#menu .nav-link").forEach((lien) => {
    lien.addEventListener("click", () => {
        if(menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});