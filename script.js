const header = document.querySelector("header");

if (header) {
  let lastScrollY = window.scrollY;
  const scrollThreshold = 8;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;
    const difference = currentScrollY - lastScrollY;

    // Keep the navigation visible near the top of the page.
    if (currentScrollY <= 80) {
      header.classList.remove("hidden");
    } else if (Math.abs(difference) >= scrollThreshold) {
      header.classList.toggle("hidden", difference > 0);
      lastScrollY = currentScrollY;
    }
  }, { passive: true });
}
