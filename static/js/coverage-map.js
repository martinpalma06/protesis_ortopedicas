(function () {
  const el = document.getElementById('coverage-map');
  if (!el || typeof L === 'undefined') return;

  const map = L.map(el, { scrollWheelZoom: false }).setView([-35.75, -71.75], 7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  // Polígono amplio y aproximado: representa la franja general de atención,
  // desde la costa del Maule y Ñuble hasta los sectores interiores y andinos.
  // No son límites administrativos ni una promesa de cobertura en cada camino.
  const coverageArea = [
    [-34.62, -72.16], [-34.63, -71.98], [-34.78, -71.63],
    [-34.92, -71.24], [-34.99, -70.78], [-35.28, -70.72],
    [-35.55, -70.72], [-35.90, -70.75], [-36.25, -70.82],
    [-36.60, -70.90], [-36.95, -71.05], [-37.00, -71.48],
    [-36.82, -71.85], [-36.55, -72.15], [-36.28, -72.45],
    [-36.10, -72.82], [-35.78, -72.76], [-35.42, -72.55],
    [-35.10, -72.34], [-34.82, -72.20]
  ];

  const area = L.polygon(coverageArea, {
    color: '#087f83',
    weight: 2,
    opacity: 0.95,
    fillColor: '#16b8a9',
    fillOpacity: 0.28,
    lineJoin: 'round'
  }).addTo(map);

  // Rótulos dentro de la franja para explicar su amplitud, sin pines puntuales.
  L.marker([-35.45, -72.22], {
    interactive: false,
    icon: L.divIcon({ className: 'coverage-map-label', html: 'COSTA', iconSize: [70, 22], iconAnchor: [35, 11] })
  }).addTo(map);
  L.marker([-35.85, -71.10], {
    interactive: false,
    icon: L.divIcon({ className: 'coverage-map-label coverage-map-label-east', html: 'CORDILLERA', iconSize: [100, 22], iconAnchor: [50, 11] })
  }).addTo(map);

  map.fitBounds(area.getBounds().pad(0.08));
})();
