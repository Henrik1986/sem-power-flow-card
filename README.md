# SEM Power Flow Card

A Home Assistant Lovelace card for visualizing household energy flows.

## Development branch

This branch, `feature/power-flow-card-base`, replaces the earlier prototype renderer with an adaptation of the working architecture from [LordGuenni/power-flow-card](https://github.com/LordGuenni/power-flow-card).

The aim is to retain the proven house composition, layered SVG rendering, animated power paths, descriptor layout, unit formatting, theme handling, and visual configuration form, then extend it for SEM.

## Current base features

- Layered house illustration with solar panels, windows, battery, inverter, and car
- Separate animated SVG power paths for solar, battery, grid import/export, and EV
- Power-dependent animation speed and configurable threshold
- Reversible grid and battery flow direction
- Primary and secondary descriptors
- Unit normalization and configurable value formatting
- Home Assistant light/dark theme handling
- Visual configuration form

## SEM entity mapping

The card accepts the upstream `entities` configuration and the simpler SEM fields.

### SEM fields

```yaml
type: custom:sem-power-flow-card
name: SEM Power Flow

solar_entity: sensor.solar_power
grid_entity: sensor.grid_power
grid_import_when: positive

battery_entity: sensor.battery_power
battery_charging_when: positive
battery_soc_entity: sensor.battery_soc

ev_entity: sensor.ev_charging_power
home_entity: sensor.home_power

threshold: 10
dynamic_speed_enabled: true
```

For `grid_import_when` and `battery_charging_when`, use `positive` or `negative` to describe which sign represents import/charging.

### Upstream-compatible entities format

```yaml
type: custom:sem-power-flow-card
entities:
  solar_power: sensor.solar_power
  grid_import_power: sensor.grid_import_power
  grid_export_power: sensor.grid_export_power
  ev_charge_power: sensor.ev_charging_power
  battery_charge_power: sensor.battery_charge_power
  battery_discharge_power: sensor.battery_discharge_power
```

## Manual development installation

Copy `sem-power-flow-card.js` into Home Assistant's `www` directory and register it as a JavaScript Module resource:

- URL: `/local/sem-power-flow-card.js`
- Resource type: `JavaScript Module`

This branch is for development and has not been released through HACS.

## Planned SEM additions

- Show the EV/car equipment only when an EV charger is configured
- Day/night appearance using `sun.sun`
- Weather animation based on the configured weather entity state
- Window illumination at night
- SEM-specific descriptor and entity defaults

## Upstream attribution

See [UPSTREAM_NOTICES.md](UPSTREAM_NOTICES.md) for source and artwork attribution and the licensing items that need to be verified before a public release.
