import { useState } from 'react'
import Map from './components/Map'
import Sidebar from './components/Sidebar'
import Legend from './components/Legend'
import ComparePanel from './components/ComparePanel'
import Header from './components/Header'
import { regionData, nationalAverages } from './data/regionData'
import './App.css'

function App() {
  const [selectedRegion, setSelectedRegion] = useState(null)
  const [compareMode, setCompareMode] = useState(false)
  const [compareRegions, setCompareRegions] = useState([])
  const [metric, setMetric] = useState('householdAccess')

  const handleRegionClick = (regionName) => {
    if (compareMode) {
      if (compareRegions.includes(regionName)) {
        setCompareRegions(compareRegions.filter(r => r !== regionName))
      } else if (compareRegions.length < 2) {
        setCompareRegions([...compareRegions, regionName])
      }
    } else {
      setSelectedRegion(regionName === selectedRegion ? null : regionName)
    }
  }

  const toggleCompareMode = () => {
    setCompareMode(!compareMode)
    setCompareRegions([])
    setSelectedRegion(null)
  }

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <div className="map-container">
          <Map 
            selectedRegion={selectedRegion}
            compareRegions={compareRegions}
            compareMode={compareMode}
            onRegionClick={handleRegionClick}
            metric={metric}
          />
          <Legend metric={metric} />
        </div>

        <div className="sidebar-container">
          <div className="metric-selector">
            <label>Color by:</label>
            <select value={metric} onChange={(e) => setMetric(e.target.value)}>
              <option value="householdAccess">Household Access (%)</option>
              <option value="individualUsers">Individual Users (%)</option>
              <option value="avgMonthlySpend">Monthly Spend (₱)</option>
              <option value="avgDailyHours">Daily Usage (hours)</option>
            </select>
          </div>

          <button 
            className={`compare-btn ${compareMode ? 'active' : ''}`}
            onClick={toggleCompareMode}
          >
            {compareMode ? '✕ Exit Compare' : '⚖ Compare Regions'}
          </button>

          {compareMode && compareRegions.length === 2 ? (
            <ComparePanel regions={compareRegions} />
          ) : (
            <Sidebar 
              selectedRegion={selectedRegion} 
              compareMode={compareMode}
              compareRegions={compareRegions}
            />
          )}
        </div>
      </main>

      <footer className="footer">
        <p>
          Data: <a href="https://psa.gov.ph" target="_blank" rel="noopener noreferrer">2024 NICTHS</a> — 
          Philippine Statistics Authority
        </p>
      </footer>
    </div>
  )
}

export default App
