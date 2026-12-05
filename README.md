# SEM Power Flow Card

A custom Home Assistant Lovelace card for visualizing household energy flows.

## Project status

Under active development. The card is not ready for installation yet.

## Goals

- Visualize solar production, grid import/export, battery charging/discharging, and EV charging.
- Show animated energy-flow paths with animation speed related to power.
- Support Home Assistant light and dark themes.
- Provide configurable entities and card settings.
- Add day/night appearance using the Sun integration.
- Add weather appearance using the state of a configured weather entity.
- Illuminate the house windows at night.

## Design

The card will use an original SVG illustration and independently written code. Existing power-flow cards may be used as functional references, but their source code and graphic assets will not be copied.

## Development

The initial implementation will focus on the core power-flow visualization. Day/night and weather effects will be added after the base card is working.

## License

MIT. See [LICENSE](LICENSE).
