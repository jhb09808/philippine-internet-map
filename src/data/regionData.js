// Data Source: 2024 National Information and Communications Technology Household Survey (NICTHS)
// Philippine Statistics Authority (PSA) and Department of Information and Communications Technology (DICT)
// Released: July 2025

export const regionData = {
  // National Capital Region
  "NCR": {
    name: "National Capital Region",
    fullName: "NCR - Metro Manila",
    householdAccess: 68.7,
    individualUsers: 79.3,
    avgMonthlySpend: 1290.90,
    avgDailyHours: 6.1,
    primaryConnection: "Fixed Wired Broadband",
    population: 13484462,
    description: "The most connected region, home to Metro Manila. Highest internet penetration and spending."
  },
  
  // Region I
  "Region I": {
    name: "Ilocos Region",
    fullName: "Region I - Ilocos Region",
    householdAccess: 52.1,
    individualUsers: 74.3,
    avgMonthlySpend: 1050.00,
    avgDailyHours: 4.2,
    primaryConnection: "Fixed Wired Broadband",
    population: 5301139,
    description: "Strong individual internet usage despite moderate household access rates."
  },
  
  // Region II
  "Region II": {
    name: "Cagayan Valley",
    fullName: "Region II - Cagayan Valley",
    householdAccess: 48.5,
    individualUsers: 74.9,
    avgMonthlySpend: 980.00,
    avgDailyHours: 3.4,
    primaryConnection: "Mobile Broadband",
    population: 3685744,
    description: "Highest individual user percentage outside NCR, but lowest daily usage hours."
  },
  
  // Region III
  "Region III": {
    name: "Central Luzon",
    fullName: "Region III - Central Luzon",
    householdAccess: 61.3,
    individualUsers: 72.5,
    avgMonthlySpend: 1180.00,
    avgDailyHours: 4.8,
    primaryConnection: "Fixed Wired Broadband",
    population: 12422172,
    description: "Second highest household access rate. Benefits from proximity to NCR."
  },
  
  // Region IV-A
  "CALABARZON": {
    name: "CALABARZON",
    fullName: "Region IV-A - CALABARZON",
    householdAccess: 58.9,
    individualUsers: 71.8,
    avgMonthlySpend: 1150.00,
    avgDailyHours: 5.3,
    primaryConnection: "Fixed Wired Broadband",
    population: 16195042,
    description: "Most populous region. Strong connectivity due to economic growth and urbanization."
  },
  
  // Region IV-B
  "MIMAROPA": {
    name: "MIMAROPA",
    fullName: "Region IV-B - MIMAROPA",
    householdAccess: 35.2,
    individualUsers: 58.4,
    avgMonthlySpend: 890.00,
    avgDailyHours: 3.8,
    primaryConnection: "Mobile Broadband",
    population: 3228154,
    description: "Island geography creates connectivity challenges. Relies heavily on mobile broadband."
  },
  
  // Region V
  "Region V": {
    name: "Bicol Region",
    fullName: "Region V - Bicol Region",
    householdAccess: 38.6,
    individualUsers: 62.1,
    avgMonthlySpend: 920.00,
    avgDailyHours: 4.0,
    primaryConnection: "Mobile Broadband",
    population: 6082165,
    description: "Moderate connectivity with room for infrastructure growth."
  },
  
  // Region VI
  "Region VI": {
    name: "Western Visayas",
    fullName: "Region VI - Western Visayas",
    householdAccess: 42.8,
    individualUsers: 65.3,
    avgMonthlySpend: 950.00,
    avgDailyHours: 4.5,
    primaryConnection: "Mobile Broadband",
    population: 7954723,
    description: "Growing digital economy centered around Iloilo City."
  },
  
  // Region VII
  "Region VII": {
    name: "Central Visayas",
    fullName: "Region VII - Central Visayas",
    householdAccess: 48.2,
    individualUsers: 68.7,
    avgMonthlySpend: 1020.00,
    avgDailyHours: 4.6,
    primaryConnection: "Fixed Wired Broadband",
    population: 8081988,
    description: "Cebu serves as the digital hub of the Visayas region."
  },
  
  // Region VIII
  "Region VIII": {
    name: "Eastern Visayas",
    fullName: "Region VIII - Eastern Visayas",
    householdAccess: 32.4,
    individualUsers: 55.8,
    avgMonthlySpend: 850.00,
    avgDailyHours: 3.9,
    primaryConnection: "Mobile Broadband",
    population: 4547150,
    description: "Recovery ongoing after Typhoon Haiyan. Infrastructure still developing."
  },
  
  // Region IX
  "Region IX": {
    name: "Zamboanga Peninsula",
    fullName: "Region IX - Zamboanga Peninsula",
    householdAccess: 21.2,
    individualUsers: 48.5,
    avgMonthlySpend: 720.00,
    avgDailyHours: 3.6,
    primaryConnection: "Mobile Broadband",
    population: 3875576,
    description: "Second lowest household access. Significant digital divide challenges."
  },
  
  // Region X
  "Region X": {
    name: "Northern Mindanao",
    fullName: "Region X - Northern Mindanao",
    householdAccess: 40.5,
    individualUsers: 62.8,
    avgMonthlySpend: 930.00,
    avgDailyHours: 4.1,
    primaryConnection: "Mobile Broadband",
    population: 5022768,
    description: "Cagayan de Oro drives regional connectivity growth."
  },
  
  // Region XI
  "Region XI": {
    name: "Davao Region",
    fullName: "Region XI - Davao Region",
    householdAccess: 45.6,
    individualUsers: 66.2,
    avgMonthlySpend: 1010.00,
    avgDailyHours: 4.4,
    primaryConnection: "Fixed Wired Broadband",
    population: 5243536,
    description: "Davao City serves as Mindanao's connectivity leader."
  },
  
  // Region XII
  "Region XII": {
    name: "SOCCSKSARGEN",
    fullName: "Region XII - SOCCSKSARGEN",
    householdAccess: 33.8,
    individualUsers: 56.4,
    avgMonthlySpend: 870.00,
    avgDailyHours: 3.7,
    primaryConnection: "Mobile Broadband",
    population: 4901486,
    description: "Agricultural region with growing digital infrastructure needs."
  },
  
  // Region XIII
  "Caraga": {
    name: "Caraga",
    fullName: "Region XIII - Caraga",
    householdAccess: 31.5,
    individualUsers: 54.2,
    avgMonthlySpend: 840.00,
    avgDailyHours: 3.5,
    primaryConnection: "Mobile Broadband",
    population: 2804788,
    description: "Mining region with dispersed population facing connectivity challenges."
  },
  
  // CAR
  "CAR": {
    name: "Cordillera Administrative Region",
    fullName: "CAR - Cordillera Administrative Region",
    householdAccess: 44.3,
    individualUsers: 68.9,
    avgMonthlySpend: 960.00,
    avgDailyHours: 4.3,
    primaryConnection: "Mobile Broadband",
    population: 1797660,
    description: "Mountainous terrain creates unique infrastructure challenges despite Baguio's connectivity."
  },
  
  // BARMM
  "BARMM": {
    name: "Bangsamoro",
    fullName: "BARMM - Bangsamoro Autonomous Region in Muslim Mindanao",
    householdAccess: 27.7,
    individualUsers: 40.0,
    avgMonthlySpend: 583.00,
    avgDailyHours: 3.2,
    primaryConnection: "Mobile Broadband",
    population: 4404288,
    description: "Lowest connectivity rates nationally. Priority area for digital inclusion initiatives."
  }
};

// National averages for comparison
export const nationalAverages = {
  householdAccess: 48.8,
  individualUsers: 67.3,
  avgMonthlySpend: 1069.10,
  avgDailyHours: 4.6,
  totalHouseholdsConnected: 13560000,
  totalInternetUsers: 61460000,
  year: 2024
};

// Connection type breakdown (national)
export const connectionTypes = {
  fixedWiredBroadband: 58.8,
  mobileBroadband: 39.3,
  fixedWirelessBroadband: 11.6,
  satelliteBroadband: 2.2
};

// Historical comparison
export const historicalData = {
  2019: {
    householdAccess: 17.7,
    avgMonthlySpend: 1280.59
  },
  2024: {
    householdAccess: 48.8,
    avgMonthlySpend: 1069.10
  }
};
