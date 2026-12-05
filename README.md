# SEM Power Flow Card

A custom Home Assistant Lovelace card for visualizing household energy flows.

## Project status

Early development. Version 0.3.0 introduces a new original isometric house illustration and a revised layout for the energy values. The visual direction is inspired by the Homey Energy 3D home presentation; its artwork and implementation are not copied.

## Current structure

```text
sem-power-flow-card/
├── sem-power-flow-card.js
├── package.json
├── hacs.json
└── src/
    └── scene.js
```

The layered SVG source is maintained in `src/scene.js`. The published `sem-power-flow-card.js` contains the bundled SVG so Home Assistant can load it as a single JavaScript resource.

## Current card features

- Original isometric home illustration
- Rooftop solar panels
- Grid connection and meter
- Exterior battery and inverter
- EV and wallbox shown in the illustrated scene
- Separate energy-flow paths for solar, grid, battery, home, and EV
- Animated pulses with power-dependent animation speed
- Solar, grid, battery, EV, and home descriptors
- Home Assistant light/dark theme styling
- Power entities reported in W or kW

## Planned features

- Hide EV and wallbox graphics when no EV charger is configured
- Day/night appearance using the Sun integration
- Weather effects based on a configured weather entity's state
- Window illumination at night
- Visual configuration editor

## Manual installation

Copy **only** `sem-power-flow-card.js` to your Home Assistant `www` directory and register it as a JavaScript Module resource:

- URL: `/local/sem-power-flow-card.js`
- Resource type: `JavaScript Module`

## Configuration

```yaml
type: custom:sem-power-flow-card
name: SEM Power Flow
solar_entity: sensor.solar_power
grid_entity: sensor.grid_power
battery_entity: sensor.battery_power
battery_soc_entity: sensor.battery_soc
ev_entity: sensor.ev_charging_power
home_entity: sensor.home_power
grid_import_when: positive
battery_charging_when: positive
threshold: 10
show_values: true
```

The solar and EV values are treated as absolute power values. Grid and battery direction are determined by the sign settings above. Power entities with a `kW` unit are converted to W for display and animation.

## Design reference

The composition is inspired by [Homey Energy](https://support.homey.app/hc/en-us/articles/19383696079132-Understanding-the-Homey-Energy-tab). SEM maintains its own implementation and original SVG artwork.

## License

MIT. See [LICENSE](LICENSE).
