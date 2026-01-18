function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">🌐</span>
          <div className="logo-text">
            <h1>Koneksyon</h1>
            <span className="tagline">Philippine Internet Access Map</span>
          </div>
        </div>
        <nav className="header-nav">
          <a href="https://psa.gov.ph/statistics/nicths" target="_blank" rel="noopener noreferrer">
            Data Source
          </a>
          <a href="https://github.com/jeromebustarga" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
