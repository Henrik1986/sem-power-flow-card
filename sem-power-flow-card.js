const SEM_SCENE_SVG = "<svg id=\"sem-scene\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1400 900\" role=\"img\" aria-label=\"SEM isometric home energy scene\">\n  <defs>\n    <linearGradient id=\"sem-wall-left\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#f5f7f9\"/>\n      <stop offset=\"1\" stop-color=\"#b9c5d1\"/>\n    </linearGradient>\n    <linearGradient id=\"sem-wall-right\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#c5d0da\"/>\n      <stop offset=\"1\" stop-color=\"#8292a4\"/>\n    </linearGradient>\n    <linearGradient id=\"sem-roof-left\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#3d4d62\"/>\n      <stop offset=\"1\" stop-color=\"#202d40\"/>\n    </linearGradient>\n    <linearGradient id=\"sem-roof-right\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#34445a\"/>\n      <stop offset=\"1\" stop-color=\"#172437\"/>\n    </linearGradient>\n    <linearGradient id=\"sem-panel\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#42718f\"/>\n      <stop offset=\"1\" stop-color=\"#152e48\"/>\n    </linearGradient>\n    <linearGradient id=\"sem-glass\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#d9e8f1\"/>\n      <stop offset=\".45\" stop-color=\"#8eacc0\"/>\n      <stop offset=\"1\" stop-color=\"#405b73\"/>\n    </linearGradient>\n    <linearGradient id=\"sem-car\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#f7fafc\"/>\n      <stop offset=\"1\" stop-color=\"#a7b6c6\"/>\n    </linearGradient>\n    <linearGradient id=\"sem-battery\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n      <stop offset=\"0\" stop-color=\"#354c63\"/>\n      <stop offset=\"1\" stop-color=\"#152638\"/>\n    </linearGradient>\n    <pattern id=\"sem-panel-grid\" width=\"72\" height=\"48\" patternUnits=\"userSpaceOnUse\" patternTransform=\"skewY(22)\">\n      <path d=\"M0 0H72M0 0V48\" fill=\"none\" stroke=\"#9eb8ca\" stroke-width=\"2.8\" opacity=\".8\"/>\n    </pattern>\n    <filter id=\"sem-shadow\" x=\"-35%\" y=\"-35%\" width=\"170%\" height=\"180%\">\n      <feGaussianBlur stdDeviation=\"20\"/>\n    </filter>\n    <filter id=\"sem-energy-glow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\">\n      <feGaussianBlur stdDeviation=\"5\" result=\"blur\"/>\n      <feMerge>\n        <feMergeNode in=\"blur\"/>\n        <feMergeNode in=\"SourceGraphic\"/>\n      </feMerge>\n    </filter>\n  </defs>\n\n  <!-- Ground plane and soft shadow -->\n  <path d=\"M75 690 L700 405 L1325 690 L700 890 Z\" fill=\"#d9e0e7\" opacity=\".22\"/>\n  <ellipse cx=\"695\" cy=\"797\" rx=\"565\" ry=\"64\" fill=\"#27384c\" opacity=\".17\" filter=\"url(#sem-shadow)\"/>\n\n  <!-- House walls -->\n  <g id=\"house\">\n    <path d=\"M290 550 L700 315 L700 650 L290 820 Z\" fill=\"url(#sem-wall-left)\" stroke=\"#718195\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n    <path d=\"M700 315 L1108 548 L1108 820 L700 650 Z\" fill=\"url(#sem-wall-right)\" stroke=\"#64758a\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n    <path d=\"M290 820 L700 650 L1108 820\" fill=\"none\" stroke=\"#6b7b8e\" stroke-width=\"8\" opacity=\".55\"/>\n    <path d=\"M700 650V818\" stroke=\"#738397\" stroke-width=\"5\" opacity=\".55\"/>\n  </g>\n\n  <!-- Main roof, two visible planes -->\n  <g id=\"roof\">\n    <path d=\"M250 395 L700 135 L700 315 L290 550 Z\" fill=\"url(#sem-roof-left)\" stroke=\"#1b2b3e\" stroke-width=\"7\" stroke-linejoin=\"round\"/>\n    <path d=\"M700 135 L1150 395 L1108 548 L700 315 Z\" fill=\"url(#sem-roof-right)\" stroke=\"#172638\" stroke-width=\"7\" stroke-linejoin=\"round\"/>\n    <path d=\"M250 395 L700 135 L1150 395\" fill=\"none\" stroke=\"#7d8da0\" stroke-width=\"9\" stroke-linecap=\"round\"/>\n    <path d=\"M290 550 L700 315 L1108 548\" fill=\"none\" stroke=\"#142337\" stroke-width=\"10\" opacity=\".6\"/>\n  </g>\n\n  <!-- Solar array integrated into left roof plane -->\n  <g id=\"solar\">\n    <path d=\"M340 386 L665 198 L665 293 L365 465 Z\" fill=\"url(#sem-panel)\" stroke=\"#a9bfce\" stroke-width=\"6\" stroke-linejoin=\"round\"/>\n    <path d=\"M340 386 L665 198 L665 293 L365 465 Z\" fill=\"url(#sem-panel-grid)\" opacity=\".95\"/>\n    <path d=\"M340 386 L665 198 L665 293 L365 465 Z\" fill=\"none\" stroke=\"#d0dce5\" stroke-width=\"4\" opacity=\".8\"/>\n    <path d=\"M421 420 L421 339 M502 373 L502 293 M583 327 L583 247\" stroke=\"#a9bfce\" stroke-width=\"3\" opacity=\".7\"/>\n    <path d=\"M346 382 L663 292 M369 438 L663 270\" stroke=\"#a9bfce\" stroke-width=\"3\" opacity=\".7\"/>\n  </g>\n\n  <!-- House windows are isolated for later day/night lighting -->\n  <g id=\"windows\">\n    <g class=\"sem-window\">\n      <path d=\"M350 570 L410 535 L410 625 L350 660 Z\"/>\n      <path d=\"M465 505 L525 470 L525 560 L465 595 Z\"/>\n      <path d=\"M575 442 L635 408 L635 498 L575 532 Z\"/>\n      <path d=\"M770 405 L835 442 L835 532 L770 495 Z\"/>\n      <path d=\"M885 470 L950 507 L950 597 L885 560 Z\"/>\n      <path d=\"M1000 535 L1065 572 L1065 662 L1000 625 Z\"/>\n    </g>\n    <g class=\"sem-window-frame\">\n      <path d=\"M350 570 L410 535 L410 625 L350 660 Z M380 553V643 M350 615L410 580\"/>\n      <path d=\"M465 505 L525 470 L525 560 L465 595 Z M495 488V578 M465 560L525 525\"/>\n      <path d=\"M575 442 L635 408 L635 498 L575 532 Z M605 425V515 M575 497L635 463\"/>\n      <path d=\"M770 405 L835 442 L835 532 L770 495 Z M802 423V513 M770 450L835 487\"/>\n      <path d=\"M885 470 L950 507 L950 597 L885 560 Z M917 488V578 M885 515L950 552\"/>\n      <path d=\"M1000 535 L1065 572 L1065 662 L1000 625 Z M1032 553V643 M1000 580L1065 617\"/>\n    </g>\n  </g>\n\n  <!-- Entry door and facade details -->\n  <g id=\"entrance\">\n    <path d=\"M735 542 L805 582 L805 705 L735 665 Z\" fill=\"#34475c\" stroke=\"#6e8093\" stroke-width=\"6\"/>\n    <path d=\"M752 558 L788 578 L788 686 L752 666 Z\" fill=\"#91a5b8\" opacity=\".55\"/>\n    <circle cx=\"778\" cy=\"623\" r=\"5\" fill=\"#f3d9a1\"/>\n    <path d=\"M290 550L700 315L1108 548\" fill=\"none\" stroke=\"#8190a2\" stroke-width=\"5\" opacity=\".4\"/>\n  </g>\n\n  <!-- Exterior battery and inverter mounted on the right facade -->\n  <g id=\"battery\">\n    <path d=\"M887 670 L959 639 Q970 635 970 650 L970 760 L887 795 Z\" fill=\"url(#sem-battery)\" stroke=\"#263b50\" stroke-width=\"6\"/>\n    <path d=\"M887 670 L959 639 Q970 635 970 650 L970 760 L887 795 Z\" fill=\"none\" stroke=\"#8197ac\" stroke-width=\"3\"/>\n    <path d=\"M917 691 L946 680 L931 714 L950 707 L908 765 L920 727 L902 733 Z\" fill=\"#70d2ec\"/>\n    <path d=\"M905 677 L950 658\" stroke=\"#9db0c1\" stroke-width=\"4\" opacity=\".55\"/>\n  </g>\n\n  <g id=\"inverter\">\n    <path d=\"M1000 619 L1056 595 Q1068 591 1068 606 L1068 708 L1000 737 Z\" fill=\"#1b2b3e\" stroke=\"#53677e\" stroke-width=\"5\"/>\n    <rect x=\"1018\" y=\"630\" width=\"34\" height=\"13\" rx=\"4\" fill=\"#8bb4ca\" opacity=\".8\" transform=\"skewY(-23)\"/>\n    <circle cx=\"1033\" cy=\"668\" r=\"7\" fill=\"#57c3e8\"/>\n    <path d=\"M1017 691 L1050 677 M1017 706 L1050 692\" stroke=\"#71859a\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n  </g>\n\n  <!-- Car and wallbox form one optional EV equipment group -->\n  <g id=\"ev-equipment\">\n    <g id=\"wallbox\">\n      <path d=\"M405 638 L448 656 L448 722 L405 704 Z\" fill=\"#26394e\" stroke=\"#8ca0b5\" stroke-width=\"5\"/>\n      <rect x=\"416\" y=\"654\" width=\"21\" height=\"12\" rx=\"3\" fill=\"#7ed6ee\" transform=\"skewY(22)\"/>\n      <circle cx=\"428\" cy=\"688\" r=\"5\" fill=\"#67d2eb\"/>\n      <path d=\"M448 686 C470 701 464 741 438 750\" fill=\"none\" stroke=\"#34485f\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    </g>\n    <g id=\"car\">\n      <path d=\"M100 672 Q118 631 171 615 L252 599 Q291 597 324 630 L366 670 L366 723 L331 745 L147 767 L98 734 Z\" fill=\"url(#sem-car)\" stroke=\"#52657b\" stroke-width=\"7\" stroke-linejoin=\"round\"/>\n      <path d=\"M158 621 L237 606 Q268 603 290 627 L322 657 L133 683 Z\" fill=\"url(#sem-glass)\" stroke=\"#647a90\" stroke-width=\"5\"/>\n      <path d=\"M241 608 L279 626 L308 660 L204 674 L185 615 Z\" fill=\"#6f8ba2\" opacity=\".65\"/>\n      <path d=\"M100 689 L366 679 L366 718 L100 742 Z\" fill=\"#d1dbe4\" opacity=\".8\"/>\n      <path d=\"M119 695 L143 691 M343 685 L360 682\" stroke=\"#f3d7a0\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n      <circle cx=\"157\" cy=\"744\" r=\"31\" fill=\"#1e2a39\" stroke=\"#73859a\" stroke-width=\"8\"/>\n      <circle cx=\"157\" cy=\"744\" r=\"12\" fill=\"#c6d0d9\"/>\n      <circle cx=\"309\" cy=\"725\" r=\"31\" fill=\"#1e2a39\" stroke=\"#73859a\" stroke-width=\"8\"/>\n      <circle cx=\"309\" cy=\"725\" r=\"12\" fill=\"#c6d0d9\"/>\n    </g>\n  </g>\n\n  <!-- External grid connection -->\n  <g id=\"grid\">\n    <path d=\"M1247 400 L1247 550\" stroke=\"#465b72\" stroke-width=\"12\" stroke-linecap=\"round\"/>\n    <path d=\"M1202 423H1292 M1215 447H1279 M1228 470H1266\" fill=\"none\" stroke=\"#8293a5\" stroke-width=\"7\" stroke-linecap=\"round\"/>\n    <path d=\"M1247 470L1192 510 M1247 470L1302 510\" fill=\"none\" stroke=\"#8293a5\" stroke-width=\"6\"/>\n    <path d=\"M1192 510 L1192 570\" stroke=\"#465b72\" stroke-width=\"8\"/>\n    <rect x=\"1162\" y=\"557\" width=\"60\" height=\"82\" rx=\"7\" fill=\"#26394e\" stroke=\"#71869c\" stroke-width=\"5\"/>\n    <rect x=\"1173\" y=\"569\" width=\"38\" height=\"23\" rx=\"3\" fill=\"#7194ac\"/>\n    <path d=\"M1180 609H1204\" stroke=\"#8fa2b5\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n  </g>\n\n  <!-- Separate fixed tracks and animated energy pulses -->\n  <g id=\"energy-paths\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path class=\"energy-track\" d=\"M650 292 C690 350 740 430 812 600\"/>\n    <path id=\"flow-solar\" class=\"energy-flow solar-flow\" d=\"M650 292 C690 350 740 430 812 600\"/>\n    <path class=\"energy-track\" d=\"M887 721 C830 727 782 710 730 690\"/>\n    <path id=\"flow-battery\" class=\"energy-flow battery-flow\" d=\"M887 721 C830 727 782 710 730 690\"/>\n    <path class=\"energy-track\" d=\"M1162 598 C1118 585 1085 570 1050 560\"/>\n    <path id=\"flow-grid\" class=\"energy-flow grid-flow\" d=\"M1162 598 C1118 585 1085 570 1050 560\"/>\n    <path class=\"energy-track\" d=\"M730 690 C790 670 850 655 900 640\"/>\n    <path id=\"flow-home\" class=\"energy-flow home-flow\" d=\"M730 690 C790 670 850 655 900 640\"/>\n    <path class=\"energy-track\" d=\"M448 686 C423 682 400 682 366 690\"/>\n    <path id=\"flow-ev\" class=\"energy-flow ev-flow\" d=\"M448 686 C423 682 400 682 366 690\"/>\n  </g>\n</svg>";

