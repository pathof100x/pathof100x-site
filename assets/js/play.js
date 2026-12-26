/* Test yourself: switch between the games. The address keeps the game, so a link can open one directly. */
(() => {
  const tabs = [...document.querySelectorAll("[data-game]")], panels = [...document.querySelectorAll("[data-panel]")];
  const show = (id) => { if (!tabs.some((t) => t.dataset.game === id)) id = tabs[0].dataset.game; tabs.forEach((t) => t.setAttribute("aria-pressed", t.dataset.game === id)); panels.forEach((p) => { p.hidden = p.dataset.panel !== id; }); document.dispatchEvent(new CustomEvent("game", { detail: id })); };
  tabs.forEach((t) => { t.onclick = () => { history.replaceState(null, "", "#" + t.dataset.game); show(t.dataset.game); }; });
  addEventListener("hashchange", () => show(location.hash.slice(1))); show(location.hash.slice(1));
})();
