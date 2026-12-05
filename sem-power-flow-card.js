const SEM_SCENE_SVG = "<svg id=\"sem-scene\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 2375 1584\" role=\"img\" aria-label=\"SEM energy flow illustration\">\n  <defs>\n    <linearGradient id=\"sem-house-front\" x1=\"0\" y1=\"0\" x2=\"0.9\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#455269\"/>\n      <stop offset=\"1\" stop-color=\"#263246\"/>\n    </linearGradient>\n    <linearGradient id=\"sem-house-side\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#354158\"/>\n      <stop offset=\"1\" stop-color=\"#202b3d\"/>\n    </linearGradient>\n    <linearGradient id=\"sem-roof\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#2a3446\"/>\n      <stop offset=\"1\" stop-color=\"#182231\"/>\n    </linearGradient>\n    <linearGradient id=\"sem-solar-panel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#3d627e\"/>\n      <stop offset=\"1\" stop-color=\"#172b42\"/>\n    </linearGradient>\n    <linearGradient id=\"sem-car-body\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#8b9bb1\"/>\n      <stop offset=\"1\" stop-color=\"#42536b\"/>\n    </linearGradient>\n    <filter id=\"sem-flow-glow\" x=\"-60%\" y=\"-60%\" width=\"220%\" height=\"220%\">\n      <feGaussianBlur stdDeviation=\"9\" result=\"blur\"/>\n      <feMerge>\n        <feMergeNode in=\"blur\"/>\n        <feMergeNode in=\"SourceGraphic\"/>\n      </feMerge>\n    </filter>\n    <filter id=\"sem-soft-shadow\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\">\n      <feGaussianBlur stdDeviation=\"18\"/>\n    </filter>\n    <pattern id=\"sem-solar-grid\" width=\"115\" height=\"82\" patternUnits=\"userSpaceOnUse\" patternTransform=\"skewY(20)\">\n      <path d=\"M0 0H115M0 0V82\" fill=\"none\" stroke=\"#9bb7c9\" stroke-width=\"5\" opacity=\".65\"/>\n    </pattern>\n  </defs>\n\n  <ellipse cx=\"1210\" cy=\"1350\" rx=\"1080\" ry=\"105\" fill=\"#101827\" opacity=\".12\" filter=\"url(#sem-soft-shadow)\"/>\n\n  <!-- Architectural shell -->\n  <g id=\"house\">\n    <path d=\"M205 670 L595 830 L1065 665 L1505 825 L2185 630 L2185 1160 L1505 1375 L1065 1260 L595 1430 L205 1260 Z\" fill=\"url(#sem-house-front)\"/>\n    <path d=\"M1505 825 L2185 630 L2185 1160 L1505 1375 Z\" fill=\"url(#sem-house-side)\"/>\n    <path d=\"M205 670 L595 830 L595 1430 L205 1260 Z\" fill=\"#202c3e\" opacity=\".78\"/>\n    <path d=\"M595 830 L1065 665 L1065 1260 L595 1430 Z\" fill=\"#405069\" opacity=\".44\"/>\n    <path d=\"M1065 665 L1505 825 L1505 1375 L1065 1260 Z\" fill=\"#263449\" opacity=\".56\"/>\n    <path d=\"M205 670 L595 830 L1065 665 L1505 825 L2185 630\" fill=\"none\" stroke=\"#77869b\" stroke-width=\"12\" opacity=\".55\"/>\n  </g>\n\n  <!-- Main roof and garage roof -->\n  <g id=\"roof\">\n    <path d=\"M585 565 L1060 120 L1810 390 L1510 850 L1065 690 Z\" fill=\"url(#sem-roof)\"/>\n    <path d=\"M1060 120 L1810 390 L2245 620 Q2290 650 2240 681 L1510 850 L1810 390 Z\" fill=\"#202b3c\"/>\n    <path d=\"M585 565 L1060 120 L1510 282 L1058 690 Z\" fill=\"#263448\"/>\n    <path d=\"M1510 282 L1810 390 L2245 620 L2185 648 L1510 420 Z\" fill=\"#151f2d\" opacity=\".75\"/>\n    <path d=\"M160 650 L585 475 L1065 665 L595 860 Z\" fill=\"#202b3d\"/>\n    <path d=\"M160 650 L585 475 L1065 665 L595 860 Z\" fill=\"none\" stroke=\"#68778d\" stroke-width=\"10\" opacity=\".45\"/>\n    <path d=\"M585 565 L1060 120 L1810 390\" fill=\"none\" stroke=\"#68778d\" stroke-width=\"10\" opacity=\".35\"/>\n  </g>\n\n  <!-- Solar array on the left roof plane -->\n  <g id=\"solar\">\n    <path d=\"M650 545 L1072 170 L1455 310 L1030 690 Z\" fill=\"url(#sem-solar-panel)\" stroke=\"#819db4\" stroke-width=\"10\"/>\n    <path d=\"M650 545 L1072 170 L1455 310 L1030 690 Z\" fill=\"url(#sem-solar-grid)\" opacity=\".92\"/>\n    <path d=\"M650 545 L1072 170 L1455 310 L1030 690 Z\" fill=\"none\" stroke=\"#a9bdcb\" stroke-width=\"8\" opacity=\".75\"/>\n    <path d=\"M760 505 L1179 210 M870 556 L1289 250 M980 606 L1398 291\" fill=\"none\" stroke=\"#9eb4c6\" stroke-width=\"7\" opacity=\".65\"/>\n    <path d=\"M790 420 L1167 557 M895 327 L1271 463 M1000 235 L1376 370\" fill=\"none\" stroke=\"#9eb4c6\" stroke-width=\"7\" opacity=\".65\"/>\n  </g>\n\n  <!-- Windows are isolated for later day/night illumination -->\n  <g id=\"windows\">\n    <path d=\"M1780 500 L1920 580 L1920 760 L1780 680 Z\" class=\"sem-window\"/>\n    <path d=\"M1950 595 L2085 550 L2085 718 L1950 760 Z\" class=\"sem-window\"/>\n    <path d=\"M1780 710 L1920 790 L1920 968 L1780 890 Z\" class=\"sem-window\"/>\n    <path d=\"M1950 790 L2085 750 L2085 918 L1950 960 Z\" class=\"sem-window\"/>\n    <path d=\"M1780 925 L1920 1000 L1920 1128 L1780 1050 Z\" class=\"sem-window\"/>\n    <path d=\"M1950 1000 L2085 958 L2085 1088 L1950 1125 Z\" class=\"sem-window\"/>\n    <path d=\"M285 805 L375 842 L375 950 L285 910 Z\" class=\"sem-window-small\"/>\n    <path d=\"M405 854 L490 888 L490 998 L405 962 Z\" class=\"sem-window-small\"/>\n  </g>\n\n  <!-- Energy equipment -->\n  <g id=\"inverter\">\n    <path d=\"M1575 800 L1655 786 Q1680 785 1680 810 L1680 1008 Q1680 1030 1658 1035 L1575 1050 Q1545 1050 1545 1024 L1545 832 Q1545 806 1575 800 Z\" fill=\"#0d1724\" stroke=\"#6b7b90\" stroke-width=\"9\"/>\n    <path d=\"M1578 845 L1645 833 L1645 857 L1578 870 Z\" fill=\"#1e3448\"/>\n    <circle cx=\"1612\" cy=\"912\" r=\"13\" fill=\"#7cc9ed\"/>\n    <path d=\"M1580 955 L1648 943\" stroke=\"#45576d\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n    <path d=\"M1580 980 L1648 968\" stroke=\"#45576d\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n  </g>\n\n  <g id=\"battery\">\n    <path d=\"M1398 826 L1480 818 Q1495 818 1495 835 L1495 1058 Q1495 1078 1478 1081 L1394 1092 Q1373 1093 1373 1070 L1373 852 Q1373 831 1398 826 Z\" fill=\"#101b29\" stroke=\"#71839a\" stroke-width=\"9\"/>\n    <path d=\"M1416 897 L1450 894 L1434 940 L1455 937 L1408 1013 L1422 955 L1402 958 Z\" fill=\"#72c9ed\"/>\n    <path d=\"M1402 855 L1464 849\" stroke=\"#52647c\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n  </g>\n\n  <!-- EV parked beside the house -->\n  <g id=\"car\">\n    <path d=\"M585 1030 Q610 980 700 950 L790 930 Q840 930 890 980 L960 1035 L960 1138 L900 1160 L625 1205 L570 1165 L570 1080 Q570 1048 585 1030 Z\" fill=\"url(#sem-car-body)\" stroke=\"#1b2737\" stroke-width=\"12\"/>\n    <path d=\"M675 970 L775 948 Q813 944 850 980 L896 1022 L630 1065 Z\" fill=\"#263d52\" stroke=\"#a2b1c2\" stroke-width=\"8\"/>\n    <path d=\"M790 950 L842 979 L896 1022 L758 1043 L702 968 Z\" fill=\"#192d41\"/>\n    <path d=\"M585 1080 L955 1028 L955 1106 L584 1166 Z\" fill=\"#60738c\" opacity=\".75\"/>\n    <circle cx=\"660\" cy=\"1170\" r=\"53\" fill=\"#111a26\" stroke=\"#7d8da3\" stroke-width=\"13\"/>\n    <circle cx=\"660\" cy=\"1170\" r=\"22\" fill=\"#b5c1ce\"/>\n    <circle cx=\"875\" cy=\"1128\" r=\"53\" fill=\"#111a26\" stroke=\"#7d8da3\" stroke-width=\"13\"/>\n    <circle cx=\"875\" cy=\"1128\" r=\"22\" fill=\"#b5c1ce\"/>\n    <path d=\"M925 1050 L950 1045 L950 1070 L925 1076 Z\" fill=\"#f3d9a1\"/>\n  </g>\n\n  <!-- External grid connection -->\n  <g id=\"grid\">\n    <path d=\"M2255 745 L2255 1050\" fill=\"none\" stroke=\"#253247\" stroke-width=\"24\" stroke-linecap=\"round\"/>\n    <path d=\"M2215 785 H2295 M2228 815 H2282\" fill=\"none\" stroke=\"#77869b\" stroke-width=\"13\" stroke-linecap=\"round\"/>\n    <rect x=\"2198\" y=\"1015\" width=\"112\" height=\"125\" rx=\"15\" fill=\"#172333\" stroke=\"#7b8ba0\" stroke-width=\"9\"/>\n    <rect x=\"2221\" y=\"1040\" width=\"66\" height=\"42\" rx=\"6\" fill=\"#283d53\" stroke=\"#8193a8\" stroke-width=\"5\"/>\n    <path d=\"M2236 1104 H2272\" stroke=\"#6b7d93\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n  </g>\n\n  <!-- Fixed energy tracks and independent animated pulse paths -->\n  <g id=\"energy-paths\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path class=\"energy-track\" d=\"M1450 545 C1535 620 1588 704 1595 790\"/>\n    <path id=\"flow-solar\" class=\"energy-flow solar-flow\" d=\"M1450 545 C1535 620 1588 704 1595 790\"/>\n    <path class=\"energy-track\" d=\"M1490 958 C1510 958 1527 952 1545 945\"/>\n    <path id=\"flow-battery\" class=\"energy-flow battery-flow\" d=\"M1490 958 C1510 958 1527 952 1545 945\"/>\n    <path class=\"energy-track\" d=\"M2250 1080 C2115 1110 1955 1080 1845 1032 C1745 990 1695 980 1680 965\"/>\n    <path id=\"flow-grid\" class=\"energy-flow grid-flow\" d=\"M2250 1080 C2115 1110 1955 1080 1845 1032 C1745 990 1695 980 1680 965\"/>\n    <path class=\"energy-track\" d=\"M1545 1000 C1440 1085 1295 1120 1115 1125 C1010 1128 950 1100 925 1080\"/>\n    <path id=\"flow-home\" class=\"energy-flow home-flow\" d=\"M1545 1000 C1440 1085 1295 1120 1115 1125 C1010 1128 950 1100 925 1080\"/>\n    <path class=\"energy-track\" d=\"M1000 1100 C980 1080 970 1070 950 1068\"/>\n    <path id=\"flow-ev\" class=\"energy-flow ev-flow\" d=\"M1000 1100 C980 1080 970 1070 950 1068\"/>\n  </g>\n</svg>";

const CARD_VERSION = "0.2.1";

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
      this._descriptor(355, 1043, "Grid", gridDescription, c.grid_entity),
      this._descriptor(760, 657, "EV charger", powerLabel(ev), c.ev_entity),
      this._descriptor(1090, 286, "Solar", powerLabel(solar), c.solar_entity),
      this._descriptor(1400, 834, "Battery", batteryDescription, c.battery_entity),
      this._descriptor(1850, 531, "Home", powerLabel(home), c.home_entity)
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
          font-size: 72px;
          font-weight: 600;
          letter-spacing: -.5px;
        }

        .descriptor-label {
          fill: var(--secondary-text-color);
          font-size: 56px;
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
