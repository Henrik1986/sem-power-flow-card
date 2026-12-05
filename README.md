# SEM Power Flow Card

A custom Home Assistant Lovelace card for visualizing household energy flows.

## Project status

Early development. Version 0.2.1 uses a standalone card file with an embedded, layered SVG scene. The visual design is an original implementation guided by the composition and component layout of LordGuenni's Power Flow Card. Its source code and SVG artwork are not copied.

## Current structure

```text
sem-power-flow-card/
├── sem-power-flow-card.js
├── package.json
├── hacs.json
└── src/
    └── scene.js
```

The SVG source is maintained separately in `src/scene.js`, while the published card file contains the bundled SVG so Home Assistant can load it as a single JavaScript resource.

## Current card features

- Layered illustrated home scene
- Solar panels, grid connection, inverter, battery, and parked EV
- Separate energy-flow paths for solar, grid, battery, home, and EV
- Animated pulses with power-dependent animation speed
- Solar, grid, battery, EV, and home descriptors
- Home Assistant light/dark theme styling
- Power entities reported in W or kW

## Planned features

- Hide the EV charging equipment when no EV charger is configured
- Day/night appearance using the Sun integration
- Weather effects based on a configured weather entity's state
- Window illumination at night
- Visual configuration editor

## Manual installation

For a manual development installation, copy **only** `sem-power-flow-card.js` to your Home Assistant `www` directory and register it as a JavaScript Module resource:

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

The card's composition and component arrangement are guided by [LordGuenni/power-flow-card](https://github.com/LordGuenni/power-flow-card). SEM maintains its own implementation and original SVG artwork.

## License

MIT. See [LICENSE](LICENSE).
