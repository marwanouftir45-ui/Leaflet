// config la carte et fond de carte
var map = L.map('map', {
  center: [48.11, -1.67],
  zoom: 13 
});


// Ajouter des fonds de carte
var baselayers = {
  orthoRM: L.tileLayer.wms('https://public.sig.rennesmetropole.fr/geoserver/ows?', {
    layers: 'raster:ortho2021',
    attribution: 'Rennes Métropole'
  }), 
  
  ortho: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}.png', {
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
  }),
  
  base: L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
  }),
  
  ok: L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 20
  })
};

// AJOUTER D'ABORD LE FOND DE CARTE
baselayers.base.addTo(map);


// Ajouter l'échelle
L.control.scale().addTo(map);

// Le reste de votre code...
var popupSIGAT = '<h1>Université Rennes 2 </h1> <br> <img src="https://www.pss-archi.eu/photos/membres/13651/s/2022/10/1665600401hffh.jpg" width="350px"> <br>lien vers la photo :</br> <a href="https://www.pss-archi.eu/photos/membres/13651/s/2022/10/1665600401hffh.jpg">https://www.pss-archi.eu/photos/membres/13651/s/2022/10/1665600401hffh.jpg</a> <br> <iframe width="350" height="315" src="https://www.youtube.com/embed/IHwazE8Vp2w?si=sCQsByOWpW_wKMjb" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';

var customOptions = {'maxWidth': '500', 'className': 'custom'};

var pictosigat = L.icon({
  iconUrl: 'https://histoiredupsg.fr/wp-content/uploads/2020/05/95840477_371678407071478_804376632134467584_n.png',
  iconSize: [50, 50] 
});

var Rennes2 = L.marker([48.119, -1.7013], {icon: pictosigat}).bindPopup(popupSIGAT, customOptions);

var stadeIcon = L.icon({
  iconUrl: 'https://upload.wikimedia.org/wikipedia/fr/thumb/e/e9/Logo_Stade_Rennais_FC.svg/langfr-250px-Logo_Stade_Rennais_FC.svg.png',
  iconSize: [50, 50] 
});

var stade = L.marker([48.10746627088702, -1.7128573246867598], {icon: stadeIcon});

// Flux WMS couche trafic
var plui = L.tileLayer.wms('https://public.sig.rennesmetropole.fr/geoserver/ows?', {
  layers: 'urba_docs_plui:plui_plans_divers',
  format: 'image/png',
  transparent: true });

var cadastre = L.tileLayer.wms('https://public.sig.rennesmetropole.fr/geoserver/ows?', {
  layers: 'ref_cad:cadastre',
  format: 'image/png',
  transparent: true });

var trafic = L.tileLayer.wms('https://public.sig.rennesmetropole.fr/geoserver/ows?', {
  layers: 'trp_rout:v_rva_trafic_fcd',
  format: 'image/png',
  transparent: true
});
trafic.addTo(map);

// Ajout des Stations de vélos

var url = 'https://raw.githubusercontent.com/mastersigat/data/main/velostar.geojson';
$.getJSON(url, function (geojson) {
var velos = L.geoJson(geojson,{
// Transformer les marqueurs en point
pointToLayer: function (geoJsonPoint, latlng) {
return L.circleMarker(latlng);
},
// Modifier la symbologie des points
style: function (geoJsonFeature) {
return {
fillColor: '#F9429E',
radius: 6,
fillOpacity: 1,
stroke: false};
},
}
).addTo(map);
 // Ajout Popup
velos.bindPopup(function(velos) {console.log(velos.feature.properties);
return "<h2> Station : "+velos.feature.properties.nom+"</h2>"+"<hr><h3>"
+velos.feature.properties.nombreemplacementstheorique+ "&nbsp; vélos</h3>" ;
});
});


// Déclarer les couches à afficher
var couche = {
  "Trafic en temps réel": trafic, "cadastre": cadastre, "plui": plui, "Rennes2" : Rennes2, "Stade":stade
};

// Ajouter les contrôles de couches
L.control.layers(baselayers, couche, {
  position: 'topright', 
  collapsed: false
}).addTo(map);

// Animation au clic sur le bandeau
document.getElementById('bandeau').addEventListener('click', function() {
  this.style.background = 'linear-gradient(90deg, #004D98, #A50044)';
  setTimeout(() => {
    this.style.background = 'linear-gradient(90deg, #1e3c72, #2a5298)';
  }, 300);
});