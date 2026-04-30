export const getCountryInfo = async (countryName) => {
  try {
    const response = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fields=name,capital,currencies,languages,population,flags,region`);
    
    if (!response.ok) {
      const error = new Error('País no encontrado');
      error.status = 404;
      throw error;
    }

    const data = await response.json();
    const country = data[0];

    return {
      name: country.name.common,
      capital: country.capital?.[0] || 'N/A',
      region: country.region,
      population: country.population,
      languages: Object.values(country.languages || {}),
      currencies: Object.values(country.currencies || {}).map(c => `${c.name} (${c.symbol})`),
      flag: country.flags.png,
    };
  } catch (error) {
    if (error.status) throw error;
    const err = new Error('Error al obtener información del país');
    err.status = 500;
    throw err;
  }
};