import { regionData } from '../data/regionData'

function ComparePanel({ regions }) {
  const [region1, region2] = regions.map(r => regionData[r])
  
  if (!region1 || !region2) return null

  const metrics = [
    { key: 'householdAccess', label: 'Household Access', unit: '%', higherBetter: true },
    { key: 'individualUsers', label: 'Individual Users', unit: '%', higherBetter: true },
    { key: 'avgMonthlySpend', label: 'Monthly Spend', unit: '₱', higherBetter: false },
    { key: 'avgDailyHours', label: 'Daily Usage', unit: 'hrs', higherBetter: true },
    { key: 'population', label: 'Population', unit: 'M', higherBetter: null, divide: 1000000 }
  ]

  return (
    <div className="compare-panel">
      <h3>Region Comparison</h3>
      
      <div className="compare-header">
        <div className="compare-region region-1">
          <span className="region-indicator"></span>
          {region1.name}
        </div>
        <div className="vs">VS</div>
        <div className="compare-region region-2">
          <span className="region-indicator"></span>
          {region2.name}
        </div>
      </div>

      <div className="compare-metrics">
        {metrics.map(({ key, label, unit, higherBetter, divide }) => {
          const val1 = divide ? region1[key] / divide : region1[key]
          const val2 = divide ? region2[key] / divide : region2[key]
          
          let winner = null
          if (higherBetter !== null) {
            winner = higherBetter 
              ? (val1 > val2 ? 1 : val1 < val2 ? 2 : null)
              : (val1 < val2 ? 1 : val1 > val2 ? 2 : null)
          }

          return (
            <div key={key} className="compare-row">
              <div className={`compare-value ${winner === 1 ? 'winner' : ''}`}>
                {unit === '₱' ? `₱${val1.toLocaleString()}` : `${val1.toFixed(1)}${unit === 'M' ? 'M' : ''}`}
                {unit === '%' && '%'}
                {unit === 'hrs' && 'hrs'}
              </div>
              <div className="compare-label">{label}</div>
              <div className={`compare-value ${winner === 2 ? 'winner' : ''}`}>
                {unit === '₱' ? `₱${val2.toLocaleString()}` : `${val2.toFixed(1)}${unit === 'M' ? 'M' : ''}`}
                {unit === '%' && '%'}
                {unit === 'hrs' && 'hrs'}
              </div>
            </div>
          )
        })}
      </div>

      <div className="compare-insight">
        <h4>Gap Analysis</h4>
        <p>
          {region1.name} has {Math.abs(region1.householdAccess - region2.householdAccess).toFixed(1)}% 
          {region1.householdAccess > region2.householdAccess ? ' higher' : ' lower'} household 
          internet access than {region2.name}.
        </p>
        {region1.primaryConnection !== region2.primaryConnection && (
          <p className="connection-diff">
            Different infrastructure: {region1.name} relies on {region1.primaryConnection}, 
            while {region2.name} uses {region2.primaryConnection}.
          </p>
        )}
      </div>
    </div>
  )
}

export default ComparePanel
