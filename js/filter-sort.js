/* =========================================================
   TOYO TOYS — SEARCH + FILTER + SORT
   -----------------------------------------------------------
   Works on any listing page that has:
     - #toyo-search-input   (text search by product name)
     - #toyo-category-select (optional — only on alltoys.html)
     - #toyo-sort-select     (price/name/newest sorting)

   Operates on every element with class "new-arrival-div-2"
   that has a data-id, looking up product info from
   TOYO_CATALOG (products.js). No page reload needed.
========================================================= */

function toyoInitFilterSort() {
  const searchInput = document.getElementById("toyo-search-input");
  const sortSelect = document.getElementById("toyo-sort-select");
  const categorySelect = document.getElementById("toyo-category-select");

  const cards = Array.from(document.querySelectorAll(".new-arrival-div-2[data-id]"));
  if (!cards.length || typeof TOYO_CATALOG === "undefined") return;

  const entries = cards
    .map(card => {
      const wrapper = card.closest('[class*="col-"]') || card.parentElement;
      const product = TOYO_CATALOG.byId(card.getAttribute("data-id"));
      return { card, wrapper, product };
    })
    .filter(e => e.product && e.wrapper);

  function toggleEmptyState(show) {
    let msg = document.getElementById("toyo-no-results");
    if (!msg) {
      msg = document.createElement("div");
      msg.id = "toyo-no-results";
      msg.className = "toyo-no-results";
      msg.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i><p>No toys found. Try a different search or filter.</p>';
      const anchor = document.querySelector(".new-arrival-div-1");
      if (anchor) anchor.insertBefore(msg, anchor.children[1] || null);
    }
    msg.style.display = show ? "block" : "none";
  }

  function applyFilter() {
    const term = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const cat = categorySelect ? categorySelect.value : "all";
    let anyVisible = false;

    entries.forEach(e => {
      const matchesSearch = !term || e.product.name.toLowerCase().includes(term);
      const matchesCategory = cat === "all" || e.product.category === cat;
      const visible = matchesSearch && matchesCategory;
      e.wrapper.style.display = visible ? "" : "none";
      if (visible) anyVisible = true;
    });

    // Collapse any row whose cards are ALL hidden, so filtered-out
    // sections don't leave a big blank gap on the page.
    const rows = new Set(entries.map(e => e.wrapper.parentElement));
    rows.forEach(row => {
      const rowHasVisibleCard = Array.from(row.children).some(
        child => child.style.display !== "none"
      );
      row.style.display = rowHasVisibleCard ? "" : "none";
    });

    toggleEmptyState(!anyVisible);
  }

  function applySort() {
    const mode = sortSelect ? sortSelect.value : "default";
    if (mode === "default") return;

    const rows = new Set(entries.map(e => e.wrapper.parentElement));
    rows.forEach(row => {
      const rowEntries = entries.filter(e => e.wrapper.parentElement === row);
      rowEntries.sort((a, b) => {
        if (mode === "price-asc") return a.product.salePrice - b.product.salePrice;
        if (mode === "price-desc") return b.product.salePrice - a.product.salePrice;
        if (mode === "name-asc") return a.product.name.localeCompare(b.product.name);
        if (mode === "newest") return (b.product.isNew ? 1 : 0) - (a.product.isNew ? 1 : 0);
        return 0;
      });
      rowEntries.forEach(e => row.appendChild(e.wrapper));
    });
  }

  if (searchInput) searchInput.addEventListener("input", applyFilter);
  if (categorySelect) categorySelect.addEventListener("change", applyFilter);
  if (sortSelect) sortSelect.addEventListener("change", applySort);
}

document.addEventListener("DOMContentLoaded", toyoInitFilterSort);