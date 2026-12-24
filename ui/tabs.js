export function bindTabs(list, onSelect) {
  const tabs = [...list.querySelectorAll("[role=tab]")];

  function select(active) {
    for (const tab of tabs) {
      tab.tabIndex = tab === active ? 0 : -1;
      tab.setAttribute("aria-selected", String(tab === active));
    }
    onSelect(active);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", event => {
      let next;
      switch (event.key) {
        case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
        case "ArrowRight": next = (index + 1) % tabs.length; break;
        case "ArrowUp":
        case "ArrowDown":
          if (!list.classList.contains("ui-workflow")) return;
          next = (index + (event.key === "ArrowUp" ? -1 : 1) + tabs.length) % tabs.length;
          break;
        case "Home": next = 0; break;
        case "End": next = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      select(tabs[next]);
      tabs[next].focus();
    });
  });

  select(list.querySelector("[aria-selected=true]") || tabs[0]);
}
