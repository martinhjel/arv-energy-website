/* Keyless map background for Leaflet: country shapes from Natural Earth
   (public domain) via the world-atlas package, instead of a tile service.
   detail: '110m' for world maps, '50m' for regional maps. */
function addBasemap(map, detail) {
  // Own pane below the markers, so land never covers dots or catches the mouse
  var pane = map.createPane('basemap');
  pane.style.zIndex = 200;
  pane.style.pointerEvents = 'none';
  map.attributionControl.addAttribution('Natural Earth');

  // Outlines that cross the 180° meridian (Russia, Fiji) jump from 180 to -180,
  // which Leaflet would draw as a band across the whole map. Make them continuous.
  function unwrap(ring) {
    var shift = 0, sum = 0;
    var out = ring.map(function (p, i) {
      if (i) {
        var d = p[0] - ring[i - 1][0];
        if (d > 180) shift -= 360; else if (d < -180) shift += 360;
      }
      sum += p[0] + shift;
      return [p[0] + shift, p[1]];
    });
    var offset = Math.round(sum / out.length / 360) * 360;
    return out.map(function (p) { return [p[0] - offset, p[1]]; });
  }

  fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-' + detail + '.json')
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (world) {
      var land = topojson.feature(world, world.objects.countries);
      // Antarctica (id 010) encircles the pole and cannot be drawn as a flat outline
      land.features = land.features.filter(function (f) { return f.id !== '010'; });
      land.features.forEach(function (f) {
        var g = f.geometry;
        if (g.type === 'Polygon') g.coordinates = g.coordinates.map(unwrap);
        else if (g.type === 'MultiPolygon') g.coordinates = g.coordinates.map(function (p) { return p.map(unwrap); });
      });
      L.geoJSON(land, {
        pane: 'basemap',
        interactive: false,
        style: { fillColor: '#d5dce5', fillOpacity: 1, color: '#f0f4f8', weight: 0.8 }
      }).addTo(map);
    })
    .catch(function (e) { console.warn('Map background unavailable:', e); });
}
