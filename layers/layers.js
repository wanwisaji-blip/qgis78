var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_132004__worldheritagesite_1 = new ol.format.GeoJSON();
var features_132004__worldheritagesite_1 = format_132004__worldheritagesite_1.readFeatures(json_132004__worldheritagesite_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_132004__worldheritagesite_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_132004__worldheritagesite_1.addFeatures(features_132004__worldheritagesite_1);
var lyr_132004__worldheritagesite_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_132004__worldheritagesite_1, 
                style: style_132004__worldheritagesite_1,
                popuplayertitle: 'พิกัด13 — 2004__worldheritagesite',
                interactive: true,
                title: '<img src="styles/legend/132004__worldheritagesite_1.png" /> พิกัด13 — 2004__worldheritagesite'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_132004__worldheritagesite_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_132004__worldheritagesite_1];
lyr_132004__worldheritagesite_1.set('fieldAliases', {'fid': 'fid', 'ลำดับที่': 'ลำดับที่', 'ชื่อแหล่ง': 'ชื่อแหล่ง', 'ปีขึ้นทะเบียนมรดกโลก': 'ปีขึ้นทะเบียนมรดกโลก', 'ประเภทแหล่งมรดกโลก': 'ประเภทแหล่งมรดกโลก', 'คุณค่าตามเกณฑ์มรดกโลก': 'คุณค่าตามเกณฑ์มรดกโลก', 'พื้นที่สำคัญ': 'พื้นที่สำคัญ', 'อำเภอ': 'อำเภอ', 'จังหวัด': 'จังหวัด', 'ภาค': 'ภาค', 'ละติจูด (N)': 'ละติจูด (N)', 'ลองจิจูด (E)': 'ลองจิจูด (E)', 'หมายเหตุ': 'หมายเหตุ', });
lyr_132004__worldheritagesite_1.set('fieldImages', {'fid': 'TextEdit', 'ลำดับที่': 'Range', 'ชื่อแหล่ง': 'TextEdit', 'ปีขึ้นทะเบียนมรดกโลก': 'Range', 'ประเภทแหล่งมรดกโลก': 'TextEdit', 'คุณค่าตามเกณฑ์มรดกโลก': 'TextEdit', 'พื้นที่สำคัญ': 'TextEdit', 'อำเภอ': 'TextEdit', 'จังหวัด': 'TextEdit', 'ภาค': 'TextEdit', 'ละติจูด (N)': 'TextEdit', 'ลองจิจูด (E)': 'TextEdit', 'หมายเหตุ': 'TextEdit', });
lyr_132004__worldheritagesite_1.set('fieldLabels', {'fid': 'no label', 'ลำดับที่': 'no label', 'ชื่อแหล่ง': 'no label', 'ปีขึ้นทะเบียนมรดกโลก': 'no label', 'ประเภทแหล่งมรดกโลก': 'no label', 'คุณค่าตามเกณฑ์มรดกโลก': 'no label', 'พื้นที่สำคัญ': 'no label', 'อำเภอ': 'no label', 'จังหวัด': 'no label', 'ภาค': 'no label', 'ละติจูด (N)': 'no label', 'ลองจิจูด (E)': 'no label', 'หมายเหตุ': 'no label', });
lyr_132004__worldheritagesite_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});