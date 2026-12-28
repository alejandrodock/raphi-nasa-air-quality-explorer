# Raphi — NASA Air Quality & Atmospheric Forecast Explorer

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Stack: React 18 · TypeScript · Tailwind · Leaflet](https://img.shields.io/badge/Stack-React%2018%20%7C%20TypeScript%20%7C%20Leaflet-61DAFB.svg)]()
[![Challenge: NASA Space Apps](https://img.shields.io/badge/Hackathon-NASA%20Space%20Apps-0B3D91.svg)]()

**Raphi** is an interactive web application built for the **NASA Space Apps Challenge** bringing together hyperlocal air-quality insights, interactive geospatial mapping (**Leaflet / OpenStreetMap**), short-term atmospheric forecasting, and educational resources referencing **NASA TEMPO**, **Earth Observatory**, **Aura**, and **Giovanni** open datasets.

---

## Live Application Screenshots

| Landing Page | Local Atmospheric Conditions Dashboard |
| :---: | :---: |
| ![Raphi Landing Page](docs/screenshots/raphi-landing.png) | ![Raphi Climate Dashboard](docs/screenshots/raphi-dashboard.png) |

---

## Key Features

- **Atmospheric Overview (`ClimateView`)**: Live-style cards for temperature, humidity, wind, barometric pressure, solar irradiance, and cloud cover with real-time health advisories and 24-hour trend curves.
- **Interactive Geospatial Map (`MapView`)**: React-Leaflet air-quality monitoring map explorer.
- **Short-Term Forecast (`ForecastView`)**: Multi-horizon atmospheric advisory view.
- **Educational Hub (`EducationalView`)**: Curated portal linking directly to NASA Earth Science missions and open data tools.

---

## Local Development

```bash
npm install
npm run dev         # Launch local Vite dev server
npm run typecheck   # TypeScript validation
npm run build       # Production bundle
```

---

## Author & License

Developed by **Ivan Alejandro Mendoza Mendoza** (`iamendoza@ieee.org`). Licensed under the [MIT License](LICENSE).
