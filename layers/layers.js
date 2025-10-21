var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            //'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Pav1_1 = new ol.format.GeoJSON();
var features_Pav1_1 = format_Pav1_1.readFeatures(json_Pav1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pav1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pav1_1.addFeatures(features_Pav1_1);
var lyr_Pav1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pav1_1, 
                style: style_Pav1_1,
                popuplayertitle: "Pav. 1",
                interactive: true,
    title: 'Pav. 1<br />\
    <img src="styles/legend/Pav1_1_0.png" /> Acadêmico<br />\
    <img src="styles/legend/Pav1_1_1.png" /> Administrativo<br />\
    <img src="styles/legend/Pav1_1_2.png" /> Atend. Individualizado<br />\
    <img src="styles/legend/Pav1_1_3.png" /> Auditório<br />\
    <img src="styles/legend/Pav1_1_4.png" /> Biblioteca<br />\
    <img src="styles/legend/Pav1_1_5.png" /> Circulação<br />\
    <img src="styles/legend/Pav1_1_6.png" /> Convivência<br />\
    <img src="styles/legend/Pav1_1_7.png" /> Copa – Cozinha – Cantina<br />\
    <img src="styles/legend/Pav1_1_8.png" /> Depósito<br />\
    <img src="styles/legend/Pav1_1_9.png" /> Dormitório<br />\
    <img src="styles/legend/Pav1_1_10.png" /> Esporte<br />\
    <img src="styles/legend/Pav1_1_11.png" /> Extensão<br />\
    <img src="styles/legend/Pav1_1_12.png" /> Lab. de Informática<br />\
    <img src="styles/legend/Pav1_1_13.png" /> Laboratório – Ensino<br />\
    <img src="styles/legend/Pav1_1_14.png" /> Laboratório – Pesquisa<br />\
    <img src="styles/legend/Pav1_1_15.png" /> Laboratório – Prática<br />\
    <img src="styles/legend/Pav1_1_16.png" /> Monitoria<br />\
    <img src="styles/legend/Pav1_1_17.png" /> Restaurante<br />\
    <img src="styles/legend/Pav1_1_18.png" /> Reunião<br />\
    <img src="styles/legend/Pav1_1_19.png" /> Sala de aula<br />\
    <img src="styles/legend/Pav1_1_20.png" /> Sala de aula (Pós)<br />\
    <img src="styles/legend/Pav1_1_21.png" /> Sala de estudo<br />\
    <img src="styles/legend/Pav1_1_22.png" /> Sala de Professores<br />\
    <img src="styles/legend/Pav1_1_23.png" /> Sala Técnica<br />\
    <img src="styles/legend/Pav1_1_24.png" /> Sanitários<br />\
    <img src="styles/legend/Pav1_1_25.png" /> Saúde<br />\
    <img src="styles/legend/Pav1_1_26.png" /> <br />'
        });
var format_Almoxarifado_2 = new ol.format.GeoJSON();
var features_Almoxarifado_2 = format_Almoxarifado_2.readFeatures(json_Almoxarifado_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Almoxarifado_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Almoxarifado_2.addFeatures(features_Almoxarifado_2);
var lyr_Almoxarifado_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Almoxarifado_2, 
                style: style_Almoxarifado_2,
                popuplayertitle: "Almoxarifado",
                interactive: true,
                title: '<img src="styles/legend/Almoxarifado_2.png" /> Almoxarifado'
            });
var format_terreno_3 = new ol.format.GeoJSON();
var features_terreno_3 = format_terreno_3.readFeatures(json_terreno_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_terreno_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_terreno_3.addFeatures(features_terreno_3);
var lyr_terreno_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_terreno_3, 
                style: style_terreno_3,
                popuplayertitle: "terreno",
                interactive: true,
                title: '<img src="styles/legend/terreno_3.png" /> terreno'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Pav1_1.setVisible(true);lyr_Almoxarifado_2.setVisible(true);lyr_terreno_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Pav1_1,lyr_Almoxarifado_2,lyr_terreno_3];
lyr_Pav1_1.set('fieldAliases', {'FID': 'FID', 'ID': 'ID', 'portal-pav1_SALA': 'SALA', 'portal-pav1_DESCRICAO': 'DESCRICAO', 'portal-pav1_AREA': 'AREA', 'portal-pav1_CAPACIDADE': 'CAPACIDADE', 'portal-pav1_USO': 'USO', 'portal-pav1_SETOR': 'SETOR', 'portal-pav1_RESPONSAVEL': 'RESPONSAVEL', });
lyr_Almoxarifado_2.set('fieldAliases', {'ID': 'ID', 'nome': 'Prédio', 'url': 'Mais info', });
lyr_terreno_3.set('fieldAliases', {'id': 'id', 'Nome': 'Nome', 'Area': 'Area', 'Perimetro': 'Perimetro', });
lyr_Pav1_1.set('fieldImages', {'FID': 'TextEdit', 'ID': 'TextEdit', 'portal-pav1_SALA': 'Range', 'portal-pav1_DESCRICAO': 'TextEdit', 'portal-pav1_AREA': 'TextEdit', 'portal-pav1_CAPACIDADE': 'Range', 'portal-pav1_USO': 'TextEdit', 'portal-pav1_SETOR': 'TextEdit', 'portal-pav1_RESPONSAVEL': 'TextEdit', });
lyr_Almoxarifado_2.set('fieldImages', {'ID': 'TextEdit', 'nome': 'TextEdit', 'url': 'TextEdit', });
lyr_terreno_3.set('fieldImages', {'id': 'TextEdit', 'Nome': 'TextEdit', 'Area': 'TextEdit', 'Perimetro': 'TextEdit', });
lyr_Pav1_1.set('fieldLabels', {'FID': 'hidden field', 'ID': 'inline label - visible with data', 'portal-pav1_SALA': 'inline label - visible with data', 'portal-pav1_DESCRICAO': 'inline label - visible with data', 'portal-pav1_AREA': 'inline label - visible with data', 'portal-pav1_CAPACIDADE': 'inline label - visible with data', 'portal-pav1_USO': 'inline label - visible with data', 'portal-pav1_SETOR': 'inline label - visible with data', 'portal-pav1_RESPONSAVEL': 'inline label - visible with data', });
lyr_Almoxarifado_2.set('fieldLabels', {'ID': 'no label', 'nome': 'inline label - visible with data', 'url': 'inline label - visible with data', });
lyr_terreno_3.set('fieldLabels', {'id': 'no label', 'Nome': 'inline label - visible with data', 'Area': 'inline label - visible with data', 'Perimetro': 'inline label - visible with data', });
lyr_terreno_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});