ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32748").setExtent([774160.151045, 9227333.381767, 801595.635895, 9247459.799224]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Kota_BandungADMNew_1 = new ol.format.GeoJSON();
var features_Kota_BandungADMNew_1 = format_Kota_BandungADMNew_1.readFeatures(json_Kota_BandungADMNew_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32748'});
var jsonSource_Kota_BandungADMNew_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kota_BandungADMNew_1.addFeatures(features_Kota_BandungADMNew_1);
var lyr_Kota_BandungADMNew_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kota_BandungADMNew_1, 
                style: style_Kota_BandungADMNew_1,
                popuplayertitle: 'Kota_Bandung-ADM-New',
                interactive: true,
    title: 'Kota_Bandung-ADM-New<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_0.png" /> Andir<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_1.png" /> Antapani<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_2.png" /> Arcamanik<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_3.png" /> Astana Anyar<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_4.png" /> Babakan Ciparay<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_5.png" /> Bandung Kidul<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_6.png" /> Bandung Kulon<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_7.png" /> Bandung Wetan<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_8.png" /> Batununggal<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_9.png" /> Bojongloa Kaler<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_10.png" /> Bojongloa Kidul<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_11.png" /> Buahbatu<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_12.png" /> Cibeunying Kaler<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_13.png" /> Cibeunying Kidul<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_14.png" /> Cibiru<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_15.png" /> Cicendo<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_16.png" /> Cidadap<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_17.png" /> Cimahi Utara<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_18.png" /> Cinambo<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_19.png" /> Coblong<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_20.png" /> Gedebage<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_21.png" /> Kiaracondong<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_22.png" /> Lengkong<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_23.png" /> Mandalajati<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_24.png" /> Panyileukan<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_25.png" /> Rancasari<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_26.png" /> Regol<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_27.png" /> Sukajadi<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_28.png" /> Sukasari<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_29.png" /> Sumur Bandung<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_30.png" /> Ujungberung<br />\
    <img src="styles/legend/Kota_BandungADMNew_1_31.png" /> <br />' });
var format_Tutupan_Lahan_Kota_Bandung_2 = new ol.format.GeoJSON();
var features_Tutupan_Lahan_Kota_Bandung_2 = format_Tutupan_Lahan_Kota_Bandung_2.readFeatures(json_Tutupan_Lahan_Kota_Bandung_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32748'});
var jsonSource_Tutupan_Lahan_Kota_Bandung_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tutupan_Lahan_Kota_Bandung_2.addFeatures(features_Tutupan_Lahan_Kota_Bandung_2);
var lyr_Tutupan_Lahan_Kota_Bandung_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tutupan_Lahan_Kota_Bandung_2, 
                style: style_Tutupan_Lahan_Kota_Bandung_2,
                popuplayertitle: 'Tutupan_Lahan_Kota_Bandung',
                interactive: true,
    title: 'Tutupan_Lahan_Kota_Bandung<br />\
    <img src="styles/legend/Tutupan_Lahan_Kota_Bandung_2_0.png" /> <br />\
    <img src="styles/legend/Tutupan_Lahan_Kota_Bandung_2_1.png" /> Perairan<br />\
    <img src="styles/legend/Tutupan_Lahan_Kota_Bandung_2_2.png" /> Pohon/Hutan<br />\
    <img src="styles/legend/Tutupan_Lahan_Kota_Bandung_2_3.png" /> Vegetasi Tergenang<br />\
    <img src="styles/legend/Tutupan_Lahan_Kota_Bandung_2_4.png" /> Lahan Pertanian<br />\
    <img src="styles/legend/Tutupan_Lahan_Kota_Bandung_2_5.png" /> Kawasan Terbangun<br />\
    <img src="styles/legend/Tutupan_Lahan_Kota_Bandung_2_6.png" /> Tanah Terbuka<br />\
    <img src="styles/legend/Tutupan_Lahan_Kota_Bandung_2_7.png" /> Padang Rumput<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Kota_BandungADMNew_1.setVisible(true);lyr_Tutupan_Lahan_Kota_Bandung_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Kota_BandungADMNew_1,lyr_Tutupan_Lahan_Kota_Bandung_2];
lyr_Kota_BandungADMNew_1.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'LCODE': 'LCODE', 'WADMKC': 'WADMKC', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Tutupan_Lahan_Kota_Bandung_2.set('fieldAliases', {'fid': 'fid', 'DN': 'DN', 'Kelas': 'Kelas', });
lyr_Kota_BandungADMNew_1.set('fieldImages', {'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'LCODE': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Tutupan_Lahan_Kota_Bandung_2.set('fieldImages', {'fid': 'TextEdit', 'DN': 'TextEdit', 'Kelas': 'TextEdit', });
lyr_Kota_BandungADMNew_1.set('fieldLabels', {'NAMOBJ': 'no label', 'REMARK': 'no label', 'LCODE': 'no label', 'WADMKC': 'inline label - visible with data', 'WADMKK': 'no label', 'WADMPR': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Tutupan_Lahan_Kota_Bandung_2.set('fieldLabels', {'fid': 'inline label - visible with data', 'DN': 'inline label - visible with data', 'Kelas': 'inline label - visible with data', });
lyr_Tutupan_Lahan_Kota_Bandung_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});