/**
 * <curve-scheduler-card>: the active plan at a glance plus the editor.
 */

import { LitElement, css, html, nothing, type PropertyValues } from "lit";
import {
  addException,
  listInstances,
  setMode,
  subscribeInstance,
  type HomeAssistant,
} from "./api";
import { formatValue } from "./format";
import { languageOf, translator, type Translate, type TranslationKey } from "./i18n";
import { Interpolator, buildTimeline, parseTime, type Point } from "./interpolation";
import { addDays, profileIds, profilePoints, type InstanceData } from "./model";
import { sharedStyles } from "./styles";
import "./curve";
import "./editor";
import "./numeric-editor";
import type { CurveSchedulerEditor } from "./editor";
import type { NumericEditor } from "./numeric-editor";

export interface CurveSchedulerCardConfig {
  type: string;
  entry_id?: string;
  view?: "compact" | "full" | "graph";
  show_edit?: boolean;
  editor_mode?: "hidden" | "button" | "always";
  show_title?: boolean;
  show_summary?: boolean;
  show_reason?: boolean;
  show_input?: boolean;
  show_offset?: boolean;
  show_legend?: boolean;
  show_clear_offset?: boolean;
  show_controls?: boolean;
  allow_edit?: boolean;
  title?: string;
}

export class CurveSchedulerCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _data: { state: true },
    _error: { state: true },
    _editorOpen: { state: true },
    _holidayForm: { state: true },
    _notice: { state: true },
    _tick: { state: true },
  };

  declare hass: HomeAssistant;
  declare _config: CurveSchedulerCardConfig;
  declare _data: InstanceData | null;
  declare _error: string | null;
  declare _editorOpen: boolean;
  declare _holidayForm: { from: string; to: string; profile: string; note: string } | null;
  declare _notice: string | null;
  declare _tick: number;

  private unsubscribe?: Promise<() => Promise<void>>;
  private subscribedEntry?: string;
  private receivedAt = Date.now();
  private timer?: ReturnType<typeof setInterval>;
  private t: Translate = translator("en");
  private language = "en";

  constructor() {
    super();
    this._data = null;
    this._error = null;
    this._editorOpen = false;
    this._holidayForm = null;
    this._notice = null;
    this._tick = 0;
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("curve-scheduler-card-editor");
  }

  static getStubConfig(): Partial<CurveSchedulerCardConfig> {
    return { view: "compact", allow_edit: true };
  }

  setConfig(config: CurveSchedulerCardConfig): void {
    if (!config) {
      throw new Error("Invalid configuration");
    }
    const changedEntry = this._config?.entry_id !== config.entry_id;
    this._config = { view: "compact", allow_edit: true, ...config };
    if (changedEntry) {
      void this.resubscribe();
    }
  }

  getCardSize(): number {
    return this._config?.view === "full" ? 14 : 5;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  connectedCallback(): void {
    super.connectedCallback();
    this.timer = setInterval(() => (this._tick += 1), 30_000);
    if (this.hass && this._config) {
      void this.resubscribe();
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    clearInterval(this.timer);
    void this.teardown();
  }

  protected willUpdate(changed: PropertyValues<this>): void {
    if (changed.has("hass") && this.hass) {
      const language = languageOf(this.hass);
      if (language !== this.language) {
        this.language = language;
        this.t = translator(language);
      }
      if (!this.unsubscribe && this._config) {
        void this.resubscribe();
      }
    }
  }

  private async teardown(): Promise<void> {
    const pending = this.unsubscribe;
    this.unsubscribe = undefined;
    this.subscribedEntry = undefined;
    if (pending) {
      try {
        await (await pending)();
      } catch {
        // connection already closed
      }
    }
  }

  private async resubscribe(): Promise<void> {
    if (!this.hass || !this._config || !this.isConnected) {
      return;
    }
    let entryId = this._config.entry_id;
    if (!entryId) {
      try {
        const instances = await listInstances(this.hass);
        entryId = instances[0]?.entry_id;
      } catch (err) {
        this._error = this.t("card.connection_error", { message: (err as Error).message });
        return;
      }
      if (!entryId) {
        this._error = this.t("card.no_instance");
        return;
      }
    }
    if (entryId === this.subscribedEntry && this.unsubscribe) {
      return;
    }
    await this.teardown();
    this.subscribedEntry = entryId;
    this._error = null;
    const subscription = subscribeInstance(this.hass, entryId, (data) => {
      this._data = data;
      this.receivedAt = Date.now();
    });
    this.unsubscribe = subscription;
    try {
      await subscription;
    } catch (err) {
      this.unsubscribe = undefined;
      this.subscribedEntry = undefined;
      const code = (err as { code?: string }).code;
      this._error =
        code === "not_found"
          ? this.t("card.not_found")
          : this.t("card.connection_error", { message: (err as Error).message ?? code });
    }
  }

  // ------------------------------------------------------------------

  private get editorMode(): "hidden" | "button" | "always" {
    return this._config.editor_mode ?? (this._config.show_edit === false || this._config.view === "graph" ? "hidden" : this._config.view === "full" ? "always" : "button");
  }

  private get canEdit(): boolean {
    return this.editorMode !== "hidden" && (this._config.allow_edit !== false || this.hass?.user?.is_admin === true);
  }

  private infoVisible(key: "show_title" | "show_summary" | "show_reason" | "show_input" | "show_offset"): boolean {
    return this._config[key] ?? this._config.view !== "graph";
  }

  private get editor(): CurveSchedulerEditor | null {
    return this.renderRoot.querySelector("curve-scheduler-editor");
  }

  /** Shared guard for the standalone panel's instance picker. */
  confirmLeave(): boolean {
    if (this.editor) return this.editor.confirmLeave();
    const numeric = this.renderRoot.querySelector<NumericEditor>("curve-scheduler-numeric-editor");
    return numeric?.confirmLeave(this.t("editor.confirm_leave")) ?? true;
  }

  private toggleEditor(): void {
    if (this._editorOpen) {
      if (this.editor && !this.editor.confirmLeave()) {
        return;
      }
      this._editorOpen = false;
    } else {
      this._editorOpen = true;
    }
  }

  /** Minutes after local midnight (of the HA server), advancing between updates. */
  private nowMinute(data: InstanceData): number {
    const base = parseTime(data.state.now.slice(11, 16)) + Number(data.state.now.slice(17, 19)) / 60;
    const elapsed = (Date.now() - this.receivedAt) / 60000;
    return Math.min(1440, base + Math.max(0, elapsed));
  }

  private fmt(value: number): string {
    const config = this._data!.config;
    return formatValue(value, config.step, config.unit, this.language);
  }

  private async changeMode(value: string): Promise<void> {
    try {
      await setMode(this.hass, this._data!.entry_id, value === "auto" ? null : value);
    } catch (err) {
      this._notice = (err as Error).message;
    }
  }

  private openHolidayForm(): void {
    const data = this._data!;
    const today = data.state.now.slice(0, 10);
    const profiles = profileIds(data.schedule);
    const profile =
      profiles.find((id) => /urlaub|holiday|vacation|day_off/i.test(id)) ?? profiles[0];
    this._holidayForm = {
      from: today,
      to: addDays(today, 6),
      profile,
      note: this.t("holiday.note_default"),
    };
  }

  private async submitHoliday(): Promise<void> {
    const form = this._holidayForm;
    if (!form || !form.from) {
      return;
    }
    const to = form.to && form.to >= form.from ? form.to : form.from;
    try {
      await addException(this.hass, this._data!.entry_id, form.from, to, form.profile, form.note);
      this._holidayForm = null;
      this._notice = this.t("holiday.added");
      setTimeout(() => (this._notice = null), 4000);
    } catch (err) {
      this._notice = (err as Error).message;
    }
  }

  // ------------------------------------------------------------------

  private renderActivePlan(data: InstanceData) {
    const { state, schedule, config } = data;
    const profile = schedule.profiles[state.profile_id];
    const ids = state.timeline.map((d) => d.profile_id);
    const context: Point[][] = [ids[0], ids[1], ids[3], ids[4]].map((id) =>
      schedule.profiles[id] ? profilePoints(schedule.profiles[id]) : [],
    );
    const now = this.nowMinute(data);
    const centerPoints: Point[] = profile ? profilePoints(profile) : [];
    const resolved = state.resolved_profiles;
    const livePoints = resolved?.[state.profile_id]?.points;
    const liveContext = resolved ? [ids[0], ids[1], ids[3], ids[4]].map(id => resolved[id]?.points ?? []) : context;
    const anchored = config.axis?.source === "day_of_week" ? profile?.curve?.some(p => p.anchor || p.partner_of) : ids.some(id => schedule.profiles[id]?.points.some(p => p.anchor || p.partner_of));
    const curveInvalid = state.curve_available === false && !!state.curve_errors?.length;
    const timeline = buildTimeline([liveContext[0], liveContext[1], livePoints ?? centerPoints, liveContext[2], liveContext[3]]);
    const nowValue = !curveInvalid && timeline.length
      ? new Interpolator(timeline, config.interpolation).at(now)
      : null;
    const parts = [
      this.t("today.title", { profile: profile?.name ?? "?" }),
      this.t("today.now", { value: state.value === null ? "—" : this.fmt(state.curve_value ?? state.value) }),
    ];
    if (state.next_point) {
      parts.push(
        this.t("today.next", { time: state.next_point.hhmm, value: this.fmt(state.next_point.value) }),
      );
    }
    let reason = "";
    if (state.reason !== "weekday") {
      reason = this.t(`today.reason.${state.reason}` as TranslationKey);
      if (state.reason === "override" && state.override?.until) {
        const until = new Date(state.override.until);
        reason += ` · ${this.t("today.until", {
          time: new Intl.DateTimeFormat(this.language, {
            weekday: "short",
            hour: "2-digit",
            minute: "2-digit",
          }).format(until),
        })}`;
      }
    }
    const modeValue = state.override ? state.override.profile : "auto";
    const graph = html`${config.axis && config.axis.source !== "time_of_day" ? html`<curve-scheduler-numeric-editor .showLegend=${this._config.show_legend !== false} .graphOnly=${!this.infoVisible("show_input")} .data=${{ ...data, schedule: { ...schedule, curve: profile?.curve ?? [] } }} .language=${this.language} .offset=${profile?.apply_offset === false ? 0 : state.offset ?? 0}></curve-scheduler-numeric-editor>` : html`<curve-scheduler-curve
        .offset=${profile?.apply_offset === false ? 0 : state.offset ?? 0}
        .showLegend=${this._config.show_legend !== false}
        .pointPositions=${resolved?.[state.profile_id]?.point_positions}
        .points=${profile?.points ?? []}
        .displayPoints=${curveInvalid ? [] : livePoints ?? undefined}
        .referencePoints=${anchored || curveInvalid ? centerPoints : undefined}
        .referenceContext=${context}
        .context=${liveContext}
        .mode=${config.interpolation}
        .min=${config.min}
        .max=${config.max}
        .step=${config.step}
        .xLabelStep=${config.x_label_step ?? 0}
        .yLabelStep=${config.y_label_step ?? 0}
        .unit=${config.unit}
        .language=${this.language}
        .color=${profile?.color ?? "var(--primary-color)"}
        .nowMinute=${now}
        .nowValue=${nowValue}
        .height=${170}
        .showContinuation=${false}
      ></curve-scheduler-curve>`}`;
    return html`
      ${this.infoVisible("show_summary") || (reason && this.infoVisible("show_reason")) ? html`<div class="summary">
        ${this.infoVisible("show_summary") ? html`<div class="headline">${parts.join(" · ")}</div>` : nothing}
        ${reason && this.infoVisible("show_reason") ? html`<div class="muted">${reason}</div>` : nothing}
      </div>` : nothing}
      ${(this.infoVisible("show_offset") && (state.offset ?? 0) !== 0) || (this._config.show_clear_offset && (state.offset ?? 0) !== 0) ? html`<div class="top-offset">
        ${this.infoVisible("show_offset") && (state.offset ?? 0) !== 0 ? html`<span>${this.language.startsWith("de") ? "Versatz" : "Offset"}: ${this.fmt(state.offset!)}</span>` : nothing}
        ${this._config.show_clear_offset && (state.offset ?? 0) !== 0 ? html`<button class="clear-offset" ?disabled=${!(state.offset ?? 0)} @click=${async () => {
          try { await this.hass!.callService("curve_scheduler", "clear_offset", { config_entry_id: data.entry_id }); }
          catch { this._error = this.language.startsWith("de") ? "Versatz konnte nicht zurückgesetzt werden." : "Could not clear offset."; }
        }}>${this.language.startsWith("de") ? "Versatz zurücksetzen" : "Clear offset"}</button>` : nothing}
      </div>` : nothing}
      ${graph}
      ${curveInvalid ? html`<div class="notice error" role="alert">${this.language.startsWith("de") ? "Kurve nicht verfügbar: Ankerpunkte überschneiden sich. Ankerquellen oder Partnerzuordnung korrigieren." : "Curve unavailable: anchor points collide. Correct the source values or partner assignments."} ${state.curve_errors?.map(e => `${schedule.profiles[String(e.params.profile)]?.name ?? ""}: ${this.language.startsWith("de") ? "Punkte" : "points"} ${Number(e.params.point) + 1} / ${Number(e.params.following) + 1}`).join("; ")}</div>` : nothing}
      ${state.enabled ? nothing : html`<div class="notice warning">${this.t("today.disabled")}</div>`}
      ${state.enabled && profile?.apply_target === false ? html`<div class="notice warning">${this.t("today.target_paused")}</div>` : nothing}
      ${state.enabled && profile?.apply_target !== false && config.target && !state.target_available
        ? html`<div class="notice warning">${this.t("today.unavailable")}</div>`
        : nothing}
      ${(this._config.show_controls ?? this._config.view !== "graph") ? html`<div class="actions">
        <label class="field mode">
          ${this.t("today.mode")}
          <select
            class="mode-select"
            @change=${(e: Event) => this.changeMode((e.target as HTMLSelectElement).value)}
          >
            <option value="auto" ?selected=${modeValue === "auto"}>
              ${this.t("today.mode.auto")}
            </option>
            ${profileIds(schedule).map(
              id => html`<option value=${id} ?selected=${modeValue === id}>${schedule.profiles[id].name}</option>`,
            )}
          </select>
        </label>
        <button @click=${() => (this._holidayForm ? (this._holidayForm = null) : this.openHolidayForm())}>
          ${this.t("today.add_holiday")}
        </button>
      </div>
      ${this._holidayForm ? this.renderHolidayForm(data) : nothing}` : nothing}
        ${this.editorMode === "button" && this.canEdit
          ? html`<button class="primary edit" @click=${() => this.toggleEditor()}>
              ${this._editorOpen ? this.t("today.close_editor") : this.t("today.edit")}
            </button>`
          : nothing}
      ${this._notice ? html`<div class="notice success" role="status">${this._notice}</div>` : nothing}
    `;
  }

  private renderHolidayForm(data: InstanceData) {
    const form = this._holidayForm!;
    const update = (field: keyof typeof form) => (e: Event) => {
      this._holidayForm = {
        ...form,
        [field]: (e.target as HTMLInputElement | HTMLSelectElement).value,
      };
    };
    return html`<div class="holiday-form">
      <strong>${this.t("holiday.title")}</strong>
      <div class="row">
        <label class="field">
          ${this.t("holiday.from")}
          <input type="date" .value=${form.from} @change=${update("from")} />
        </label>
        <label class="field">
          ${this.t("holiday.to")}
          <input type="date" .value=${form.to} min=${form.from} @change=${update("to")} />
        </label>
      </div>
      <div class="row">
        <label class="field grow">
          ${this.t("holiday.profile")}
          <select @change=${update("profile")}>
            ${profileIds(data.schedule).map(
              id => html`<option value=${id} ?selected=${id === form.profile}>${data.schedule.profiles[id].name}</option>`,
            )}
          </select>
        </label>
        <label class="field grow">
          ${this.t("holiday.note")}
          <input type="text" maxlength="100" .value=${form.note} @change=${update("note")} />
        </label>
      </div>
      <div class="row end">
        <button @click=${() => (this._holidayForm = null)}>${this.t("holiday.cancel")}</button>
        <button class="primary" @click=${() => this.submitHoliday()}>${this.t("holiday.save")}</button>
      </div>
    </div>`;
  }

  protected render() {
    if (!this._config) {
      return nothing;
    }
    const title = !this.infoVisible("show_title") ? null : this._config.title ?? this._data?.title;
    let content;
    if (this._error) {
      content = html`<div class="notice error">${this._error}</div>`;
    } else if (!this._data) {
      content = html`<div class="muted">${this.t("card.loading")}</div>`;
    } else {
      const showEditor = this.canEdit && (this.editorMode === "always" || this._editorOpen);
      content = html`
        ${this.renderActivePlan(this._data)}
        ${showEditor
          ? html`<curve-scheduler-editor
              .hass=${this.hass}
              .data=${this._data}
              .language=${this.language}
            ></curve-scheduler-editor>`
          : nothing}
      `;
    }
    return html`<ha-card>
      ${title ? html`<h1 class="card-header">${title}</h1>` : nothing}
      <div class="content">${content}</div>
    </ha-card>`;
  }

  static styles = [
    sharedStyles,
    css`
      ha-card {
        overflow: visible;
      }
      .card-header {
        margin: 0;
        padding: 16px 16px 0;
        font-size: 20px;
        font-weight: 400;
        line-height: 1.3;
      }
      .content {
        padding: 12px 16px 16px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .summary { margin: 0; }
      .top-offset { display: flex; align-items: center; gap: 8px; font-size: 14px; }
      .clear-offset { margin-left: auto; padding: 4px 10px; min-height: 32px; }
      .headline {
        font-size: 16px;
        font-weight: 500;
        line-height: 1.4;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: flex-end;
      }
      .actions .mode {
        flex: 1 1 140px;
      }
      .actions .mode select {
        width: 100%;
      }
      .holiday-form {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px;
        border-radius: var(--zp-radius);
        background: rgba(127, 127, 127, 0.08);
      }
      .row.end {
        justify-content: flex-end;
      }
      curve-scheduler-editor {
        border-top: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
        padding-top: 8px;
      }
    `,
  ];
}

if (!customElements.get("curve-scheduler-card")) {
  customElements.define("curve-scheduler-card", CurveSchedulerCard);
}

declare global {
  interface HTMLElementTagNameMap {
    "curve-scheduler-card": CurveSchedulerCard;
  }
}
