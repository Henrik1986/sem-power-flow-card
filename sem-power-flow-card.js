const CARD_VERSION = "0.1.0";

const DEFAULT_CONFIG = {
  type: "custom:sem-power-flow-card",
  name: "SEM Power Flow",
  solar_entity: "",
  grid_entity: "",
  battery_entity: "",
  battery_soc_entity: "",
  ev_entity: "",
  grid_import_when: "positive",
  battery_charging_when: "positive",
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
    if (!config) {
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
    return 4;
  }

  static getStubConfig() {
    return {
      type: "custom:sem-power-flow-card",
      name: "SEM Power Flow",
      solar_entity: "sensor.solar_power",
      grid_entity: "sensor.grid_power",
      battery_entity: "sensor.battery_power",
      battery_soc_entity: "sensor.battery_soc",
      ev_entity: "sensor.ev_charging_power"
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
    return Math.max(0.65, Math.min(3.2, 3.2 / Math.sqrt(Math.max(kw, 0.08))));
  }

  _render() {
    if (!this.shadowRoot || !this._config) return;

    const c = this._config;
    const solar = Math.max(0, this._getNumericState(c.solar_entity));
    const gridRaw = this._getNumericState(c.grid_entity);
    const batteryRaw = this._getNumericState(c.battery_entity);
    const ev = Math.max(0, this._getNumericState(c.ev_entity));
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

    const showValues = c.show_values !== false;
    const flow = (active, reverse = false) =>
      active > 1 ? `flow active${reverse ? " reverse" : ""}` : "flow";
    const flowStyle = (value) => `--flow-duration:${this._animationDuration(value)}s`;

    const powerLabel = (value) => showValues ? this._formatPower(value) : "";
    const socLabel = c.battery_soc_entity && this._hass?.states?.[c.battery_soc_entity]
      ? Math.round(soc) + "%"
      : "";

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          color: var(--primary-text-color);
          --sem-solar: #e6a23c;
          --sem-grid: #4b9be8;
          --sem-battery: #36a879;
          --sem-ev: #9a7be8;
          --sem-muted: var(--secondary-text-color, #8b8b8b);
        }
        ha-card {
          box-sizing: border-box;
          padding: 16px;
          overflow: hidden;
          background: var(--ha-card-background, var(--card-background-color, white));
          color: var(--primary-text-color);
        }
        .heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin: 0 0 8px;
          font-size: 16px;
          font-weight: 600;
        }
        .version { color: var(--sem-muted); font-size: 10px; font-weight: 400; }
        svg { display: block; width: 100%; height: auto; max-height: 390px; }
        .node-title { fill: var(--primary-text-color); font-size: 11px; font-weight: 600; text-anchor: middle; }
        .node-value { fill: var(--sem-muted); font-size: 10px; text-anchor: middle; }
        .house-fill { fill: var(--ha-card-background, var(--card-background-color, #fff)); }
        .house-stroke { stroke: var(--primary-text-color); stroke-width: 2.2; stroke-linejoin: round; fill: none; }
        .window { fill: var(--secondary-background-color, #d9e3ea); stroke: var(--primary-text-color); stroke-width: 1.1; }
        .roof-detail { fill: var(--secondary-background-color, #d9e3ea); stroke: var(--primary-text-color); stroke-width: 1.5; }
        .node-icon { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
        .solar-color { color: var(--sem-solar); }
        .grid-color { color: var(--sem-grid); }
        .battery-color { color: var(--sem-battery); }
        .ev-color { color: var(--sem-ev); }
        .flow { fill: none; stroke-width: 4; stroke-linecap: round; stroke-dasharray: 3 12; opacity: .20; }
        .flow.active { opacity: 1; animation: sem-flow var(--flow-duration, 2s) linear infinite; }
        .flow.reverse { animation-direction: reverse; }
        .solar-flow { stroke: var(--sem-solar); }
        .grid-flow { stroke: var(--sem-grid); }
        .battery-flow { stroke: var(--sem-battery); }
        .ev-flow { stroke: var(--sem-ev); }
        @keyframes sem-flow { to { stroke-dashoffset: -60; } }
        @media (prefers-reduced-motion: reduce) {
          .flow.active { animation: none; opacity: .9; }
        }
      </style>
      <ha-card>
        <div class="heading">
          <span>${this._escape(c.name || "SEM Power Flow")}</span>
          <span class="version">v${CARD_VERSION}</span>
        </div>
        <svg viewBox="0 0 420 300" role="img" aria-label="Energy flow diagram">
          <!-- Solar node -->
          <g class="solar-color">
            <rect x="14" y="34" width="72" height="42" rx="8" fill="none" stroke="currentColor" stroke-width="2"/>
            <path class="node-icon" d="M24 47h52M24 58h52M38 35l-5 40M60 35l5 40"/>
            <text class="node-title" x="50" y="95">Solar</text>
            <text class="node-value" x="50" y="109">${powerLabel(solar)}</text>
          </g>

          <!-- Grid node -->
          <g class="grid-color">
            <path class="node-icon" d="M352 35h42M358 35l15 47 15-47M363 52h20M367 66h12M373 35v47M356 82h34"/>
            <text class="node-title" x="373" y="101">Grid</text>
            <text class="node-value" x="373" y="115">${gridImport > 1 ? "Import " + powerLabel(gridImport) : gridExport > 1 ? "Export " + powerLabel(gridExport) : "0 W"}</text>
          </g>

          <!-- Battery node -->
          <g class="battery-color">
            <rect x="14" y="213" width="68" height="42" rx="7" fill="none" stroke="currentColor" stroke-width="2"/>
            <rect x="82" y="226" width="5" height="16" rx="2" fill="currentColor"/>
            <path class="node-icon" d="M49 220l-9 13h9l-5 14 15-19h-10z"/>
            <text class="node-title" x="50" y="273">Battery ${socLabel}</text>
            <text class="node-value" x="50" y="286">${batteryCharging > 1 ? "Charging " + powerLabel(batteryCharging) : batteryDischarging > 1 ? "Discharging " + powerLabel(batteryDischarging) : "Idle"}</text>
          </g>

          <!-- EV node -->
          <g class="ev-color">
            <path class="node-icon" d="M332 224l7-18h40l8 18M328 224h63v20h-63zM339 244v6m40-6v6M341 219h36"/>
            <circle cx="341" cy="244" r="5" fill="var(--ha-card-background, var(--card-background-color, white))" stroke="currentColor" stroke-width="2"/>
            <circle cx="378" cy="244" r="5" fill="var(--ha-card-background, var(--card-background-color, white))" stroke="currentColor" stroke-width="2"/>
            <text class="node-title" x="360" y="273">EV</text>
            <text class="node-value" x="360" y="286">${powerLabel(ev)}</text>
          </g>

          <!-- House illustration -->
          <g>
            <path class="house-fill" d="M128 144L210 88L292 144V258H128Z"/>
            <path class="house-stroke" d="M120 148L210 84L300 148M133 143V258H287V143"/>
            <path class="roof-detail" d="M170 112L210 84L250 112L245 139H175Z"/>
            <path class="node-icon" d="M183 115l54 0m-48 9h42m-35-12v13m17-13v13m17-13v13"/>
            <rect class="window" x="150" y="165" width="31" height="30" rx="2"/>
            <path class="house-stroke" d="M165.5 165v30m-15.5-15h31"/>
            <rect class="window" x="239" y="165" width="31" height="30" rx="2"/>
            <path class="house-stroke" d="M254.5 165v30m-15.5-15h31"/>
            <rect class="window" x="192" y="207" width="36" height="51" rx="2"/>
            <path class="house-stroke" d="M210 207v51"/>
            <text class="node-title" x="210" y="184">Home</text>
          </g>

          <!-- Animated energy paths -->
          <path class="${flow(solar)} solar-flow" style="${flowStyle(solar)}" d="M86 56C120 56 135 100 165 125"/>
          <path class="${flow(gridImport || gridExport, gridExport > 0)} grid-flow" style="${flowStyle(gridImport || gridExport)}" d="M352 82C322 92 306 113 280 139"/>
          <path class="${flow(batteryCharging || batteryDischarging, batteryCharging > 0)} battery-flow" style="${flowStyle(batteryCharging || batteryDischarging)}" d="M82 234C116 234 125 219 147 207"/>
          <path class="${flow(ev, true)} ev-flow" style="${flowStyle(ev)}" d="M332 232C302 232 295 220 278 207"/>
        </svg>
      </ha-card>
    `;
  }

  _escape(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }
}

if (!customElements.get("sem-power-flow-card")) {
  customElements.define("sem-power-flow-card", SemPowerFlowCard);
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "sem-power-flow-card",
  name: "SEM Power Flow Card",
  description: "Visualizes solar, grid, battery, and EV power flows."
});

console.info(
  `%c SEM-POWER-FLOW-CARD %c v${CARD_VERSION} `,
  "color: white; background: #238a67; font-weight: bold;",
  "color: #238a67; background: white; font-weight: bold;"
);
