/** Adapt the native condition editor inside the scheduler. */
type ConditionElement = HTMLElement & {
  condition?: { condition?: string; options?: Record<string, unknown> };
};

const editorElements = [
  "ha-selector", "ha-selector-condition", "ha-automation-condition",
  "ha-automation-condition-row", "ha-automation-condition-editor",
  "ha-automation-condition-platform", "ha-automation-condition-summary",
  "ha-automation-condition-and", "ha-automation-condition-or",
  "ha-automation-condition-not", "ha-selector-select",
].join(",");

function addStyle(root: ShadowRoot, css: string): void {
  if (root.querySelector("style[data-curve-scheduler]")) return;
  const style = document.createElement("style");
  style.dataset.curveScheduler = "";
  style.textContent = css;
  root.append(style);
}

const weekdays = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const months = Array.from({ length: 12 }, (_, index) => String(index + 1));

function dateLabel(value: string, locale: string, isWeekday: boolean, format: "short" | "long"): string {
  const index = isWeekday ? weekdays.indexOf(value) : Number(value) - 1;
  if (!Number.isInteger(index) || index < 0 || index >= (isWeekday ? 7 : 12)) return "";
  const label = new Intl.DateTimeFormat(locale, {
    ...(isWeekday ? { weekday: format } : { month: format }),
    timeZone: "UTC",
  }).format(isWeekday ? new Date(Date.UTC(2024, 0, index + 1)) : new Date(Date.UTC(2024, index, 1)));
  return label.charAt(0).toLocaleUpperCase(locale) + label.slice(1);
}

function dateSummary(condition: NonNullable<ConditionElement["condition"]>, locale: string): string {
  const isWeekday = condition.condition === "curve_scheduler.weekday";
  const values = condition.options?.[isWeekday ? "days" : "months"];
  return Array.isArray(values)
    ? (isWeekday ? weekdays : months)
      .filter(value => values.includes(value))
      .map(value => dateLabel(value, locale, isWeekday, "short"))
      .join(", ")
    : "";
}

export function adaptDateConditions(root: HTMLElement | ShadowRoot, language: () => string) {
  let frame = 0;
  let stopped = false;
  const waiting = new Set<string>();
  const observer = new MutationObserver(refresh);

  function visit(parent: HTMLElement | ShadowRoot, isDate = false): void {
    observer.observe(parent, { childList: true, subtree: true });
    for (const element of parent.querySelectorAll<ConditionElement>(editorElements)) {
      const shadow = element.shadowRoot;
      if (!shadow) {
        const tag = element.localName;
        if (!customElements.get(tag) && !waiting.has(tag)) {
          waiting.add(tag);
          void customElements.whenDefined(tag).then(refresh);
        }
        continue;
      }
      const condition = element.condition;
      const date = condition
        ? condition.condition === "curve_scheduler.weekday" || condition.condition === "curve_scheduler.month"
        : isDate;
      if (date && element.localName === "ha-automation-condition-platform") {
        addStyle(shadow, ":host .description { display: none; }");
      }
      if (date && element.localName === "ha-selector-select") {
        addStyle(shadow, `
          .checkbox-list { display: flex; flex-wrap: wrap; column-gap: var(--ha-space-4, 16px); }
          .checkbox-list ha-checkbox { flex: 0 0 auto; white-space: nowrap; }
        `);
        // A newly opened HA selector can render before its translations arrive.
        for (const checkbox of shadow.querySelectorAll<HTMLElement & { value?: string }>(".checkbox-list ha-checkbox")) {
          const value = checkbox.value;
          if (!value) continue;
          for (const node of checkbox.childNodes) {
            if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim() === value) {
              node.textContent = dateLabel(value, language(), weekdays.includes(value), "long") || value;
            }
          }
        }
      }
      if (element.localName === "ha-automation-condition-summary" && condition) {
        const heading = shadow.querySelector("h3");
        const existing = heading?.querySelector<HTMLElement>("small[data-curve-scheduler]");
        const text = date ? dateSummary(condition, language()) : "";
        if (!text) {
          existing?.remove();
        } else if (heading) {
          const summary = existing ?? document.createElement("small");
          if (summary.textContent !== text) summary.textContent = text;
          if (!existing) {
            summary.dataset.curveScheduler = "";
            summary.style.color = "var(--secondary-text-color)";
            summary.style.fontWeight = "normal";
            heading.append(summary);
          }
        }
      }
      visit(shadow, date);
    }
  }

  function refresh(): void {
    if (stopped || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      observer.disconnect();
      visit(root);
    });
  }

  refresh();
  return {
    refresh,
    stop() {
      stopped = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
    },
  };
}
