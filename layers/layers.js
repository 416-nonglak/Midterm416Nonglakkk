var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Location_1 = new ol.format.GeoJSON();
var features_Location_1 = format_Location_1.readFeatures(json_Location_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Location_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Location_1.addFeatures(features_Location_1);
var lyr_Location_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Location_1, 
                style: style_Location_1,
                popuplayertitle: 'Location',
                interactive: true,
                title: '<img src="styles/legend/Location_1.png" /> Location'
            });
var format_Street_2 = new ol.format.GeoJSON();
var features_Street_2 = format_Street_2.readFeatures(json_Street_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Street_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Street_2.addFeatures(features_Street_2);
var lyr_Street_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Street_2, 
                style: style_Street_2,
                popuplayertitle: 'Street',
                interactive: true,
                title: '<img src="styles/legend/Street_2.png" /> Street'
            });
var format_Boundary_3 = new ol.format.GeoJSON();
var features_Boundary_3 = format_Boundary_3.readFeatures(json_Boundary_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Boundary_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Boundary_3.addFeatures(features_Boundary_3);
var lyr_Boundary_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Boundary_3, 
                style: style_Boundary_3,
                popuplayertitle: 'Boundary',
                interactive: true,
                title: '<img src="styles/legend/Boundary_3.png" /> Boundary'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Location_1.setVisible(true);lyr_Street_2.setVisible(true);lyr_Boundary_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Location_1,lyr_Street_2,lyr_Boundary_3];
lyr_Location_1.set('fieldAliases', {'id': 'id', 'name': 'name', });
lyr_Street_2.set('fieldAliases', {'id': 'id', 'name': 'name', 'picture': 'picture', 'distance': 'distance', });
lyr_Boundary_3.set('fieldAliases', {'id': 'id', 'name': 'name', });
lyr_Location_1.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', });
lyr_Street_2.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', 'picture': 'TextEdit', 'distance': 'TextEdit', });
lyr_Boundary_3.set('fieldImages', {'id': 'TextEdit', 'name': 'TextEdit', });
lyr_Location_1.set('fieldLabels', {'id': 'no label', 'name': 'header label - always visible', });
lyr_Street_2.set('fieldLabels', {'id': 'no label', 'name': 'inline label - always visible', 'picture': 'header label - always visible', 'distance': 'header label - always visible', });
lyr_Boundary_3.set('fieldLabels', {'id': 'no label', 'name': 'header label - always visible', });
lyr_Boundary_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});