// 区间、游标共用从 0 到 max 的刻度。
const percent = (value, max) => value / max * 100 + "%";

export function setRange(bar, start, end, max) {
  bar.style.setProperty("--start", percent(start, max));
  bar.style.setProperty("--duration", percent(end - start, max));
}

export function setCursor(timeline, value, max) {
  timeline.style.setProperty("--cursor", percent(value, max));
}

export function setColumn(column, value, max) {
  column.style.setProperty("--value", percent(value, max));
}

// 圆环的 SVG 路径总长为 100。
export function setDonut(donut, percentage) {
  donut.style.setProperty("--value", percentage);
}

// 权重范围为 0 到 1。颜色仅用于展示，读数仍取原始权重。
export function setHeat(cell, weight) {
  cell.style.setProperty("--heat", 8 + weight * 48 + "%");
}