const CARD_VERSION = "0.3.0";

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

  _descriptor(x, y, leaderStartX, leaderStartY, targetX, targetY, label, value, entityId) {
    const safeLabel = this._escape(label);
    const safeValue = this._escape(value);
    const clickable = entityId ? "descriptor-clickable" : "";

    return `
      <g class="descriptor ${clickable}" data-entity="${entityId ? this._escape(entityId) : ""}">
        <text class="descriptor-value" x="${x}" y="${y}" text-anchor="start">${safeValue}</text>
        <text class="descriptor-label" x="${x}" y="${y + 38}" text-anchor="start">${safeLabel}</text>
        <path class="descriptor-leader" d="M${leaderStartX} ${leaderStartY} L${targetX} ${targetY}"/>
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
      this._descriptor(70, 105, 190, 155, 505, 340, "Solar", powerLabel(solar), c.solar_entity),
      this._descriptor(605, 92, 705, 148, 710, 645, "Home", powerLabel(home), c.home_entity),
      this._descriptor(1130, 105, 1220, 155, 1245, 550, "Grid", gridDescription, c.grid_entity),
      this._descriptor(60, 805, 220, 790, 420, 690, "EV charger", powerLabel(ev), c.ev_entity),
      this._descriptor(1050, 805, 1170, 790, 930, 720, "Battery", batteryDescription, c.battery_entity)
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
          fill: #d7e5ed;
          stroke: #42566c;
          stroke-width: 10;
          opacity: .96;
        }

        #sem-scene .sem-window-frame {
          fill: none;
          stroke: #53677d;
          stroke-width: 7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        #sem-scene .sem-window-small {
          fill: #d7e5ed;
          stroke: #42566c;
          stroke-width: 8;
          opacity: .92;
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
          font-size: 45px;
          font-weight: 600;
          letter-spacing: -.5px;
        }

        .descriptor-label {
          fill: var(--secondary-text-color);
          font-size: 30px;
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
          fill: #d9e8ef;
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
          <svg id="descriptor-overlay" viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid meet" aria-label="Energy values">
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
