(function () {
  const el = document.getElementById('coverage-map');
  if (!el || typeof L === 'undefined') return;

  const map = L.map(el, { scrollWheelZoom: false }).setView([-35.75, -72.0], 7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const coast = [
    ['Boyeruca', -34.70, -72.05], ['Llico', -34.77, -72.08],
    ['Duao', -34.88, -72.19], ['Iloca', -34.93, -72.18],
    ['Putú', -35.19, -72.23], ['Junquillar', -35.28, -72.30],
    ['Pelluhue', -35.81, -72.57], ['Curanipe', -35.84, -72.63],
    ['Tregualemu', -35.96, -72.75], ['Buchupureo', -36.05, -72.79],
    ['Cobquecura', -36.13, -72.79], ['Pullay', -36.20, -72.82]
  ];
  const mountain = [
    ['Los Queñes', -34.99, -70.82], ['Radal', -35.46, -71.00],
    ['Vilches Alto', -35.59, -70.95], ['El Melado', -35.97, -70.85],
    ['Embalse Ancoa', -35.91, -71.30], ['Pejerrey', -36.02, -71.37],
    ['San Fabián', -36.55, -71.55], ['Recinto', -36.85, -71.64],
    ['Las Trancas', -36.91, -71.49]
  ];

  function addMarkers(items, color, zone) {
    items.forEach(([name, lat, lon]) => {
      L.circleMarker([lat, lon], {
        radius: 7, color: '#ffffff', weight: 2, fillColor: color, fillOpacity: 1
      }).addTo(map).bindPopup('<strong>' + name + '</strong><br>' + zone);
    });
  }
  addMarkers(coast, '#168db7', 'Localidad costera');
  addMarkers(mountain, '#32865b', 'Sector precordillerano o cordillerano');
  const bounds = L.latLngBounds(coast.concat(mountain).map(p => [p[1], p[2]]));
  map.fitBounds(bounds.pad(0.12));
})();
