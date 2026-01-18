import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet'
import { useEffect, useRef } from 'react'
import philippinesGeoJSON from '../data/philippines-regions.json'
import { regionData } from '../data/regionData'

// Color scale based on metric value
const getColor = (value, metric) => {
  // Define ranges for each metric
  const ranges = {
    householdAccess: [25, 35, 45, 55, 65],
    individualUsers: [45, 55, 65, 70, 75],
    avgMonthlySpend: [600, 800, 950, 1100, 1200],
    avgDailyHours: [3.5, 4.0, 4.5, 5.0, 5.5]
  }
  
  const r = ranges[metric]
  
  // Red to Green gradient (red = low, green = high)
  if (value <= r[0]) return '#d73027'
  if (value <= r[1]) return '#fc8d59'
  if (value <= r[2]) return '#fee08b'
  if (value <= r[3]) return '#d9ef8b'
  if (value <= r[4]) return '#91cf60'
  return '#1a9850'
}

function Map({ selectedRegion, compareRegions, compareMode, onRegionClick, metric }) {
  const geoJsonRef = useRef()

  const style = (feature) => {
    const regionName = feature.properties.name
    const data = regionData[regionName]
    const isSelected = selectedRegion === regionName
    const isComparing = compareRegions.includes(regionName)
    
    let fillColor = '#ccc'
    if (data) {
      fillColor = getColor(data[metric], metric)
    }

    return {
      fillColor: fillColor,
      weight: isSelected || isComparing ? 3 : 1,
      opacity: 1,
      color: isSelected ? '#000' : isComparing ? '#0066cc' : '#666',
      fillOpacity: isSelected || isComparing ? 0.9 : 0.7
    }
  }

  const onEachFeature = (feature, layer) => {
    const regionName = feature.properties.name
    const data = regionData[regionName]
    
    if (data) {
      layer.bindTooltip(`
        <strong>${data.name}</strong><br/>
        Household Access: ${data.householdAccess}%
      `, { sticky: true })
    }

    layer.on({
      click: () => onRegionClick(regionName),
      mouseover: (e) => {
        const layer = e.target
        layer.setStyle({
          weight: 3,
          color: '#333'
        })
      },
      mouseout: (e) => {
        if (geoJsonRef.current) {
          geoJsonRef.current.resetStyle(e.target)
        }
      }
    })
  }

  // Update styles when selection changes
  useEffect(() => {
    if (geoJsonRef.current) {
      geoJsonRef.current.setStyle(style)
    }
  }, [selectedRegion, compareRegions, metric])

  return (
    <MapContainer
      center={[12.5, 122.0]}
      zoom={5.5}
      style={{ height: '100%', width: '100%', background: '#1a1a2e' }}
      zoomControl={true}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      <GeoJSON
        ref={geoJsonRef}
        data={philippinesGeoJSON}
        style={style}
        onEachFeature={onEachFeature}
      />
    </MapContainer>
  )
}

export default Map
