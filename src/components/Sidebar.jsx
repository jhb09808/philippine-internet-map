import { regionData, nationalAverages, historicalData } from '../data/regionData'

function Sidebar({ selectedRegion, compareMode, compareRegions }) {
  if (compareMode) {
    return (
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Compare Mode</h2>
        </div>
        <div className="sidebar-content">
          <p className="compare-instructions">
            {compareRegions.length === 0 && "Select two regions on the map to compare them."}
            {compareRegions.length === 1 && `Selected: ${regionData[compareRegions[0]]?.name}. Select one more region.`}
            {compareRegions.length === 2 && "Comparison ready!"}
          </p>
          {compareRegions.length > 0 && (
            <div className="selected-regions">
              {compareRegions.map(r => (
                <span key={r} className="region-tag">{regionData[r]?.name}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  if (!selectedRegion) {
    return (
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Philippines Internet Access</h2>
          <span className="year-badge">2024</span>
        </div>
        
        <div className="sidebar-content">
          <div className="national-stats">
            <h3>National Overview</h3>
            
            <div className="stat-card highlight">
              <div className="stat-value">{nationalAverages.householdAccess}%</div>
              <div className="stat-label">Household Internet Access</div>
              <div className="stat-change positive">
                +{(nationalAverages.householdAccess - historicalData[2019].householdAccess).toFixed(1)}% since 2019
              </div>
            </div>

            <div className="stat-grid">
              <div className="stat-card">
                <div className="stat-value">{(nationalAverages.totalInternetUsers / 1000000).toFixed(1)}M</div>
                <div className="stat-label">Internet Users</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">₱{nationalAverages.avgMonthlySpend.toLocaleString()}</div>
                <div className="stat-label">Avg Monthly Spend</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{nationalAverages.avgDailyHours}hrs</div>
                <div className="stat-label">Daily Usage</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{nationalAverages.individualUsers}%</div>
                <div className="stat-label">Individual Users</div>
              </div>
            </div>

            <div className="insight-box">
              <h4>📊 Key Insight</h4>
              <p>
                Internet access nearly tripled since 2019, while costs dropped by ₱211. 
                However, BARMM (27.7%) and Zamboanga Peninsula (21.2%) remain significantly underconnected.
              </p>
            </div>
          </div>
          
          <p className="hint">Click a region on the map to see details</p>
        </div>
      </div>
    )
  }

  const data = regionData[selectedRegion]
  if (!data) return null

  const vsNational = {
    householdAccess: data.householdAccess - nationalAverages.householdAccess,
    individualUsers: data.individualUsers - nationalAverages.individualUsers,
    avgMonthlySpend: data.avgMonthlySpend - nationalAverages.avgMonthlySpend,
    avgDailyHours: data.avgDailyHours - nationalAverages.avgDailyHours
  }

  const formatDiff = (val, prefix = '', suffix = '') => {
    const sign = val >= 0 ? '+' : ''
    return `${sign}${val.toFixed(1)}${suffix} vs national`
  }

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>{data.name}</h2>
        <span className="region-code">{selectedRegion}</span>
      </div>
      
      <div className="sidebar-content">
        <p className="region-description">{data.description}</p>

        <div className="stat-card highlight">
          <div className="stat-value">{data.householdAccess}%</div>
          <div className="stat-label">Household Internet Access</div>
          <div className={`stat-change ${vsNational.householdAccess >= 0 ? 'positive' : 'negative'}`}>
            {formatDiff(vsNational.householdAccess, '', '%')}
          </div>
        </div>

        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-value">{data.individualUsers}%</div>
            <div className="stat-label">Individual Users</div>
            <div className={`stat-change small ${vsNational.individualUsers >= 0 ? 'positive' : 'negative'}`}>
              {formatDiff(vsNational.individualUsers, '', '%')}
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-value">₱{data.avgMonthlySpend.toLocaleString()}</div>
            <div className="stat-label">Monthly Spend</div>
            <div className={`stat-change small ${vsNational.avgMonthlySpend <= 0 ? 'positive' : 'negative'}`}>
              {vsNational.avgMonthlySpend >= 0 ? '+' : ''}₱{vsNational.avgMonthlySpend.toFixed(0)} vs national
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-value">{data.avgDailyHours}hrs</div>
            <div className="stat-label">Daily Usage</div>
            <div className={`stat-change small ${vsNational.avgDailyHours >= 0 ? 'positive' : 'negative'}`}>
              {formatDiff(vsNational.avgDailyHours, '', 'hrs')}
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-value">{(data.population / 1000000).toFixed(1)}M</div>
            <div className="stat-label">Population</div>
          </div>
        </div>

        <div className="connection-type">
          <h4>Primary Connection</h4>
          <span className="connection-badge">{data.primaryConnection}</span>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
