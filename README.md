# Koneksyon — Philippine Internet Access Map

An interactive map visualizing internet connectivity disparities across Philippine regions.

![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=flat&logo=leaflet&logoColor=white)

## Features

- **Interactive Map** — Click regions to see detailed connectivity statistics
- **Multiple Metrics** — View household access, individual users, monthly spend, daily usage
- **Compare Mode** — Select two regions for side-by-side comparison
- **Color-coded Visualization** — Instantly see connectivity disparities across the archipelago

## Data Source

All data comes from the **2024 National Information and Communications Technology Household Survey (NICTHS)**, jointly conducted by the Philippine Statistics Authority (PSA) and the Department of Information and Communications Technology (DICT).

Key findings:
- 48.8% of households have internet access (up from 17.7% in 2019)
- 67.3% of individuals aged 10+ use the internet
- NCR leads at 68.7% household access; BARMM trails at 27.7%
- Average monthly internet spending dropped to ₱1,069 (from ₱1,281 in 2019)

## Tech Stack

- **React** + Vite
- **Leaflet** + React-Leaflet for mapping
- **GeoJSON** for region boundaries

## Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open `http://localhost:5173`

## Project Structure

```
philippine-internet-map/
├── src/
│   ├── components/
│   │   ├── Map.jsx          # Leaflet map with GeoJSON
│   │   ├── Sidebar.jsx      # Region details panel
│   │   ├── Legend.jsx       # Color scale legend
│   │   ├── ComparePanel.jsx # Region comparison view
│   │   └── Header.jsx
│   ├── data/
│   │   ├── regionData.js    # 2024 NICTHS statistics
│   │   └── philippines-regions.json
│   ├── App.jsx
│   └── App.css
└── package.json
```

## Why This Matters

The digital divide in the Philippines remains stark. While NCR enjoys near-70% household connectivity, regions like BARMM and Zamboanga Peninsula remain below 30%. This visualization makes that gap tangible and explorable.

---

Built by Jerome Bustarga
