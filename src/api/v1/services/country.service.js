export const getCountryInfo = async (countryName) => {
  try {
    const url = `https://api.restcountries.com/countries/v5/name?q=${encodeURIComponent(countryName)}&response_fields=names.common,capitals,region,population,languages,currencies,flag.url_png`;

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${process.env.REST_COUNTRIES_API_KEY}` },
    });

    if (!response.ok) {
      const error = new Error('País no encontrado');
      error.status = 404;
      throw error;
    }

    const json = await response.json();
    const country = json?.data?.objects?.[0];

    if (!country) {
      const error = new Error('País no encontrado');
      error.status = 404;
      throw error;
    }

    return {
      name: country['names.common'] || country.names?.common || 'N/A',
      capital: country.capitals?.[0]?.name || 'N/A',
      region: country.region || 'N/A',
      population: country.population || 0,
      languages: (country.languages || []).map((l) => l?.name || l?.english || ''),
      currencies: Object.values(country.currencies || {}).map(
        (c) => `${c?.name || ''}${c?.symbol ? ` (${c.symbol})` : ''}`
      ),
      flag: country['flag.url_png'] || country.flag?.url_png || '',
    };
  } catch (error) {
    if (error.status) throw error;
    const err = new Error('Error al obtener información del país');
    err.status = 500;
    throw err;
  }
};