export interface HealthData {
  id: string;
  country: string;
  region: string;
  aqi: number; // Air Quality Index
  temperature: number; // Celsius
  populationDensity: number; // per sq km
  healthcareAccessIndex: number; // 0-100
  casesReported: number;
}

export const mockGlobalData: HealthData[] = [
  { id: '1', country: 'United States', region: 'North America', aqi: 45, temperature: 15, populationDensity: 36, healthcareAccessIndex: 85, casesReported: 1200 },
  { id: '2', country: 'India', region: 'Asia', aqi: 152, temperature: 28, populationDensity: 464, healthcareAccessIndex: 60, casesReported: 8500 },
  { id: '3', country: 'Brazil', region: 'South America', aqi: 68, temperature: 25, populationDensity: 25, healthcareAccessIndex: 70, casesReported: 3100 },
  { id: '4', country: 'Germany', region: 'Europe', aqi: 35, temperature: 12, populationDensity: 240, healthcareAccessIndex: 92, casesReported: 500 },
  { id: '5', country: 'Nigeria', region: 'Africa', aqi: 110, temperature: 30, populationDensity: 226, healthcareAccessIndex: 45, casesReported: 4200 },
  { id: '6', country: 'Japan', region: 'Asia', aqi: 42, temperature: 16, populationDensity: 347, healthcareAccessIndex: 94, casesReported: 800 },
  { id: '7', country: 'Australia', region: 'Oceania', aqi: 25, temperature: 22, populationDensity: 3, healthcareAccessIndex: 88, casesReported: 300 },
  { id: '8', country: 'China', region: 'Asia', aqi: 125, temperature: 18, populationDensity: 153, healthcareAccessIndex: 78, casesReported: 6400 },
  { id: '9', country: 'South Africa', region: 'Africa', aqi: 65, temperature: 20, populationDensity: 49, healthcareAccessIndex: 55, casesReported: 2100 },
  { id: '10', country: 'Canada', region: 'North America', aqi: 20, temperature: 5, populationDensity: 4, healthcareAccessIndex: 86, casesReported: 450 },
];

export const getAggregatedData = () => {
  const regions = mockGlobalData.reduce((acc, curr) => {
    if (!acc[curr.region]) acc[curr.region] = 0;
    acc[curr.region] += curr.casesReported;
    return acc;
  }, {} as Record<string, number>);

  return Object.keys(regions).map((key) => ({
    name: key,
    value: regions[key],
  }));
};
