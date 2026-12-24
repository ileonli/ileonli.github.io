import { bindTabs } from "./tabs.js";

export function bindWorkflow(list, panel, stages) {
  const tabs = stages.map((stage, index) => {
    const item = document.createElement("li");
    item.setAttribute("role", "presentation");
    const tab = document.createElement("button");
    tab.type = "button";
    tab.id = list.id + "-" + index;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panel.id);
    const name = document.createElement("strong");
    name.textContent = stage.name;
    const out = document.createElement("span");
    out.className = "ui-caption";
    out.textContent = stage.out;
    tab.append(name, out);
    item.append(tab);
    list.append(item);
    return tab;
  });

  bindTabs(list, tab => {
    const index = tabs.indexOf(tab);
    const stage = stages[index];
    panel.setAttribute("aria-labelledby", tab.id);
    panel.querySelector("h2").textContent = stage.name;
    panel.querySelector(".ui-caption").textContent = stage.en || "";
    const phase = stage.phase === stage.name ? "" : stage.phase + " · ";
    panel.querySelector(".ui-badge").textContent = phase + (index + 1) + " / " + stages.length;
    panel.querySelector("p").textContent = stage.desc;
    panel.querySelector("[data-input]").textContent = stage.input;
    panel.querySelector("[data-output]").textContent = stage.output;
    panel.querySelector("ul").replaceChildren(...stage.points.map(text => {
      const point = document.createElement("li");
      point.textContent = text;
      return point;
    }));
  });
}
