document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("openCatalogBtn");
  const closeBtn = document.getElementById("closeCatalogBtn");
  const drawer = document.getElementById("catalogDrawer");
  const overlay = document.getElementById("drawerOverlay");
  const drawerLinks = drawer.querySelectorAll("a");

  function openDrawer() {
    drawer.classList.add("active");
    overlay.classList.add("active");
    document.body.classList.add("drawer-open");
    drawer.setAttribute("aria-hidden", "false");
    openBtn.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    drawer.classList.remove("active");
    overlay.classList.remove("active");
    document.body.classList.remove("drawer-open");
    drawer.setAttribute("aria-hidden", "true");
    openBtn.setAttribute("aria-expanded", "false");
  }

  openBtn.addEventListener("click", openDrawer);

  closeBtn.addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("active")) {
      closeDrawer();
    }
  });

  drawerLinks.forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });
});
