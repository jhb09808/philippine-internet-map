function Legend({ metric }) {
  const legends = {
    householdAccess: {
      title: 'Household Access',
      unit: '%',
      ranges: ['<25%', '25-35%', '35-45%', '45-55%', '55-65%', '>65%']
    },
    individualUsers: {
      title: 'Individual Users',
      unit: '%',
      ranges: ['<45%', '45-55%', '55-65%', '65-70%', '70-75%', '>75%']
    },
    avgMonthlySpend: {
      title: 'Monthly Spend',
      unit: '₱',
      ranges: ['<₱600', '₱600-800', '₱800-950', '₱950-1.1K', '₱1.1-1.2K', '>₱1.2K']
    },
    avgDailyHours: {
      title: 'Daily Usage',
      unit: 'hrs',
      ranges: ['<3.5h', '3.5-4h', '4-4.5h', '4.5-5h', '5-5.5h', '>5.5h']
    }
  }

  const colors = ['#d73027', '#fc8d59', '#fee08b', '#d9ef8b', '#91cf60', '#1a9850']
  const legend = legends[metric]

  return (
    <div className="legend">
      <h4>{legend.title}</h4>
      <div className="legend-scale">
        {colors.map((color, i) => (
          <div key={i} className="legend-item">
            <span className="legend-color" style={{ backgroundColor: color }}></span>
            <span className="legend-label">{legend.ranges[i]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Legend
