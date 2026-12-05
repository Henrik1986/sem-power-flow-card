# SEM Power Flow Card

A custom Home Assistant Lovelace card for visualizing household energy flows.

## Project status

Early development. Version 0.1.0 is a functional starting point, but it has not yet been validated in a live Home Assistant dashboard.

## Current features

- Solar production
- Grid import and export
- Battery charging and discharging
- Battery state of charge
- EV charging power
- Animated energy-flow paths with power-dependent animation speed
- Home Assistant theme variables
- Power entities reported in W or kW

## Planned features

- Day/night appearance using the Sun integration
- Weather appearance based on a configured weather entity's state
- Illuminated windows at night
- Visual configuration editor

## Manual installation for development

1. Copy `sem-power-flow-card.js` to your Home Assistant `www` directory.
2. Add a dashboard resource:
   - URL: `/local/sem-power-flow-card.js`
   - Resource type: `JavaScript Module`
3. Add the card to a dashboard using the YAML below.

## Configuration

```yaml
type: custom:sem-power-flow-card
name: SEM Power Flow
solar_entity: sensor.solar_power
grid_entity: sensor.grid_power
battery_entity: sensor.battery_power
battery_soc_entity: sensor.battery_soc
ev_entity: sensor.ev_charging_power

# Set to "negative" if grid import is represented by a negative value.
grid_import_when: positive

# Set to "negative" if battery charging is represented by a negative value.
battery_charging_when: positive

show_values: true
```

The solar and EV values are treated as absolute power values. Grid and battery direction are determined by the sign settings above. Power entities with a `kW` unit are converted to W for display and animation.

## Design

The card uses an original SVG illustration and independently written code. Existing power-flow cards may be used as functional references, but their source code and graphic assets will not be copied.

## License

MIT. See [LICENSE](LICENSE).
