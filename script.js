(function() {
  const tb_country = document.getElementById('tb-country')
  const tb_capital = document.getElementById('tb-capital')
  const tb_population = document.getElementById('tb-population')
  const tb_region = document.getElementById('tb-region')
  const tb_subregion = document.getElementById('tb-subregion')

  fetch('https://restcountries.com/v3.1/capital/Warsaw')
    .then(response => response.json())
    .then(country => {
      tb_country.innerHTML = country[0].name.common;
      tb_capital.innerHTML = country[0].capital[0];
      tb_population.innerHTML = country[0].population;
      tb_region.innerHTML = country[0].region;
      tb_subregion.innerHTML = country[0].subregion;
    });
})();
