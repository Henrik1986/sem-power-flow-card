import { SEM_SCENE_SVG } from "./src/scene.js";

const CARD_VERSION = "0.2.0";

const DEFAULT_CONFIG = {
  type: "custom:sem-power-flow-card",
  name: "SEM Power Flow",
  solar_entity: "",
  grid_entity: "",
  battery_entity: "",
  battery_soc_entity: "",
  ev_entity: "",
  home_entity: "",
  grid_import_when: "positive",
  battery_charging_when: "positive",
  threshold: 10,
  show_values: true
};

class SemPowerFlowCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = { ...DEFAULT_CONFIG };
    this._hass = null;
  }

  setConfig(config) {
    if (!config || typeof config !== "object") {
      throw new Error("A card configuration is required.");
    }

    this._config = { ...DEFAULT_CONFIG, ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return 5;
  }

  static getStubConfig() {
    return {
      type: "custom:sem-power-flow-card",
      name: "SEM Power Flow",
      solar_entity: "sensor.solar_power",
      grid_entity: "sensor.grid_power",
      battery_entity: "sensor.battery_power",
      battery_soc_entity: "sensor.battery_soc",
      ev_entity: "sensor.ev_charging_power",
      home_entity: "sensor.home_power"
    };
  }

  _getNumericState(entityId) {
    if (!entityId || !this._hass?.states?.[entityId]) return 0;

    const entity = this._hass.states[entityId];
    const raw = entity.state;

    if (raw === "unknown" || raw === "unavailable") return 0;

    const value = Number(raw);
    if (!Number.isFinite(value)) return 0;

    const unit = String(entity.attributes?.unit_of_measurement || "").toLowerCase();
    return unit === "kw" ? value * 1000 : value;
  }

  _formatPower(value) {
    const absValue = Math.abs(value);
    if (absValue >= 1000) {
      return (absValue / 1000).toFixed(1) + " kW";
    }
    return Math.round(absValue) + " W";
  }

  _animationDuration(value) {
    const kw = Math.max(0, Math.abs(value) / 1000);
    return Math.max(0.7, Math.min(3.2, 3.2 / Math.sqrt(Math.max(kw, 0.08))));
  }

  _escape(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  _descriptor(x, yEnd, label, value, entityId) {
    const safeLabel = this._escape(label);
    const safeValue = this._escape(value);
    const clickable = entityId ? "descriptor-clickable" : "";

    return `
      <g class="descriptor ${clickable}" data-entity="${entityId ? this._escape(entityId) : ""}">
        <text class="descriptor-value" x="${x}" y="112" text-anchor="start">${safeValue}</text>
        <text class="descriptor-label" x="${x}" y="153" text-anchor="start">${safeLabel}</text>
        <path class="descriptor-leader" d="M${x - 8} 178 V${yEnd}"/>
      </g>
    `;
  }

  _setFlow(id, value, reverse, threshold) {
    const path = this.shadowRoot.getElementById(id);
    if (!path) return;

    const active = Math.abs(value) > threshold;
    path.classList.toggle("flow-active", active);
    path.classList.toggle("flow-reverse", Boolean(reverse));
    path.style.setProperty("--flow-duration", this._animationDuration(value) + "s");
  }

  _render() {
    if (!this.shadowRoot || !this._config) return;

    const c = this._config;
    const solar = Math.max(0, this._getNumericState(c.solar_entity));
    const gridRaw = this._getNumericState(c.grid_entity);
    const batteryRaw = this._getNumericState(c.battery_entity);
    const ev = Math.max(0, this._getNumericState(c.ev_entity));
    const home = Math.max(0, this._getNumericState(c.home_entity));
    const soc = this._getNumericState(c.battery_soc_entity);

    const gridImport = c.grid_import_when === "negative"
      ? Math.max(0, -gridRaw)
      : Math.max(0, gridRaw);
    const gridExport = c.grid_import_when === "negative"
      ? Math.max(0, gridRaw)
      : Math.max(0, -gridRaw);

    const batteryCharging = c.battery_charging_when === "negative"
      ? Math.max(0, -batteryRaw)
      : Math.max(0, batteryRaw);
    const batteryDischarging = c.battery_charging_when === "negative"
      ? Math.max(0, batteryRaw)
      : Math.max(0, -batteryRaw);

    const batteryPower = batteryCharging || batteryDischarging;
    const batteryReverse = batteryDischarging > 0;
    const gridPower = gridImport || gridExport;
    const gridReverse = gridExport > 0;
    const threshold = Math.max(0, Number(c.threshold) || 10);
    const showValues = c.show_values !== false;
    const powerLabel = (value) => showValues ? this._formatPower(value) : "";
    const socLabel = c.battery_soc_entity && this._hass?.states?.[c.battery_soc_entity]
      ? Math.round(soc) + "%"
      : "";

    const gridDescription = gridImport > threshold
      ? "Import " + powerLabel(gridImport)
      : gridExport > threshold
        ? "Export " + powerLabel(gridExport)
        : powerLabel(0);

    const batteryDescription = batteryCharging > threshold
      ? "Charging " + powerLabel(batteryCharging)
      : batteryDischarging > threshold
        ? "Discharging " + powerLabel(batteryDischarging)
        : socLabel;

    const themeClass = this._hass?.themes?.darkMode === false ? "theme-light" : "theme-dark";

    const descriptors = [
      this._descriptor(355, 1010, "Grid", gridDescription, c.grid_entity),
      this._descriptor(760, 1130, "EV charger", powerLabel(ev), c.ev_entity),
      this._descriptor(1090, 680, "Solar", powerLabel(solar), c.solar_entity),
      this._descriptor(1400, 840, "Battery", batteryDescription, c.battery_entity),
      this._descriptor(1850, 730, "Home", powerLabel(home), c.home_entity)
    ].join("");

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          color: var(--primary-text-color);
          --sem-solar: #f5c451;
          --sem-grid: #56b5e8;
          --sem-battery: #43b9a2;
          --sem-home: #9aa8bf;
          --sem-ev: #9b8bea;
        }

        ha-card {
          overflow: visible;
          color: var(--primary-text-color);
          background: var(--ha-card-background, var(--card-background-color, transparent));
        }

        .scene-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 1.5;
          margin: 30px 0 -2%;
          overflow: visible;
        }

        #sem-scene,
        #descriptor-overlay {
          position: absolute;
          inset: 0;
          display: block;
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        #sem-scene {
          isolation: isolate;
        }

        #sem-scene .sem-window {
          fill: #f6dca3;
          stroke: #192536;
          stroke-width: 13;
          opacity: .88;
        }

        #sem-scene .sem-window-small {
          fill: #f6dca3;
          stroke: #192536;
          stroke-width: 9;
          opacity: .75;
        }

        #sem-scene .energy-track {
          fill: none;
          stroke: #7f8997;
          stroke-width: 22;
          stroke-linecap: round;
          stroke-linejoin: round;
          opacity: .38;
        }

        #sem-scene .energy-flow {
          fill: none;
          stroke-width: 22;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 2 65;
          opacity: 0;
        }

        #sem-scene .solar-flow { stroke: var(--sem-solar); }
        #sem-scene .grid-flow { stroke: var(--sem-grid); }
        #sem-scene .battery-flow { stroke: var(--sem-battery); }
        #sem-scene .home-flow { stroke: var(--sem-home); }
        #sem-scene .ev-flow { stroke: var(--sem-ev); }

        #sem-scene .energy-flow.flow-active {
          opacity: 1;
          filter: url(#sem-flow-glow);
          animation: sem-energy-flow var(--flow-duration, 2s) linear infinite;
        }

        #sem-scene .energy-flow.flow-reverse {
          animation-direction: reverse;
        }

        #descriptor-overlay {
          pointer-events: none;
        }

        .descriptor {
          pointer-events: none;
        }

        .descriptor-clickable {
          pointer-events: auto;
          cursor: pointer;
        }

        .descriptor-value {
          fill: var(--primary-text-color);
          font-size: 46px;
          font-weight: 600;
          letter-spacing: -.5px;
        }

        .descriptor-label {
          fill: var(--secondary-text-color);
          font-size: 28px;
          font-weight: 500;
        }

        .descriptor-leader {
          fill: none;
          stroke: var(--primary-text-color);
          stroke-width: 3;
          opacity: .38;
        }

        .theme-light #sem-scene #house path {
          filter: brightness(1.7) saturate(.72);
        }

        .theme-light #sem-scene #roof path {
          filter: brightness(1.65) saturate(.7);
        }

        .theme-light #sem-scene #solar path {
          filter: brightness(1.18);
        }

        .theme-light #sem-scene .sem-window,
        .theme-light #sem-scene .sem-window-small {
          fill: #b6d2e8;
        }

        @keyframes sem-energy-flow {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: -134; }
        }

        @media (prefers-reduced-motion: reduce) {
          #sem-scene .energy-flow.flow-active {
            animation: none;
            opacity: .8;
          }
        }
      </style>

      <ha-card class="${themeClass}" header="${this._escape(c.name || "SEM Power Flow")}">
        <div class="scene-wrapper">
          ${SEM_SCENE_SVG}
          <svg id="descriptor-overlay" viewBox="0 0 2375 1584" preserveAspectRatio="xMidYMid meet" aria-label="Energy values">
            ${descriptors}
          </svg>
        </div>
      </ha-card>
    `;

    this._setFlow("flow-solar", solar, false, threshold);
    this._setFlow("flow-grid", gridPower, gridReverse, threshold);
    this._setFlow("flow-battery", batteryPower, batteryReverse, threshold);
    this._setFlow("flow-home", home, false, threshold);
    this._setFlow("flow-ev", ev, true, threshold);

    this.shadowRoot.querySelectorAll("[data-entity]").forEach((element) => {
      const entityId = element.getAttribute("data-entity");
      if (!entityId) return;

      element.addEventListener("click", () => {
        this.dispatchEvent(new CustomEvent("hass-more-info", {
          bubbles: true,
          cancelable: false,
          composed: true,
          detail: { entityId }
        }));
      });
    });
  }
}

if (!customElements.get("sem-power-flow-card")) {
  customElements.define("sem-power-flow-card", SemPowerFlowCard);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "sem-power-flow-card",
  name: "SEM Power Flow Card",
  preview: true,
  description: "Visualizes household energy flows with an illustrated home."
});

console.info(
  `%c SEM-POWER-FLOW-CARD %c v${CARD_VERSION} `,
  "color: white; background: #238a67; font-weight: bold;",
  "color: #238a67; background: white; font-weight: bold;"
);
