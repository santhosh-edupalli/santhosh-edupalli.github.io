/* ---------- catalogue: edit names, prices and copy here ---------- */
const P={
 studio_top:['Studio sweatshirt',98,'A pale blue crew in brushed-back cotton. Drops off the shoulder and gathers at a deep rib hem.','Cotton, 480 gsm','Boxy, dropped shoulder'],
 studio_pants:['Wash 02 jean',138,'Light blue denim, faded over the thigh. Wide from the hip to the hem.','Cotton denim, 14 oz','Wide, full length'],
 studio_shoes:['Court low',149,'A plain lace-up on a thick lugged sole.','Leather, rubber sole','True to size'],
 gallery_top:['Heavy tee',54,'A white tee with enough weight to hold its shape. The sleeve stops just above the elbow.','Cotton jersey, 300 gsm','Boxy, long sleeve cap'],
 gallery_pants:['Dust jean',148,'Grey-blue denim with a dusty yellow fade down the front of the leg.','Cotton denim, 14 oz','Wide, pools at the shoe'],
 gallery_shoes:['Court low, ink',149,'The Court low in black with a chalk sole.','Leather, rubber sole','True to size'],
 platform_top:['Moss rib knit',164,'Thick vertical rib with a close neck. Warm enough to wear without a coat in autumn.','Wool, 5 gauge','Relaxed, close neck'],
 platform_pants:['Wide cord',142,'Brown corduroy with a broad wale you can see from across the street.','Cotton corduroy','Wide, full length'],
 platform_shoes:['Court low, tan',159,'The Court low in tan nubuck on a dark sole.','Nubuck, rubber sole','True to size'],
 train_top:['Baffle jacket',268,'A short black puffer with deep horizontal baffles and a collar that covers the chin.','Recycled nylon, down fill','Cropped, roomy sleeve'],
 train_pants:['Fleece pant',88,'Grey marl sweatpants with a full leg that gathers into a ribbed ankle.','Cotton fleece, 420 gsm','Full leg, ribbed cuff'],
 train_shoes:['Court low, stone',149,'The Court low in pale stone.','Leather, rubber sole','True to size'],
 corner_top:['Garnet knit',156,'Fine rib in deep red. Slim through the body with a soft, full sleeve.','Merino, 9 gauge','Slim body, full sleeve'],
 corner_pants:['Pressed trouser',168,'Charcoal wool with a sharp crease from waist to hem.','Wool flannel','Straight, high waist'],
 corner_shoes:['Court low, black',149,'The Court low, black all the way through.','Leather, rubber sole','True to size'],
 dayoff_top:['Oat hoodie',118,'A heavy hoodie with a wide hood, flat drawcords and one big pocket.','Cotton fleece, 480 gsm','Boxy, deep hem'],
 dayoff_pants:['Night jean',138,'Near-black denim with tobacco stitching and a faint fade.','Cotton denim, 14 oz','Wide, full length'],
 dayoff_shoes:['Court low, bone',149,'The Court low in warm bone.','Leather, rubber sole','True to size']};
const LOOKS=[['studio','Studio day'],['gallery','Gallery opening'],['platform','Cold platform'],['train','Late train'],['corner','Corner table'],['dayoff','Day off']];
const WHEEL=['train_top','gallery_pants','platform_top','dayoff_top','platform_pants','studio_top','corner_pants','gallery_top','studio_pants','corner_top'];
const ALL=[...WHEEL,...Object.keys(P).filter(k=>!WHEEL.includes(k))];

/* cloth: how a piece is grouped in the shop. swatch: a key in FABRICS (js/cloth.js), or null when it is not a hanging cloth. tint: product background */
const CLOTHS={denim:'Denim',rib:'Rib knit',cord:'Corduroy',fleece:'Fleece',jersey:'Jersey',wool:'Wool flannel',nylon:'Nylon and down',leather:'Leather'};
const M_={ // key: [cloth, swatch, tint]
 studio_top:['fleece','sky','#b3c3cb'],studio_pants:['denim','denim','#86a4c2'],studio_shoes:['leather',null,'#c9c7c0'],
 gallery_top:['jersey','chalk','#d3d0c6'],gallery_pants:['denim','dust','#8f958c'],gallery_shoes:['leather',null,'#8a8a8e'],
 platform_top:['rib','moss','#7d8a5e'],platform_pants:['cord','cord','#a07a5c'],platform_shoes:['leather',null,'#b98a5e'],
 train_top:['nylon',null,'#8d9096'],train_pants:['fleece','marl','#b2b3b5'],train_shoes:['leather',null,'#c4c5c2'],
 corner_top:['rib','garnet','#a0565a'],corner_pants:['wool','wool','#8b8c92'],corner_shoes:['leather',null,'#8a8a8c'],
 dayoff_top:['fleece','oat','#cdbf9f'],dayoff_pants:['denim','night','#7f828b'],dayoff_shoes:['leather',null,'#cfc8b8']};
const CARE={
 denim:'Wash cold and inside out, and not often. Hang to dry. The colour will move, mostly over the thigh.',
 rib:'Hand wash cool, press the water out in a towel, dry flat. Fold it, because a hanger will stretch the shoulder.',
 cord:'Wash cold, inside out. Hang from the hem while damp and brush the pile up with your hand.',
 fleece:'Wash at 30 degrees with like colours. Keep it out of the dryer and the inside stays soft.',
 jersey:'Wash at 30 degrees, pull to shape while damp, dry flat or on a line.',
 wool:'Brush after wearing and air overnight. Dry clean when it needs it. Press through a damp cloth.',
 nylon:'Wipe marks with a damp cloth. Wash on a gentle cycle, then shake well while it dries so the down lifts again.',
 leather:'Brush off dry dirt first. Wipe with a damp cloth and let them dry away from heat.'};
const kindOf=k=>k.split('_')[1], KINDS={top:'Tops',pants:'Trousers',shoes:'Shoes'};
const lookOf=k=>LOOKS.find(l=>l[0]===k.split('_')[0]);
const FREE=200, SHIP=12;
