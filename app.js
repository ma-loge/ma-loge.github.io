/* Icônes Lucide (licence ISC), tracés repris tels quels. */
const ICONS = {
 "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />",
 "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /><path d=\"M7 2v20\" /><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" />",
 "list-checks": "<path d=\"M13 5h8\" /><path d=\"M13 12h8\" /><path d=\"M13 19h8\" /><path d=\"m3 17 2 2 4-4\" /><path d=\"m3 7 2 2 4-4\" />",
 "music": "<path d=\"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19\" /><circle cx=\"18\" cy=\"16\" r=\"3\" /><circle cx=\"6\" cy=\"19\" r=\"3\" />",
 "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /><circle cx=\"12\" cy=\"7\" r=\"4\" />",
 "settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />",
 "plus": "<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />",
 "minus": "<path d=\"M5 12h14\" />",
 "check": "<path d=\"M20 6 9 17l-5-5\" />",
 "x": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />",
 "chevron-left": "<path d=\"m15 18-6-6 6-6\" />",
 "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
 "arrow-left-right": "<path d=\"M8 3 4 7l4 4\" /><path d=\"M4 7h16\" /><path d=\"m16 21 4-4-4-4\" /><path d=\"M20 17H4\" />",
 "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /><path d=\"m15 5 4 4\" />",
 "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" />",
 "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m16 9-5.5 5.5L8 12\" />",
 "circle-alert": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />",
 "triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /><path d=\"M12 9v4\" /><path d=\"M12 17h.01\" />",
 "camera": "<path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\" /><circle cx=\"12\" cy=\"13\" r=\"3\" />",
 "message-circle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" />",
 "droplet": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7\" />",
 "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />",
 "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 6v6l4 2\" />",
 "mic": "<path d=\"M12 19v3\" /><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /><rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\" />",
 "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />",
 "square": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />",
 "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /><path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />",
 "timer": "<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /><circle cx=\"12\" cy=\"14\" r=\"8\" />",
 "lightbulb": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\" /><path d=\"M9 18h6\" /><path d=\"M10 22h4\" />"
};
/* Aliments et plats du quotidien, pour le journal. Fichier produit par tools/aliments/generer.py à partir de tools/aliments/liste.txt :
   ne pas le modifier à la main.
   Valeurs pour 100 g : Anses, table de composition nutritionnelle des aliments Ciqual 2025, https://ciqual.anses.fr/ ; les lignes qui se terminent
   par 1 sont des estimations, hors table. Portions : mesures ménagères courantes, estimées.
   Une ligne : identifiant, nom, kcal, protéines, glucides, lipides (pour 100 g), unité au singulier, au pluriel, grammes par unité,
   options (n pièces, d demi-pièces, f fractions, c cuillères, l liquide, s poids affiché), rayon du magasin, mots pour la recherche. */
const BASE = [
 ["c22010","Œuf dur",134,13.5,0.5,8.6,"œuf","œufs",55,"n","fr","cuit mollet"],
 ["c22014","Œuf à la coque",142,12.2,1.1,9.8,"œuf","œufs",55,"n","fr"],
 ["c22505","Œuf au plat",157,14.6,1.4,10.4,"œuf","œufs",55,"n","fr","sur le plat miroir cheval"],
 ["c22502","Œufs brouillés",167,11.9,0.4,13.0,"œuf","œufs",60,"n","fr","brouille brouillade"],
 ["c22011","Œuf poché",139,12.5,0.9,9.5,"œuf","œufs",55,"n","fr"],
 ["c22500","Omelette nature",196,13.8,0.9,15.3,"œuf","œufs",60,"n","fr","omelette"],
 ["c22506","Omelette au fromage",255,17.7,2.6,19.3,"œuf","œufs",70,"n","fr"],
 ["c22507","Omelette aux lardons",267,12.5,1.5,23.5,"œuf","œufs",75,"n","fr","jambon"],
 ["c22008","Blanc d’œuf cuit",47.3,10.3,1.1,0.2,"blanc","blancs",33,"n","fr"],
 ["c7001","Pain blanc",287,8.3,58.3,1.4,"tranche","tranches",30,"ns","fe","pain de menage"],
 ["c7001_2","Baguette",287,8.3,58.3,1.4,"quart","quarts",60,"ns","fe","pain francais ficelle"],
 ["c7001_3","Pistolet, petit pain blanc",287,8.3,58.3,1.4,"pièce","pièces",55,"ns","fe","petit pain sandwich rond"],
 ["c7100","Pain de campagne",253,7.5,50.0,1.3,"tranche","tranches",40,"ns","fe","gris"],
 ["c7255","Pain aux céréales",269,9.6,46.9,3.2,"tranche","tranches",35,"ns","fe","graines multicereales"],
 ["c7125","Pain de seigle",260,8.3,51.5,1.0,"tranche","tranches",35,"ns","fe"],
 ["c7200","Pain de mie blanc",279,7.1,50.4,4.4,"tranche","tranches",28,"ns","fe","toast carre"],
 ["c7111","Pain de mie complet",257,7.3,41.8,4.1,"tranche","tranches",28,"ns","fe","toast"],
 ["c7004","Pain grillé, toast",317,9.5,64.0,1.3,"tranche","tranches",25,"ns","fe","grille-pain"],
 ["c7300","Biscotte",394,10.0,73.2,5.4,"biscotte","biscottes",8,"n","fe"],
 ["c7407","Petit pain grillé suédois",411,8.7,71.6,8.4,"pièce","pièces",12,"n","fe","krisprolls"],
 ["c7410","Tartine craquante",385,9.0,75.8,3.6,"tartine","tartines",6,"n","fe","cracotte"],
 ["c7352","Galette de riz soufflé",381,8.4,77.9,3.0,"galette","galettes",9,"n","fe"],
 ["c7180","Pain pita",249,7.5,48.8,1.5,"pain","pains",60,"ns","fe","kebab"],
 ["c7258","Bagel",301,9.8,53.0,4.6,"bagel","bagels",85,"ns","fe"],
 ["c7257","Muffin anglais",228,9.1,42.5,1.1,"muffin","muffins",60,"ns","fe"],
 ["c7815","Tortilla de blé, wrap",320,8.0,53.0,7.5,"tortilla","tortillas",60,"ns","fe","galette"],
 ["c7710","Pain au lait, sandwich mou",376,8.6,49.0,15.4,"pièce","pièces",35,"ns","fe","piccolo"],
 ["c7225","Pain brioché, cramique",338,8.9,48.6,11.2,"tranche","tranches",40,"ns","fe","craquelin viennois"],
 ["c7259","Pain à hamburger",283,8.2,47.2,4.9,"pain","pains",55,"ns","fe","bun burger"],
 ["c7620","Croissant",420,6.6,45.7,22.6,"croissant","croissants",60,"ns","ep"],
 ["c7650","Croissant aux amandes",449,7.6,36.5,29.1,"croissant","croissants",110,"ns","ep"],
 ["c7730","Pain au chocolat",423,7.5,45.4,22.5,"pièce","pièces",70,"ns","ep","chocolatine couque"],
 ["c7720","Pain aux raisins",345,5.8,53.4,11.5,"pièce","pièces",110,"ns","ep","couque suisse escargot"],
 ["c7740","Brioche",356,8.0,52.7,12.1,"tranche","tranches",40,"ns","ep"],
 ["c23480","Chausson aux pommes",360,4.2,42.2,18.7,"chausson","chaussons",110,"ns","ep","gosette"],
 ["c23850","Gaufre",301,8.0,36.1,13.4,"gaufre","gaufres",90,"ns","ep","bruxelles liege sucre"],
 ["c23849","Gaufre fine fourrée",455,4.6,67.0,18.3,"gaufre","gaufres",30,"ns","ep","galette stroopwafel miel"],
 ["c23880","Beignet, donut",404,7.2,39.4,23.7,"beignet","beignets",60,"ns","ep","boule de berlin"],
 ["c23952","Muffin au chocolat",444,5.6,52.5,23.0,"muffin","muffins",80,"ns","ep"],
 ["c23799","Crêpe nature",257,6.3,41.6,6.8,"crêpe","crêpes",50,"ns","ep"],
 ["c23821","Crêpe au chocolat",388,7.8,54.3,15.1,"crêpe","crêpes",70,"ns","ep","nutella"],
 ["c23827","Pancake",358,5.5,45.3,16.6,"pancake","pancakes",40,"ns","ep"],
 ["c23477","Éclair",264,5.8,31.6,11.8,"éclair","éclairs",100,"ns","ep","chocolat cafe patisserie"],
 ["c23490","Tarte aux pommes",227,2.5,32.7,8.8,"part","parts",120,"ns","ep"],
 ["c23495","Tarte aux fruits",231,3.5,36.5,6.9,"part","parts",120,"ns","ep","fraises"],
 ["c23525","Flan pâtissier",211,4.0,33.2,6.8,"part","parts",130,"ns","ep"],
 ["c24666","Mille-feuille",292,3.9,43.7,11.3,"pièce","pièces",120,"ns","ep","millefeuille"],
 ["c23032","Brownie",458,5.9,50.6,25.4,"part","parts",60,"ns","ep"],
 ["c23080","Quatre-quarts, cake",440,5.9,46.0,25.6,"tranche","tranches",40,"ns","ep","gateau"],
 ["c23585","Gâteau au chocolat",445,5.9,51.0,24.0,"part","parts",80,"ns","ep","moelleux fondant"],
 ["c23588","Gâteau au yaourt",409,5.9,52.0,19.1,"part","parts",70,"ns","ep"],
 ["c24632","Madeleine",441,5.5,55.3,21.6,"madeleine","madeleines",25,"n","ep"],
 ["c24684","Cookie",493,6.4,61.0,23.8,"cookie","cookies",20,"n","ep","biscuit pepites"],
 ["c24009","Spéculoos",476,5.6,71.2,18.1,"biscuit","biscuits",8,"n","ep","speculaas"],
 ["c24015","Petit-beurre",450,7.8,73.4,13.3,"biscuit","biscuits",8,"n","ep","biscuit sec"],
 ["c24016","Biscuit au chocolat",485,5.6,68.8,20.0,"biscuit","biscuits",12,"n","ep","petit ecolier"],
 ["c24311","Gaufrette au chocolat",534,6.6,56.6,30.5,"gaufrette","gaufrettes",10,"n","ep"],
 ["c23024","Macaron",448,11.0,56.5,19.0,"macaron","macarons",15,"n","ep"],
 ["c19698","Tiramisu",242,4.2,30.2,9.8,"portion","portions",100,"ns","ep"],
 ["c39210","Mousse au chocolat",319,7.4,23.8,21.1,"pot","pots",90,"ns","ep"],
 ["c39200","Crème dessert au chocolat",121,3.5,17.9,3.5,"pot","pots",125,"ns","ep","danette"],
 ["c39212","Riz au lait",121,3.0,18.9,3.4,"pot","pots",115,"ns","ep"],
 ["c19674","Flan aux œufs",113,4.2,17.7,2.7,"pot","pots",100,"ns","ep","caramel"],
 ["c39213","Crème brûlée",269,4.4,17.5,20.1,"pot","pots",100,"ns","ep"],
 ["c13038","Compote de pommes",107,0.2,25.8,0.2,"pot","pots",100,"ns","ep","gourde"],
 ["c13187","Compote sans sucre ajouté",56.4,1.1,11.6,0.3,"pot","pots",100,"ns","ep","pomme gourde"],
 ["c39515","Glace, crème glacée",191,2.5,26.1,8.4,"boule","boules",50,"ns","ep","vanille chocolat creme glacee"],
 ["c39524","Sorbet",122,0.4,28.7,0.6,"boule","boules",50,"ns","ep"],
 ["c39509","Cornet de glace",290,3.5,36.8,13.5,"cornet","cornets",75,"ns","ep","cone"],
 ["c39503","Glace en bâtonnet",329,3.3,33.3,20.0,"bâtonnet","bâtonnets",70,"ns","ep","magnum esquimau"],
 ["c32004","Muesli",433,8.9,63.4,14.3,"bol","bols",45,"fs","ep","cereales"],
 ["c32109","Muesli croustillant, granola",446,9.2,64.7,15.1,"bol","bols",45,"fs","ep","cruesli"],
 ["c32014","Corn flakes",372,6.9,82.4,0.7,"bol","bols",30,"fs","ep","petales de mais cereales"],
 ["c32001","Céréales chocolatées",393,8.2,74.7,5.1,"bol","bols",35,"fs","ep","chocapic"],
 ["c32140","Flocons d’avoine",369,10.6,57.7,7.8,"c. à soupe","c. à soupe",10,"cs","ep","porridge gruau"],
 ["c16400","Beurre",753,0.6,0.7,83.0,"noisette","noisettes",10,"ns","ep","beurre doux tartine"],
 ["c16402","Beurre demi-sel",725,0.8,0.5,80.0,"noisette","noisettes",10,"ns","ep","sale"],
 ["c16590","Margarine",650,0.0,0.1,72.1,"noisette","noisettes",10,"ns","ep"],
 ["c31024","Confiture",248,0.2,60.5,0.5,"c. à café","c. à café",10,"cs","ep","gelee marmelade"],
 ["c31008","Miel",331,0.7,82.1,0.0,"c. à café","c. à café",7,"cs","ep"],
 ["c31032","Pâte à tartiner chocolat noisette",549,5.0,57.9,32.4,"c. à soupe","c. à soupe",15,"cs","ep","nutella choco"],
 ["e1","Pâte de spéculoos",585,3.0,57.0,38.0,"c. à soupe","c. à soupe",15,"cs","ep","lotus",1],
 ["c15202","Beurre de cacahuète",643,22.2,17.3,51.4,"c. à soupe","c. à soupe",15,"cs","ep","arachide"],
 ["c31034","Sirop d’érable",269,0.0,67.2,0.1,"c. à soupe","c. à soupe",15,"cs","ep"],
 ["c31016","Sucre",399,0.0,99.7,0.0,"morceau","morceaux",5,"n","ep","sucre en poudre"],
 ["c19041","Lait demi-écrémé",47.7,3.5,5.0,1.6,"verre","verres",200,"fl","fr"],
 ["c19023","Lait entier",64.6,3.5,4.8,3.5,"verre","verres",200,"fl","fr"],
 ["c19050","Lait écrémé",34.4,3.6,5.0,0.0,"verre","verres",200,"fl","fr"],
 ["c18900","Boisson au soja",42.4,3.2,1.9,2.1,"verre","verres",200,"fl","fr","lait de soja vegetal"],
 ["c18107","Boisson à l’amande",35.8,1.1,0.7,3.2,"verre","verres",200,"fl","fr","lait d'amande vegetal"],
 ["c18899","Boisson à l’avoine",41.0,0.2,7.8,1.1,"verre","verres",200,"fl","fr","lait d'avoine vegetal"],
 ["c19118","Lait chocolaté",72.8,3.5,11.0,1.6,"verre","verres",200,"fl","fr","cacao cecemel chocolat froid"],
 ["c19593","Yaourt nature",50.1,3.8,4.3,1.7,"pot","pots",125,"fs","fr","yogourt"],
 ["c19594","Yaourt nature 0 %",39.1,4.2,4.9,0.1,"pot","pots",125,"fs","fr","yogourt maigre"],
 ["c19587","Yaourt aux fruits",88.9,3.2,12.6,2.4,"pot","pots",125,"fs","fr","yogourt"],
 ["c19860","Yaourt à la grecque",103,3.0,3.7,8.2,"pot","pots",150,"fs","fr","yogourt grec"],
 ["c19508","Yaourt à boire",65.9,3.2,10.7,0.9,"bouteille","bouteilles",100,"fl","fr","actimel"],
 ["c19644","Fromage blanc 0 %",48.4,7.3,4.2,0.1,"pot","pots",100,"fs","fr","maigre"],
 ["c19646","Fromage blanc",75.7,7.3,3.9,3.2,"pot","pots",100,"fs","fr","demi-ecreme"],
 ["c19664","Petit-suisse",88.0,9.7,3.1,3.9,"pot","pots",60,"n","fr"],
 ["c19410","Crème fraîche",285,2.3,1.4,29.9,"c. à soupe","c. à soupe",15,"cs","fr","creme epaisse"],
 ["c19430","Crème légère",189,2.8,4.3,17.6,"c. à soupe","c. à soupe",15,"cs","fr"],
 ["c19420","Crème chantilly",305,2.1,10.6,28.2,"c. à soupe","c. à soupe",10,"cs","fr","fouettee"],
 ["c12115","Emmental",373,27.9,0.0,28.8,"tranche","tranches",25,"ns","fr","gruyere"],
 ["c12736","Gouda",369,24.7,0.0,30.2,"tranche","tranches",25,"ns","fr","fromage hollande jeune"],
 ["c12726","Cheddar",399,24.7,1.2,32.6,"tranche","tranches",20,"ns","fr"],
 ["c12110","Comté",413,27.8,0.0,33.8,"portion","portions",30,"ns","fr"],
 ["c12007","Camembert",275,19.2,1.3,21.5,"portion","portions",30,"ns","fr"],
 ["c12021","Brie",276,21.4,1.2,20.7,"portion","portions",30,"ns","fr"],
 ["c12812","Fromage de chèvre",285,18.8,0.0,23.3,"rondelle","rondelles",20,"ns","fr","buche"],
 ["c12500","Roquefort, bleu",384,19.5,0.0,33.9,"portion","portions",30,"ns","fr","fromage bleu"],
 ["c12749","Fromage à raclette",342,23.4,0.0,27.5,"tranche","tranches",30,"ns","fr"],
 ["c12029","Maroilles, fromage à croûte lavée",338,22.3,0.0,27.8,"portion","portions",30,"ns","fr","herve"],
 ["c12120","Parmesan",411,31.1,1.1,31.0,"c. à soupe","c. à soupe",7,"cs","fr","grana rape"],
 ["c12300","Fromage fondu en tranchette",246,14.1,5.3,18.5,"tranchette","tranchettes",20,"n","fr","toastinette burger"],
 ["c12303","Fromage fondu en portion",238,11.2,8.5,17.6,"portion","portions",17,"n","fr","vache qui rit kiri"],
 ["c12070","Fromage frais à tartiner ail et fines herbes",320,8.0,2.7,30.8,"c. à soupe","c. à soupe",20,"cs","fr","boursin tartare"],
 ["c12068","Fromage frais à tartiner",225,6.2,3.3,20.7,"c. à soupe","c. à soupe",20,"cs","fr","philadelphia"],
 ["c19585","Ricotta",145,8.1,4.1,10.7,"c. à soupe","c. à soupe",30,"cs","fr"],
 ["c19584","Mascarpone",369,6.0,3.1,37.0,"c. à soupe","c. à soupe",25,"cs","fr"],
 ["c12118","Fromage râpé",368,27.6,0.6,28.2,"poignée","poignées",20,"fs","fr","gruyere rape"],
 ["c6251","Steak haché 5 % cuit",155,25.5,0.0,5.8,"steak","steaks",100,"ds","vi","boeuf hache maigre"],
 ["c6255","Steak haché 15 % cuit",239,23.6,0.0,16.1,"steak","steaks",100,"ds","vi","boeuf hache burger"],
 ["c6200","Steak de bœuf grillé",128,27.6,0.0,1.9,"steak","steaks",130,"ds","vi","bifteck"],
 ["c6100","Entrecôte",198,25.5,0.0,10.7,"pièce","pièces",180,"ds","vi","boeuf"],
 ["c6210","Rosbif",126,24.1,0.3,3.2,"tranche","tranches",40,"ns","vi","roti de boeuf"],
 ["c6230","Bœuf mijoté",172,34.0,0.0,4.0,"portion","portions",130,"fs","vi","bourguignon carbonnade pot-au-feu"],
 ["c36018","Blanc de poulet cuit",141,30.1,0.0,2.0,"blanc","blancs",120,"ds","vi","filet escalope"],
 ["c36006","Cuisse de poulet rôtie",171,24.8,0.0,8.0,"cuisse","cuisses",150,"ds","vi","pilon"],
 ["c36005","Poulet rôti",204,28.9,0.0,9.9,"portion","portions",130,"fs","vi"],
 ["c36308","Escalope de dinde cuite",139,30.1,0.0,2.1,"escalope","escalopes",120,"ds","vi","filet"],
 ["c28101","Côte de porc grillée",211,29.6,0.0,10.3,"côte","côtes",130,"ds","vi","cotelette"],
 ["c28301","Rôti de porc",163,30.5,0.7,4.3,"tranche","tranches",50,"ns","vi"],
 ["c28203","Filet mignon de porc cuit",168,26.1,0.0,7.1,"portion","portions",130,"fs","vi"],
 ["c6520","Escalope de veau",147,31.0,0.0,2.5,"escalope","escalopes",120,"ds","vi"],
 ["c21501","Côtelette d’agneau",240,25.7,0.0,15.2,"côtelette","côtelettes",60,"ns","vi"],
 ["c21503","Gigot d’agneau",169,26.8,0.0,6.8,"tranche","tranches",60,"ns","vi"],
 ["c34002","Lapin",167,20.5,0.5,9.2,"portion","portions",150,"fs","vi"],
 ["c36205","Magret de canard",188,26.7,0.0,9.1,"portion","portions",130,"fs","vi"],
 ["c25163","Boulettes de viande",217,18.5,5.7,13.3,"boulette","boulettes",30,"n","vi","boulet"],
 ["c30011","Saucisse de porc",279,18.8,1.3,22.1,"saucisse","saucisses",100,"ds","vi","campagne chipolata barbecue"],
 ["c30005","Chipolata",283,18.8,0.8,22.4,"saucisse","saucisses",50,"n","vi"],
 ["c30155","Merguez",283,19.8,1.8,21.8,"merguez","merguez",50,"n","vi"],
 ["c30134","Saucisse de Francfort",279,13.7,3.4,23.4,"saucisse","saucisses",45,"n","vi","knack strasbourg hot dog"],
 ["c30730","Cervelas",278,11.9,1.6,24.8,"pièce","pièces",100,"ds","vi"],
 ["c8801","Boudin blanc",244,10.0,3.6,21.0,"boudin","boudins",100,"ds","vi"],
 ["c8703","Boudin noir",297,12.2,0.3,27.1,"boudin","boudins",100,"ds","vi"],
 ["c25089","Cordon bleu",226,14.0,14.6,12.2,"pièce","pièces",100,"ns","vi"],
 ["c36027","Nuggets de poulet",250,15.6,19.4,11.6,"nugget","nuggets",18,"n","vi","croquette poulet"],
 ["c40107","Foie",140,19.0,9.2,3.0,"portion","portions",120,"fs","vi","abats"],
 ["c28900","Jambon blanc",113,21.0,0.8,2.8,"tranche","tranches",40,"n","vi","jambon cuit"],
 ["c28800","Jambon cru",239,25.9,4.3,13.2,"tranche","tranches",20,"n","vi","parme serrano ardenne"],
 ["c28963","Blanc de poulet ou de dinde en tranches",105,20.7,1.4,1.8,"tranche","tranches",30,"n","vi","blanc de poulet"],
 ["c28727","Filet de bacon",118,23.1,0.7,2.6,"tranche","tranches",15,"n","vi","lard"],
 ["c28725","Lardons",277,14.7,4.8,22.1,"poignée","poignées",50,"fs","vi","lard"],
 ["c30300","Saucisson sec",418,24.2,5.5,33.1,"rondelle","rondelles",5,"n","vi","salami"],
 ["c30350","Salami",457,17.7,2.6,41.8,"tranche","tranches",10,"n","vi"],
 ["c30315","Chorizo",425,23.5,1.2,36.1,"rondelle","rondelles",5,"n","vi"],
 ["c30789","Mortadelle",310,15.2,0.7,27.4,"tranche","tranches",15,"n","vi","saucisson de jambon"],
 ["c8211","Pâté",323,15.5,1.5,28.2,"tranche","tranches",40,"ns","vi","terrine pate de foie"],
 ["c8001","Rillettes",413,16.7,0.1,38.3,"c. à soupe","c. à soupe",20,"cs","vi"],
 ["e2","Américain préparé",250,16.0,2.0,20.0,"c. à soupe","c. à soupe",30,"cs","vi","filet americain tartare prepare",1],
 ["c6250","Filet américain nature",130,21.9,0.3,4.6,"portion","portions",120,"fs","vi","steak tartare boeuf hache cru"],
 ["c26038","Saumon cuit",199,23.0,0.9,11.5,"pavé","pavés",120,"ds","fr","pave"],
 ["c26037","Saumon fumé",184,22.2,0.1,10.5,"tranche","tranches",30,"n","fr"],
 ["c26025","Cabillaud cuit",106,24.5,0.0,0.9,"filet","filets",130,"ds","fr","poisson blanc morue"],
 ["c26039","Thon au naturel",143,26.8,0.0,3.9,"petite boîte","petites boîtes",100,"fs","fr","boite"],
 ["c26180","Thon à l’huile",206,23.3,0.8,12.2,"petite boîte","petites boîtes",100,"fs","fr","boite"],
 ["c26034","Sardines à l’huile",217,23.3,0.3,13.7,"sardine","sardines",20,"n","fr","boite"],
 ["c26097","Maquereau en conserve",202,17.8,1.0,14.1,"filet","filets",80,"ns","fr"],
 ["c26030","Poisson pané",194,11.9,13.5,10.0,"bâtonnet","bâtonnets",30,"n","fr","fish stick batonnet"],
 ["c10007","Crevettes cuites",91.3,20.5,0.2,0.8,"poignée","poignées",60,"fs","fr","scampi gambas"],
 ["c10013","Moules",108,17.2,5.1,2.1,"portion","portions",150,"fs","fr","moules-frites"],
 ["c26046","Surimi",117,7.5,11.8,4.3,"bâtonnet","bâtonnets",17,"n","fr"],
 ["c25456","Sushi, maki",171,6.7,26.9,3.7,"pièce","pièces",28,"n","fr","nigiri california"],
 ["c9811","Pâtes cuites",167,6.1,31.4,1.1,"assiette","assiettes",200,"fs","fe","spaghetti penne macaroni nouilles"],
 ["c9871","Pâtes complètes cuites",179,7.3,31.3,1.4,"assiette","assiettes",200,"fs","fe","spaghetti"],
 ["c9104","Riz blanc cuit",155,3.1,33.2,0.7,"bol","bols",150,"fs","fe","basmati thai"],
 ["c9103","Riz complet cuit",187,3.9,37.6,1.8,"bol","bols",150,"fs","fe"],
 ["c9683","Semoule cuite",164,5.8,31.0,0.9,"bol","bols",150,"fs","fe","couscous"],
 ["c9341","Quinoa cuit",149,4.7,27.9,1.1,"bol","bols",150,"fs","fe"],
 ["c9691","Boulgour cuit",131,4.3,24.1,1.0,"bol","bols",150,"fs","fe"],
 ["c4014","Pommes de terre vapeur",76.0,1.8,15.8,0.2,"pomme de terre","pommes de terre",100,"ds","fe","nature bouillie patate"],
 ["c4026","Pomme de terre au four",91.4,2.5,19.0,0.1,"pomme de terre","pommes de terre",180,"ds","fe","robe des champs"],
 ["c4040","Purée de pommes de terre",117,2.0,11.3,6.7,"assiette","assiettes",200,"fs","fe","stoemp"],
 ["c4032","Frites",258,3.3,32.7,11.9,"portion","portions",150,"fs","fe","friterie cornet"],
 ["c4032_2","Cornet de frites de friterie",258,3.3,32.7,11.9,"petit cornet","petits cornets",250,"fs","fe","fritkot baraque"],
 ["c4027","Pommes de terre sautées",156,2.8,23.0,4.8,"portion","portions",150,"fs","fe","rissolees"],
 ["c4049","Croquettes de pommes de terre",164,2.5,22.4,6.6,"croquette","croquettes",25,"n","fe","pommes duchesse noisette"],
 ["c25056","Gratin dauphinois",113,3.4,14.5,4.2,"portion","portions",200,"fs","fe"],
 ["c4102","Patate douce cuite",79.1,1.7,16.3,0.1,"portion","portions",150,"fs","fe"],
 ["c25510","Gnocchis",178,5.0,34.1,2.0,"assiette","assiettes",200,"fs","fe"],
 ["c9615","Polenta",76.1,1.4,16.9,0.1,"portion","portions",150,"fs","fe"],
 ["c9081","Blé cuit (type Ebly)",153,5.4,28.2,1.1,"bol","bols",150,"fs","fe"],
 ["c25243","Nouilles asiatiques cuites",164,3.8,21.1,6.9,"bol","bols",200,"fs","fe","ramen chinoises riz"],
 ["c20587","Lentilles cuites",125,10.1,16.2,0.6,"bol","bols",150,"fs","ep"],
 ["c20507","Pois chiches cuits",148,8.3,17.7,3.0,"bol","bols",150,"fs","ep"],
 ["c20503","Haricots rouges cuits",116,9.6,12.3,0.6,"bol","bols",150,"fs","ep"],
 ["c20502","Haricots blancs cuits",112,6.8,12.0,1.1,"bol","bols",150,"fs","ep","cassoulet"],
 ["c20904","Tofu",147,13.4,2.9,8.5,"portion","portions",100,"fs","ep","soja"],
 ["c25621","Houmous",258,8.1,9.0,19.9,"c. à soupe","c. à soupe",25,"cs","ep","hummus"],
 ["c25590","Falafels",211,7.4,17.7,10.8,"falafel","falafels",25,"n","ep"],
 ["c20276","Tomate",17.5,0.5,3.4,0.2,"tomate","tomates",120,"d","fl"],
 ["c20172","Tomates cerises",31.8,1.3,5.6,0.2,"tomate","tomates",12,"n","fl"],
 ["c20019","Concombre",16.8,0.7,2.9,0.1,"quart","quarts",75,"n","fl"],
 ["c20009","Carotte crue",30.2,0.8,5.2,0.2,"carotte","carottes",80,"d","fl","rapee"],
 ["c20307","Carottes cuites",40.3,0.6,7.3,0.3,"portion","portions",150,"fs","fl"],
 ["c20031","Salade verte",14.7,1.4,1.2,0.2,"bol","bols",50,"fs","fl","laitue mache roquette"],
 ["c20030","Haricots verts",29.4,2.0,3.0,0.2,"portion","portions",150,"fs","fl","princesses"],
 ["c20037","Petits pois",61.4,5.8,4.7,0.9,"portion","portions",150,"fs","fl"],
 ["c20304","Brocoli",38.0,4.1,2.5,0.7,"portion","portions",150,"fs","fl"],
 ["c20312","Chou-fleur",30.5,2.6,3.4,0.3,"portion","portions",150,"fs","fl"],
 ["c20021","Courgettes cuites",15.5,0.9,1.4,0.4,"portion","portions",150,"fs","fl"],
 ["c20027","Épinards",19.6,3.2,0.2,0.1,"portion","portions",150,"fs","fl"],
 ["c20327","Poireaux",24.7,2.6,2.2,0.1,"portion","portions",150,"fs","fl"],
 ["c20056","Champignons",21.0,2.1,1.8,0.4,"portion","portions",100,"fs","fl"],
 ["c20085","Poivron",22.5,0.8,3.4,0.2,"demi","demis",75,"n","fl"],
 ["c20002","Aubergine cuite",27.1,0.8,4.2,0.2,"portion","portions",150,"fs","fl"],
 ["c20116","Chou",35.2,1.4,4.6,0.6,"portion","portions",150,"fs","fl","chou rouge"],
 ["c20058","Choux de Bruxelles",43.9,3.4,4.6,0.3,"portion","portions",150,"fs","fl"],
 ["c20026","Chicon, endive",16.6,1.2,2.8,0.2,"chicon","chicons",120,"d","fl","witloof"],
 ["c25073","Chicons au gratin",109,7.4,4.7,6.3,"portion","portions",250,"fs","fl","endive au jambon"],
 ["c20003","Betterave rouge",41.5,1.4,7.1,0.4,"portion","portions",100,"fs","fl"],
 ["c20066","Maïs doux",105,2.7,18.3,1.7,"c. à soupe","c. à soupe",25,"cs","fl"],
 ["c13004","Avocat",203,1.6,0.0,20.6,"demi","demis",80,"n","fl","guacamole"],
 ["c20034","Oignon",39.0,1.1,6.2,0.6,"oignon","oignons",100,"d","fl"],
 ["c25018","Ratatouille",57.1,1.2,5.0,3.1,"portion","portions",200,"fs","fl"],
 ["c20051","Macédoine de légumes",40.4,2.3,5.6,0.3,"portion","portions",150,"fs","fl","jardiniere"],
 ["c13184","Olives",165,1.3,0.7,16.6,"poignée","poignées",30,"fs","fl","vertes noires"],
 ["c11097","Cornichons",36.0,1.2,5.0,0.3,"cornichon","cornichons",8,"n","fl"],
 ["c13039","Pomme",54.0,0.2,11.6,0.2,"pomme","pommes",150,"d","fl"],
 ["c13005","Banane",87.6,1.1,19.7,0.2,"banane","bananes",120,"d","fl"],
 ["c13034","Orange",42.0,0.8,8.0,0.2,"orange","oranges",150,"d","fl"],
 ["c13024","Clémentine, mandarine",45.5,0.8,9.2,0.2,"clémentine","clémentines",70,"n","fl"],
 ["c13037","Poire",56.6,0.4,12.3,0.3,"poire","poires",150,"d","fl"],
 ["c13044","Raisin",71.6,0.8,16.6,0.2,"grappe","grappes",100,"fs","fl"],
 ["c13014","Fraises",35.1,0.6,6.0,0.2,"bol","bols",150,"fs","fl"],
 ["c13015","Framboises",47.9,1.2,5.8,0.8,"poignée","poignées",60,"fs","fl"],
 ["c13028","Myrtilles",57.7,0.9,10.6,0.3,"poignée","poignées",60,"fs","fl"],
 ["c13008","Cerises",53.7,0.8,13.0,0.1,"poignée","poignées",80,"fs","fl"],
 ["c13021","Kiwi",60.9,0.9,11.0,0.6,"kiwi","kiwis",75,"n","fl"],
 ["c13043","Pêche, nectarine",37.9,0.9,7.5,0.2,"pêche","pêches",130,"n","fl"],
 ["c13000","Abricot",44.1,0.8,9.0,0.2,"abricot","abricots",45,"n","fl"],
 ["c13100","Prune",51.6,0.7,9.9,0.3,"prune","prunes",40,"n","fl"],
 ["c13026","Melon",59.8,1.1,14.8,0.2,"tranche","tranches",150,"ns","fl"],
 ["c13036","Pastèque",35.4,0.7,8.3,0.2,"tranche","tranches",200,"ns","fl"],
 ["c13002","Ananas",51.6,0.2,11.7,0.2,"tranche","tranches",80,"ns","fl"],
 ["c13025","Mangue",71.1,0.6,14.3,0.2,"demi","demis",150,"ns","fl"],
 ["c13040","Pamplemousse",33.5,0.8,5.9,0.2,"demi","demis",150,"n","fl"],
 ["c13009","Citron",24.3,0.2,1.6,0.2,"citron","citrons",60,"d","fl","jus"],
 ["c13134","Salade de fruits",79.3,0.6,18.0,0.2,"bol","bols",150,"fs","fl"],
 ["c13011","Dattes",287,1.8,64.7,0.2,"datte","dattes",8,"n","fl"],
 ["c13046","Raisins secs",322,3.0,73.2,0.9,"c. à soupe","c. à soupe",15,"cs","fl"],
 ["c13001","Abricots secs",239,2.9,59.1,0.5,"abricot","abricots",8,"n","fl"],
 ["c13042","Pruneaux",229,1.6,55.4,0.4,"pruneau","pruneaux",8,"n","fl"],
 ["c13013","Figues sèches",261,2.9,55.0,1.2,"figue","figues",20,"n","fl"],
 ["c15000","Amandes",615,18.8,9.5,51.3,"poignée","poignées",25,"fs","ep"],
 ["c15005","Noix",709,13.3,6.9,67.3,"poignée","poignées",25,"fs","ep","cerneaux"],
 ["c15004","Noisettes",632,14.4,7.2,56.9,"poignée","poignées",25,"fs","ep"],
 ["c15019","Noix de cajou",632,15.2,26.7,49.5,"poignée","poignées",25,"fs","ep"],
 ["c15009","Pistaches",617,18.9,15.9,49.5,"poignée","poignées",25,"fs","ep"],
 ["c15002","Cacahuètes salées",635,22.9,14.2,50.8,"poignée","poignées",30,"fs","ep","arachides"],
 ["c15048","Mélange de noix et fruits secs",493,8.3,51.0,26.3,"poignée","poignées",30,"fs","ep","etudiant"],
 ["c15047","Graines de chia",454,16.5,7.7,30.7,"c. à soupe","c. à soupe",10,"cs","ep"],
 ["c15011","Graines de tournesol",653,21.3,10.1,55.5,"c. à soupe","c. à soupe",10,"cs","ep","courge"],
 ["c17270","Huile d’olive",899,0.2,0.0,99.9,"c. à soupe","c. à soupe",10,"cs","ep"],
 ["c17440","Huile de tournesol",900,0.2,0.0,100,"c. à soupe","c. à soupe",10,"cs","ep","huile de cuisson friture"],
 ["c11054","Mayonnaise",692,1.3,3.4,74.5,"c. à soupe","c. à soupe",15,"cs","ep","mayo"],
 ["c11008","Ketchup",108,1.2,23.7,0.2,"c. à soupe","c. à soupe",15,"cs","ep"],
 ["c11013","Moutarde",151,6.9,4.3,11.2,"c. à café","c. à café",5,"cs","ep"],
 ["c11100","Sauce barbecue",136,0.6,30.3,0.6,"c. à soupe","c. à soupe",15,"cs","ep"],
 ["e3","Sauce andalouse",330,1.0,10.0,32.0,"c. à soupe","c. à soupe",15,"cs","ep","friterie",1],
 ["e4","Sauce samouraï",360,1.0,8.0,36.0,"c. à soupe","c. à soupe",15,"cs","ep","friterie piquante",1],
 ["c11051","Sauce tartare",500,0.9,5.1,52.7,"c. à soupe","c. à soupe",15,"cs","ep","friterie"],
 ["c11244","Sauce cocktail",572,1.3,9.2,58.7,"c. à soupe","c. à soupe",15,"cs","ep","friterie"],
 ["c11102","Sauce béarnaise",455,0.9,4.9,47.7,"c. à soupe","c. à soupe",15,"cs","ep"],
 ["c11110","Vinaigrette",475,0.6,2.9,51.0,"c. à soupe","c. à soupe",10,"cs","ep","sauce salade"],
 ["c11104","Sauce soja",39.9,7.2,1.7,0.2,"c. à soupe","c. à soupe",10,"cs","ep"],
 ["c11107","Sauce tomate",78.8,1.5,7.7,4.2,"portion","portions",100,"fs","ep","coulis napolitaine"],
 ["c11114","Sauce bolognaise",93.8,4.2,7.3,4.8,"portion","portions",125,"fs","ep"],
 ["c11179","Pesto",370,3.9,6.6,35.4,"c. à soupe","c. à soupe",15,"cs","ep"],
 ["c11101","Sauce béchamel",105,2.6,6.2,7.4,"portion","portions",60,"fs","ep","sauce blanche"],
 ["c11115","Sauce au poivre",88.9,1.3,5.3,6.7,"portion","portions",50,"fs","ep","creme champignons archiduc"],
 ["c11132","Sauce curry",77.4,1.0,10.6,3.2,"portion","portions",60,"fs","ep"],
 ["c25081","Lasagnes à la bolognaise",134,6.3,13.5,5.7,"portion","portions",300,"fs","ep","lasagne"],
 ["c25085","Spaghetti bolognaise",116,5.3,13.6,4.1,"assiette","assiettes",350,"fs","ep","pates bolo"],
 ["c25135","Pâtes carbonara",161,5.9,14.2,8.7,"assiette","assiettes",300,"fs","ep","spaghetti"],
 ["c25435","Pizza",228,10.7,26.2,8.5,"part","parts",100,"fs","ep","quart de pizza"],
 ["c25405","Quiche lorraine",269,8.4,21.5,16.4,"part","parts",130,"fs","ep","tarte salee"],
 ["c25009","Hachis parmentier",138,6.0,9.4,8.2,"portion","portions",300,"fs","ep"],
 ["c25138","Couscous garni",130,7.5,15.6,3.9,"assiette","assiettes",350,"fs","ep"],
 ["c25031","Paella",148,7.9,17.1,4.9,"assiette","assiettes",300,"fs","ep"],
 ["c25111","Chili con carne",118,7.1,13.0,3.4,"assiette","assiettes",300,"fs","ep"],
 ["c25088","Riz cantonais",164,5.5,23.6,4.9,"assiette","assiettes",250,"fs","ep","nasi goreng"],
 ["c25174","Poulet au curry",125,10.6,4.1,6.9,"portion","portions",250,"fs","ep"],
 ["c25001","Blanquette de veau",113,15.4,3.1,4.0,"portion","portions",250,"fs","ep"],
 ["c25033","Bœuf bourguignon",84.3,10.3,4.2,2.6,"portion","portions",250,"fs","ep","carbonnade"],
 ["c25580","Vol-au-vent",252,6.4,19.1,16.3,"portion","portions",200,"fs","ep","bouchee a la reine"],
 ["c25003","Choucroute garnie",109,5.1,2.8,8.1,"assiette","assiettes",350,"fs","ep"],
 ["c25019","Raviolis",95.3,4.2,12.5,2.8,"assiette","assiettes",250,"fs","ep","ravioli tortellini"],
 ["c25122","Gratin de pâtes",179,7.1,16.4,9.2,"portion","portions",250,"fs","ep","macaroni jambon fromage"],
 ["c25137","Tartiflette",161,6.0,13.5,8.9,"portion","portions",250,"fs","ep"],
 ["c25123","Moussaka",147,5.8,5.2,10.8,"portion","portions",250,"fs","ep"],
 ["c25103","Tomates farcies",127,6.0,3.0,9.7,"tomate","tomates",150,"n","ep"],
 ["c25583","Nem",237,6.9,22.6,12.7,"nem","nems",40,"n","ep","loempia rouleau de printemps"],
 ["c25428","Kebab, dürüm",232,15.2,17.0,10.9,"pièce","pièces",300,"ds","ep","durum pita grec"],
 ["c25413","Hamburger",251,13.3,29.5,8.4,"burger","burgers",110,"ns","ep","fast-food mcdo"],
 ["c25644","Cheeseburger",265,13.6,22.7,13.0,"burger","burgers",120,"ns","ep","fast-food"],
 ["c25521","Sandwich jambon fromage",298,13.4,30.2,13.2,"demi-baguette","demi-baguettes",200,"ds","ep","club dagobert"],
 ["c25543","Sandwich garni",293,11.7,33.2,12.1,"demi-baguette","demi-baguettes",200,"ds","ep","baguette"],
 ["c25547","Croque-monsieur",253,10.6,26.1,11.4,"croque","croques",120,"ns","ep"],
 ["c25403","Hot-dog",278,10.9,26.3,13.8,"pièce","pièces",130,"ns","ep"],
 ["c25647","Wrap au poulet",222,9.6,23.6,9.2,"wrap","wraps",200,"ds","ep"],
 ["c26269","Taboulé",176,5.9,20.1,7.5,"portion","portions",150,"fs","ep"],
 ["c25628","Salade César",151,8.1,4.9,10.0,"assiette","assiettes",250,"fs","ep"],
 ["c26257","Carottes râpées assaisonnées",74.2,0.8,5.7,4.8,"portion","portions",100,"fs","ep"],
 ["c25606","Salade de pommes de terre",127,2.7,9.9,8.2,"portion","portions",150,"fs","ep"],
 ["c25903","Soupe de légumes",36.8,0.8,4.5,1.4,"bol","bols",250,"fl","ep","potage"],
 ["c25914","Soupe à la tomate",36.2,0.8,5.9,0.9,"bol","bols",250,"fl","ep","potage"],
 ["c25945","Velouté de potiron",36.2,0.7,4.5,1.5,"bol","bols",250,"fl","ep","soupe"],
 ["e5","Croquettes au fromage",300,10.0,22.0,19.0,"croquette","croquettes",60,"n","ep","fondu parmesan",1],
 ["c25578","Friand, pâté croûte",311,8.4,27.5,18.2,"pièce","pièces",120,"ns","ep","pain-saucisse feuillete saucisse"],
 ["e6","Fricadelle",250,13.0,1.0,21.0,"pièce","pièces",100,"n","ep","fricandelle friterie",1],
 ["e7","Boulets sauce lapin",215,12.0,8.0,15.0,"boulet","boulets",130,"n","ep","liegeois boulette",1],
 ["e8","Mitraillette",255,9.0,27.0,12.0,"demi-baguette","demi-baguettes",450,"d","ep","friterie",1],
 ["c31074","Chocolat noir",591,10.4,26.9,46.3,"carré","carrés",10,"n","ep"],
 ["c31004","Chocolat au lait",550,7.5,58.9,30.8,"carré","carrés",10,"n","ep"],
 ["c31010","Chocolat blanc",563,6.2,57.1,34.2,"carré","carrés",10,"n","ep"],
 ["c31001","Barre chocolatée",496,3.7,66.4,24.1,"barre","barres",45,"n","ep","mars snickers twix"],
 ["c31063","Praline",558,9.1,51.5,34.7,"praline","pralines",12,"n","ep","chocolat belge bonbon"],
 ["c31060","Bonbons",339,4.9,76.9,0.5,"poignée","poignées",25,"fs","ep","haribo"],
 ["c31106","Barre de céréales",451,6.5,73.0,14.9,"barre","barres",25,"n","ep"],
 ["e9","Barre protéinée",365,36.0,33.0,11.0,"barre","barres",55,"n","ep","proteine",1],
 ["c4004","Chips",532,6.0,51.0,32.7,"poignée","poignées",30,"fs","ep"],
 ["c38399","Biscuits apéritifs",480,10.2,61.2,20.9,"poignée","poignées",30,"fs","ep","tuc crackers"],
 ["c9230","Pop-corn",477,8.3,50.2,24.6,"bol","bols",30,"fs","ep"],
 ["c18018","Cola",40.1,0.0,10.0,0.0,"canette","canettes",330,"fl","ep","coca soda"],
 ["c18060","Cola sans sucre",1.0,0.0,0.2,0.0,"canette","canettes",330,"fl","ep","coca zero light"],
 ["c18010","Limonade",33.0,0.0,8.2,0.0,"canette","canettes",330,"fl","ep","sprite soda"],
 ["c18049","Soda à l’orange",33.6,0.0,8.4,0.0,"canette","canettes",330,"fl","ep","fanta"],
 ["c18075","Thé glacé",23.2,0.0,5.8,0.0,"canette","canettes",330,"fl","ep","ice tea"],
 ["c18352","Boisson énergisante",40.9,0.1,10.2,0.0,"canette","canettes",250,"fl","ep","red bull"],
 ["c2013","Jus d’orange",44.8,0.7,9.2,0.2,"verre","verres",200,"fl","ep"],
 ["c2074","Jus de pomme",48.9,0.2,11.4,0.1,"verre","verres",200,"fl","ep"],
 ["c2035","Jus multifruits",46.5,0.2,11.2,0.1,"verre","verres",200,"fl","ep"],
 ["c2500","Smoothie",60.2,0.6,12.9,0.3,"verre","verres",250,"fl","ep"],
 ["c5001","Bière blonde, pils",39.0,0.4,3.1,0.0,"verre","verres",250,"fl","ep","pils jupiler"],
 ["c5002","Bière spéciale",62.5,0.5,4.6,0.0,"bouteille","bouteilles",330,"fl","ep","trappiste triple abbaye"],
 ["c5030","Bière sans alcool",29.4,0.2,6.1,0.1,"bouteille","bouteilles",250,"fl","ep"],
 ["c5214","Vin rouge",75.7,0.2,0.0,0.2,"verre","verres",125,"fl","ep"],
 ["c5215","Vin blanc",55.3,0.2,0.2,0.0,"verre","verres",125,"fl","ep"],
 ["c5216","Vin rosé",69.2,0.1,1.4,0.0,"verre","verres",125,"fl","ep"],
 ["c5207","Champagne, vin mousseux",76.1,0.3,1.4,0.0,"coupe","coupes",100,"fl","ep","cava prosecco"],
 ["c1005","Whisky, alcool fort",252,0.0,0.1,0.0,"dose","doses",40,"fl","ep","rhum vodka gin"],
 ["c1000","Pastis",274,0.0,2.9,0.0,"dose","doses",20,"fl","ep","apero"],
 ["c5006","Cidre",35.9,0.0,2.6,0.0,"verre","verres",200,"fl","ep"],
 ["c18104","Chocolat chaud",65.9,3.8,9.5,1.4,"tasse","tasses",200,"fl","ep","cacao"],
 ["c18071","Café noir",6.5,0.2,1.2,0.2,"tasse","tasses",100,"fl","ep","expresso"],
 ["c18151","Cappuccino",21.5,1.4,2.3,0.8,"tasse","tasses",200,"fl","ep","cafe au lait latte"],
];
'use strict';
/* =====================================================================
   CŒUR : données (aliments, repas) et calculs. Repris de Rang S, sans le sport.
   Aucun accès à la page ici : tout se teste séparément.
   ===================================================================== */

const JOURS = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
const JOURS_L = { lun: 'Lundi', mar: 'Mardi', mer: 'Mercredi', jeu: 'Jeudi', ven: 'Vendredi', sam: 'Samedi', dim: 'Dimanche' };
const SLOTS = ['pdj', 'dej', 'col', 'din'];
const SLOTS_L = { pdj: 'Petit-déjeuner', dej: 'Déjeuner', col: 'Collation', din: 'Dîner', extra: 'En plus' };
const RAYONS = [['fl', 'Fruits et légumes'], ['vi', 'Viandes et volailles'], ['po', 'Poissonnerie'], ['fr', 'Frais et œufs'], ['fe', 'Féculents et pain'],
  ['ep', 'Épicerie et conserves'], ['su', 'Surgelés'], ['pl', 'Placard à vérifier']];

/* ---------- Outils ---------- */
const r5 = x => Math.round(x / 5) * 5;
const r10 = x => Math.round(x / 10) * 10;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const norm = s => String(s || '').trim().toLowerCase();
function nf(x, d) { d = d || 0; return Number(x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }); }
function sgn(x, d) { const v = +(+x).toFixed(d || 0); return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v), d || 0); }
function isoOf(dt) { return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'); }
function dateOf(iso) { const a = String(iso).split('-').map(Number); return new Date(a[0], a[1] - 1, a[2], 12); }
function addDays(iso, n) { const d = dateOf(iso); d.setDate(d.getDate() + n); return isoOf(d); }
function dayNum(iso) { const a = String(iso).split('-').map(Number); return Math.round(Date.UTC(a[0], a[1] - 1, a[2]) / 864e5); }
function jourKey(iso) { return JOURS[(dateOf(iso).getDay() + 6) % 7]; }
function mondayOf(iso) { return addDays(iso, -((dateOf(iso).getDay() + 6) % 7)); }

/* =====================================================================
   1. Aliments
   Valeurs pour 100 g (ou 100 ml), moyennes de tables de composition.
   u1 / uN : mesure ménagère (singulier, pluriel) ; ug : grammes par mesure.
   m : 'f' fractions de mesure, 'n' pièces, 'c' cuillères.
   liq : quantités en ml. sg : afficher aussi les grammes. half : demi-pièces admises.
   pk : conditionnement courant [taille, singulier, pluriel]. pl : produit de placard.
   ===================================================================== */
const F = {};
function al(id, n, r, k, p, g, l, u1, uN, ug, m, o) { F[id] = Object.assign({ id, n, r, k, p, g, l, u1, uN, ug, m }, o || {}); }

al('poulet', 'Blanc de poulet', 'vi', 110, 23, 0, 1.8, 'blanc', 'blancs', 150, 'n', { sg: 1, half: 1 });
al('dinde', 'Escalope de dinde', 'vi', 105, 23.5, 0, 1.2, 'escalope', 'escalopes', 150, 'n', { sg: 1, half: 1 });
al('boeuf', 'Bœuf haché 5 % MG', 'vi', 125, 21, 0, 5, 'steak haché', 'steaks hachés', 125, 'n', { sg: 1, half: 1 });
al('porc', 'Filet mignon de porc', 'vi', 120, 22, 0, 3.5, 'part', 'parts', 175, 'n', { sg: 1, half: 1 });
al('jambon', 'Jambon blanc dégraissé', 'vi', 110, 20, 1, 3, 'tranche', 'tranches', 40, 'n');
al('blancdinde', 'Blanc de dinde en tranches', 'vi', 105, 21, 1.5, 1.5, 'tranche', 'tranches', 30, 'n');

al('saumon', 'Pavé de saumon', 'po', 200, 20.4, 0, 13.1, 'pavé', 'pavés', 130, 'n', { sg: 1, half: 1 });
al('cabillaud', 'Filet de cabillaud', 'po', 78, 17.9, 0, 0.7, 'filet', 'filets', 140, 'n', { sg: 1, half: 1 });
al('thon', 'Thon au naturel en boîte', 'ep', 143, 26.8, 0, 3.9, 'petite boîte', 'petites boîtes', 100, 'f', { sg: 1, pk: [100, 'petite boîte', 'petites boîtes'] });

al('oeuf', 'Œufs', 'fr', 143, 12.6, 0.7, 9.9, '', '', 55, 'n');
al('skyr', 'Skyr nature', 'fr', 60, 10.5, 4, 0.2, 'pot', 'pots', 150, 'f', { sg: 1, pk: [150, 'pot', 'pots'] });
al('lait', 'Lait demi-écrémé sans lactose', 'fr', 46, 3.3, 4.8, 1.5, 'verre', 'verres', 250, 'f', { liq: 1, pk: [1000, 'brique d’un litre', 'briques d’un litre'] });
al('emmental', 'Emmental râpé', 'fr', 370, 27, 0, 29, 'poignée', 'poignées', 30, 'f', { sg: 1, pk: [200, 'sachet', 'sachets'] });
al('mozza', 'Mozzarella', 'fr', 250, 18, 2, 19, 'boule', 'boules', 125, 'f', { pk: [125, 'boule', 'boules'] });
al('feta', 'Feta', 'fr', 265, 14, 1, 22, 'bloc', 'blocs', 200, 'f', { sg: 1, pk: [200, 'bloc', 'blocs'] });
al('parmesan', 'Parmesan râpé', 'fr', 400, 36, 0, 28, 'c. à soupe', 'c. à soupe', 7, 'c', { pl: 1 });
al('creme', 'Crème légère 15 %', 'fr', 160, 2.5, 4, 15, 'c. à soupe', 'c. à soupe', 15, 'c', { pk: [200, 'briquette', 'briquettes'] });

al('avoine', 'Flocons d’avoine', 'fe', 370, 13, 59, 7, 'c. à soupe', 'c. à soupe', 10, 'c', { sg: 1 });
al('pain', 'Pain complet', 'fe', 250, 9, 44, 3, 'tranche', 'tranches', 40, 'n');
al('riz', 'Riz basmati (cru)', 'fe', 350, 7.5, 77, 0.8, 'verre', 'verres', 180, 'f', { sg: 1 });
al('pates', 'Pâtes complètes (crues)', 'fe', 350, 13, 66, 2.5, 'verre', 'verres', 80, 'f', { sg: 1 });
al('semoule', 'Semoule de couscous (crue)', 'fe', 360, 12.5, 72, 1.5, 'verre', 'verres', 170, 'f', { sg: 1 });
al('wrap', 'Tortillas de blé', 'fe', 300, 8, 50, 7, '', '', 60, 'n');
al('painburger', 'Pain burger complet', 'fe', 270, 9.5, 46, 4.5, '', '', 75, 'n');
al('galette', 'Galettes de riz', 'fe', 385, 8, 81, 3, '', '', 9, 'n', { pk: [120, 'paquet', 'paquets'] });

al('lentilles', 'Lentilles corail (sèches)', 'ep', 340, 25, 50, 1.5, 'verre', 'verres', 180, 'f', { sg: 1 });
al('haricotsr', 'Haricots rouges en boîte', 'ep', 110, 8, 15, 0.6, 'boîte', 'boîtes', 250, 'f', { sg: 1, pk: [250, 'boîte', 'boîtes'] });
al('poischiches', 'Pois chiches en boîte', 'ep', 130, 7, 17, 2.5, 'boîte', 'boîtes', 240, 'f', { sg: 1, pk: [240, 'boîte', 'boîtes'] });
al('tomconc', 'Tomates concassées', 'ep', 22, 1.1, 3.5, 0.2, 'boîte', 'boîtes', 400, 'f', { pk: [400, 'boîte', 'boîtes'] });
al('coulis', 'Coulis de tomate', 'ep', 35, 1.5, 6, 0.3, 'verre', 'verres', 200, 'f', { sg: 1, pk: [500, 'brique', 'briques'] });
al('coco', 'Lait de coco léger', 'ep', 75, 0.8, 2, 7, 'briquette', 'briquettes', 200, 'f', { liq: 1, pk: [200, 'briquette', 'briquettes'] });
al('mais', 'Maïs doux', 'ep', 90, 3, 16, 1.5, 'petite boîte', 'petites boîtes', 140, 'f', { pk: [140, 'petite boîte', 'petites boîtes'] });
al('huile', 'Huile d’olive', 'ep', 900, 0, 0, 100, 'c. à soupe', 'c. à soupe', 10, 'c', { pl: 1 });
al('bcac', 'Beurre de cacahuète', 'ep', 625, 25, 13, 52, 'c. à soupe', 'c. à soupe', 15, 'c', { pl: 1 });
al('amandes', 'Amandes ou noix', 'ep', 610, 20, 8, 54, 'poignée', 'poignées', 25, 'f', { sg: 1 });
al('miel', 'Miel', 'ep', 304, 0.3, 82, 0, 'c. à café', 'c. à café', 7, 'c', { pl: 1 });
al('choco', 'Chocolat noir 70 %', 'ep', 580, 9, 35, 43, 'carré', 'carrés', 10, 'n');
al('pesto', 'Pesto', 'ep', 470, 5, 5, 47, 'c. à soupe', 'c. à soupe', 15, 'c', { pl: 1 });

al('banane', 'Bananes', 'fl', 89, 1.1, 20, 0.3, '', '', 120, 'n');
al('pomme', 'Pommes', 'fl', 52, 0.3, 12, 0.2, '', '', 150, 'n');
al('clementine', 'Clémentines', 'fl', 47, 0.8, 10.5, 0.2, '', '', 70, 'n');
al('brocoli', 'Brocoli', 'fl', 30, 3, 3, 0.4, 'poignée', 'poignées', 100, 'f', { sg: 1 });
al('courgette', 'Courgettes', 'fl', 17, 1.2, 2.2, 0.3, '', '', 200, 'n', { half: 1 });
al('poivron', 'Poivrons', 'fl', 27, 1, 5, 0.3, '', '', 150, 'n', { half: 1 });
al('tomate', 'Tomates', 'fl', 18, 0.9, 3, 0.2, '', '', 120, 'n', { half: 1 });
al('carotte', 'Carottes', 'fl', 36, 0.8, 7, 0.2, '', '', 80, 'n');
al('oignon', 'Oignons', 'fl', 40, 1.1, 8, 0.1, '', '', 100, 'n', { half: 1 });
al('salade', 'Salade verte', 'fl', 15, 1.3, 1.5, 0.2, 'poignée', 'poignées', 30, 'f', { pk: [200, 'sachet ou une salade', 'sachets ou salades'] });
al('concombre', 'Concombre', 'fl', 12, 0.6, 2, 0.1, '', '', 300, 'n', { half: 1 });
al('champignons', 'Champignons de Paris', 'fl', 22, 3, 1.5, 0.3, 'barquette', 'barquettes', 250, 'f', { sg: 1, pk: [250, 'barquette', 'barquettes'] });
al('pdt', 'Pommes de terre', 'fl', 80, 2, 17, 0.1, '', '', 150, 'n', { sg: 1, half: 1 });

al('fruitsrouges', 'Fruits rouges surgelés', 'su', 45, 1, 8, 0.4, 'poignée', 'poignées', 80, 'f', { sg: 1 });
al('haricotsv', 'Haricots verts surgelés', 'su', 30, 2, 4, 0.2, 'poignée', 'poignées', 100, 'f', { sg: 1 });
al('epinards', 'Épinards surgelés', 'su', 23, 2.9, 1.5, 0.4, 'poignée', 'poignées', 100, 'f', { sg: 1 });
al('wok', 'Légumes pour wok surgelés', 'su', 35, 2, 5, 0.4, 'poignée', 'poignées', 100, 'f', { sg: 1 });

/* ---------- Recherche d'un aliment ----------
   Sans accents ni majuscules, « oe » pour « œ », pluriels confondus, mots dans n'importe quel ordre, petits mots ignorés,
   et une faute de frappe tolérée sur les mots d'au moins cinq lettres. */
const VIDES = new Set(['a', 'au', 'aux', 'd', 'de', 'des', 'du', 'en', 'et', 'l', 'la', 'le', 'les', 'un', 'une']);
const platTexte = s => String(s || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9%]+/g, ' ').trim();
const racineMot = w => (w.length > 3 ? w.replace(/[sx]$/, '') : w);
function motsCles(texte, tous) { return platTexte(texte).split(' ').filter(w => w && (tous || !VIDES.has(w))).map(racineMot); }
function fautes(a, b) {                                    // nombre de lettres à changer, ajouter ou enlever pour passer de a à b
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
/* Une faute admise à partir de cinq lettres, deux à partir de sept ; le mot cherché peut n'être que le début du mot trouvé. */
function presque(w, m) {
  const max = m.length >= 7 ? 2 : m.length >= 5 ? 1 : 0; if (!max || w[0] !== m[0]) return false;
  return [w, w.slice(0, m.length), w.slice(0, m.length + 1)].some(x => Math.abs(x.length - m.length) <= max && fautes(x, m) <= max);
}
/* Note d'un libellé pour les mots cherchés : 0 si l'un d'eux ne s'y retrouve pas ; plus c'est haut, mieux ça colle. */
function noteRecherche(mots, nom, alias) {
  const n = motsCles(nom, true), a = alias ? motsCles(alias, true) : [];
  let note = 0;
  for (const m of mots) {
    let s = 0;
    n.forEach((w, i) => {
      const v = w === m ? (i === 0 ? 100 : 80) : w.startsWith(m) ? (i === 0 ? 72 : 56) : presque(w, m) ? 22 : 0;      // pas de recherche au milieu des mots : « oeuf » ne doit pas ramener le bœuf
      if (v > s) s = v;
    });
    if (s < 50) for (const w of a) { const v = w === m ? 50 : w.startsWith(m) ? 40 : 0; if (v > s) s = v; }
    if (!s) return 0;
    note += s;
  }
  return note / mots.length - Math.min(12, n.length);        // à égalité, le libellé le plus court passe devant
}

/* Aliments et plats du quotidien (src/aliments.js, d'après la table Ciqual de l'Anses) : ils rejoignent la même table, marqués b.
   Ils servent au journal ; les recettes et les courses n'utilisent que les aliments ci-dessus, qui gardent la priorité à nom égal. */
if (typeof BASE !== 'undefined') {
  const cle = n => motsCles(n, true).join(' '), quotidien = new Set(BASE.map(b => cle(b[1])));
  for (const id of Object.keys(F)) if (quotidien.has(cle(F[id].n))) F[id].dbl = 1;      // même aliment des deux côtés : le journal montre celui du quotidien
  for (const b of BASE) {
    const o = b[9], f = { id: b[0], n: b[1], r: b[10], k: b[2], p: b[3], g: b[4], l: b[5], u1: b[6], uN: b[7], ug: b[8], m: o.includes('c') ? 'c' : o.includes('f') ? 'f' : 'n', b: 1, al: b[11] || '' };
    if (o.includes('d')) f.half = 1; if (o.includes('s')) f.sg = 1; if (o.includes('l')) f.liq = 1; if (b[12]) f.est = 1;
    F[f.id] = f;
  }
}
/* Aliments correspondant à une recherche, du meilleur au moins bon. */
function chercherAliments(q, max) {
  const mots = motsCles(q); if (!mots.length) return [];
  const out = [];
  for (const id of Object.keys(F)) { const f = F[id]; if (f.dbl) continue; const s = noteRecherche(mots, f.n, f.al); if (s > 0) out.push([s + (f.b ? 1.5 : 0), f]); }
  out.sort((x, y) => y[0] - x[0] || x[1].n.localeCompare(y[1].n, 'fr'));
  const net = out.filter(x => x[0] >= 40);                    // dès qu'un libellé colle vraiment, les « à une faute près » ne s'affichent plus
  return (net.length ? net : out).slice(0, max || 30).map(x => x[1]);
}

/* =====================================================================
   2. Repas
   s : créneaux possibles (pdj, dej, col, din).
   ing : [aliment, grammes, 1 si c'est le féculent qui s'ajuste à la cible du jour].
   ===================================================================== */
const MEALS = [];
function repas(id, s, n, t, tags, ing, st, steps, tip) { MEALS.push({ id, s, n, t, tags, ing, st: st || [], steps, tip: tip || '' }); }

/* Petits-déjeuners */
repas('b1', ['pdj'], 'Porridge à la banane', 5, ['rapide'],
  [['avoine', 40, 1], ['lait', 200], ['skyr', 150], ['banane', 120], ['amandes', 12.5]], ['cannelle'],
  ['Chauffe les flocons avec le lait 2 min au micro-ondes (ou 4 min à la casserole) en remuant.',
    'Hors du feu, ajoute le skyr et mélange bien. Un trait de lait si c’est trop épais.',
    'Ajoute la banane en rondelles, les amandes et une pincée de cannelle.']);
repas('b2', ['pdj'], 'Tartines aux œufs brouillés', 8, ['rapide'],
  [['pain', 80, 1], ['oeuf', 110], ['jambon', 80], ['tomate', 120]], [],
  ['Fais griller le pain.', 'Bats les œufs et cuis-les 2 min à feu doux dans une poêle antiadhésive, en remuant.',
    'Sers sur les tartines avec le jambon et la tomate en tranches.']);
repas('b3', ['pdj'], 'Bol de skyr, flocons et fruits rouges', 3, ['rapide'],
  [['skyr', 300], ['avoine', 40, 1], ['fruitsrouges', 80], ['amandes', 12.5], ['miel', 7]], [],
  ['Verse le skyr dans un bol.', 'Ajoute les flocons, les fruits rouges (décongelés la veille ou 30 s au micro-ondes) et les amandes.',
    'Termine par le miel.']);
repas('b4', ['pdj'], 'Pancakes banane-avoine', 10, ['famille'],
  [['banane', 120], ['oeuf', 110], ['avoine', 40, 1], ['skyr', 150], ['miel', 7]], [],
  ['Écrase la banane, mélange avec les œufs et les flocons (mixés si tu veux une pâte lisse).',
    'Cuis 4 petits pancakes, 1 à 2 min par face, dans une poêle antiadhésive.', 'Sers avec le skyr et le miel.'],
  'La pâte se double facilement pour toute la famille.');
repas('b5', ['pdj'], 'Smoothie banane-skyr et tartine', 3, ['rapide', 'à emporter'],
  [['lait', 200], ['skyr', 150], ['banane', 120], ['pain', 40, 1]], [],
  ['Mixe le lait, le skyr et la banane.', 'Mange la tartine grillée à côté.']);
repas('b6', ['pdj'], 'Omelette jambon-fromage', 8, ['rapide'],
  [['oeuf', 110], ['jambon', 80], ['emmental', 15], ['pain', 80, 1]], [],
  ['Bats les œufs et verse-les dans une poêle chaude.', 'Ajoute le jambon en lanières et le fromage, replie quand l’omelette est prise.',
    'Sers avec le pain grillé.']);
repas('b7', ['pdj'], 'Overnight oats chocolat-cacahuète', 3, ['à préparer la veille', 'à emporter'],
  [['avoine', 40, 1], ['lait', 200], ['skyr', 150], ['bcac', 15]], ['cacao non sucré'],
  ['La veille, mélange dans un bocal les flocons, le lait, le skyr et une cuillère à café de cacao non sucré.',
    'Laisse au frigo toute la nuit.', 'Le matin, ajoute le beurre de cacahuète. Ça se mange froid, même en route.']);

/* Déjeuners */
repas('l1', ['dej', 'din'], 'Bowl poulet, riz et brocoli', 15, ['se garde 2 jours', 'à emporter'],
  [['poulet', 150], ['riz', 90, 1], ['brocoli', 200], ['huile', 10]], ['sauce soja'],
  ['Lance le riz (10 min dans l’eau bouillante).', 'Coupe le poulet en dés et fais-le dorer 6 à 8 min dans l’huile.',
    'Cuis le brocoli 5 min à la vapeur ou au micro-ondes.', 'Assemble et arrose d’un trait de sauce soja.'],
  'Double les quantités : le bowl se garde 2 jours au frigo.');
repas('l2', ['dej'], 'Wraps poulet-crudités', 10, ['rapide', 'à emporter'],
  [['wrap', 120], ['poulet', 120], ['salade', 30], ['tomate', 120], ['skyr', 50], ['emmental', 20]], ['paprika'],
  ['Fais dorer le poulet en lanières 6 min, ou utilise un reste de poulet cuit.',
    'Tartine les tortillas de skyr assaisonné (sel, poivre, paprika).', 'Garnis de poulet, salade, tomate et fromage, puis roule.'],
  'Pour le bureau : prépare-les le matin, emballés serrés dans du papier.');
repas('l3', ['dej'], 'Salade poulet, feta et pois chiches', 10, ['rapide', 'à emporter'],
  [['poulet', 120], ['feta', 40], ['poischiches', 120], ['salade', 60], ['tomate', 120], ['concombre', 150], ['huile', 10], ['pain', 40, 1]], ['vinaigre', 'moutarde'],
  ['Fais dorer le poulet en dés 6 min, ou utilise un reste.', 'Rince les pois chiches, coupe la tomate et le concombre.',
    'Mélange le tout avec la salade et la feta émiettée.', 'Assaisonne : huile d’olive, vinaigre, moutarde. Sers avec le pain.']);
repas('l4', ['dej'], 'Sandwichs jambon-œuf et skyr', 5, ['rapide', 'à emporter'],
  [['pain', 120, 1], ['jambon', 80], ['oeuf', 110], ['tomate', 120], ['salade', 30], ['skyr', 150]], ['moutarde'],
  ['Cuis les œufs durs 9 min (ça se fait la veille).', 'Monte les sandwichs : pain, jambon, œuf en rondelles, tomate, salade, un peu de moutarde.',
    'Skyr en dessert.']);
repas('l5', ['dej', 'din'], 'Pâtes au poulet et pesto', 15, ['famille'],
  [['pates', 80, 1], ['poulet', 130], ['pesto', 15], ['courgette', 200], ['parmesan', 7], ['tomate', 120], ['huile', 5]], [],
  ['Cuis les pâtes.', 'Pendant ce temps, fais revenir le poulet en dés et la courgette en demi-rondelles 8 min dans l’huile.',
    'Mélange avec les pâtes égouttées, le pesto et la tomate en dés. Parmesan au-dessus.']);
repas('l6', ['dej', 'din'], 'Omelette aux champignons, pommes de terre et salade', 15, ['sans viande rouge'],
  [['oeuf', 165], ['jambon', 40], ['champignons', 125], ['pdt', 300, 1], ['salade', 60], ['huile', 5]], [],
  ['Cuis les pommes de terre en cubes 8 min au micro-ondes avec un fond d’eau (ou 15 min à l’eau).',
    'Fais revenir les champignons émincés, ajoute les œufs battus et le jambon en dés.', 'Sers avec les pommes de terre et la salade.']);
repas('l8', ['dej', 'din'], 'Burrito bowl bœuf et haricots rouges', 15, ['se garde 2 jours'],
  [['boeuf', 125], ['riz', 60, 1], ['haricotsr', 125], ['mais', 70], ['tomate', 120], ['skyr', 50], ['huile', 5]], ['paprika', 'cumin'],
  ['Lance le riz.', 'Fais revenir le bœuf dans l’huile avec paprika et cumin, ajoute les haricots rincés et le maïs 3 min.',
    'Sers sur le riz avec la tomate en dés et une cuillère de skyr.']);
repas('l9', ['dej', 'din'], 'Couscous express poulet et légumes', 12, ['rapide', 'famille'],
  [['semoule', 57, 1], ['poulet', 130], ['courgette', 200], ['carotte', 80], ['poischiches', 80], ['huile', 10]], ['ras el hanout ou cumin', 'bouillon'],
  ['Fais revenir le poulet en dés, la carotte et la courgette en petits cubes 8 min dans l’huile avec les épices.',
    'Ajoute les pois chiches et un demi-verre de bouillon, laisse 3 min.',
    'Verse la même hauteur d’eau bouillante sur la semoule, couvre 5 min, égrène.']);
repas('l10', ['dej'], 'Croque-madame, salade et skyr', 10, ['famille'],
  [['pain', 80, 1], ['jambon', 80], ['emmental', 30], ['oeuf', 55], ['salade', 60], ['tomate', 120], ['skyr', 150], ['pomme', 150]], [],
  ['Monte le croque : pain, jambon, fromage, pain. Fais-le dorer à la poêle ou à l’appareil à croques.',
    'Cuis l’œuf au plat et pose-le dessus.', 'Sers avec la salade et la tomate. Skyr et pomme en dessert.']);

/* Dîners */
repas('d1', ['din', 'dej'], 'Chili con carne et riz', 25, ['famille', 'se congèle'],
  [['boeuf', 125], ['haricotsr', 125], ['tomconc', 200], ['oignon', 50], ['poivron', 75], ['riz', 60, 1], ['huile', 10]], ['paprika', 'cumin'],
  ['Fais revenir l’oignon et le poivron émincés dans l’huile, ajoute le bœuf et les épices.',
    'Verse les tomates concassées et les haricots rincés, laisse mijoter 15 min.', 'Sers avec le riz.'],
  'Prévois une portion de plus : elle fait le déjeuner du lendemain.');
repas('d2', ['din', 'dej'], 'Poulet curry coco, riz et haricots verts', 20, ['famille'],
  [['poulet', 150], ['coco', 100], ['oignon', 50], ['haricotsv', 200], ['riz', 90, 1], ['huile', 5]], ['curry'],
  ['Lance le riz.', 'Fais revenir l’oignon puis le poulet en dés dans l’huile, ajoute une cuillère à soupe de curry.',
    'Verse le lait de coco et laisse 8 min à feu doux.', 'Cuis les haricots verts 6 min à l’eau ou à la vapeur.']);
repas('d3', ['din', 'dej'], 'Pâtes bolognaise maison', 20, ['famille', 'se congèle'],
  [['pates', 80, 1], ['boeuf', 125], ['coulis', 150], ['oignon', 50], ['carotte', 80], ['parmesan', 14], ['huile', 5], ['salade', 60]], ['herbes de Provence'],
  ['Fais revenir l’oignon et la carotte râpée dans l’huile, ajoute le bœuf.', 'Verse le coulis et les herbes, laisse mijoter 10 min.',
    'Cuis les pâtes, mélange avec la sauce, parmesan au-dessus. Salade à côté.']);
repas('d4', ['din'], 'Fajitas de poulet', 20, ['famille'],
  [['wrap', 120], ['poulet', 150], ['poivron', 150], ['oignon', 100], ['skyr', 50], ['emmental', 20], ['huile', 5], ['salade', 30]], ['paprika', 'cumin'],
  ['Fais revenir l’oignon et le poivron en lanières 5 min dans l’huile.', 'Ajoute le poulet en lanières et les épices, 7 min.',
    'Réchauffe les tortillas, garnis, ajoute skyr, fromage et salade.'],
  'Chacun garnit la sienne à table.');
repas('d5', ['din'], 'Burger maison et potatoes au four', 30, ['famille', 'plaisir'],
  [['painburger', 75], ['boeuf', 125], ['emmental', 20], ['tomate', 60], ['salade', 30], ['pdt', 225, 1], ['huile', 5], ['oignon', 30]], ['paprika'],
  ['Coupe les pommes de terre en quartiers, mélange avec l’huile et le paprika, enfourne 25 min à 210 °C.',
    'Cuis le steak 3 min par face et pose le fromage dessus en fin de cuisson.',
    'Monte le burger : pain grillé, salade, tomate, oignon, steak.']);
repas('d6', ['din'], 'Filet mignon à la moutarde, pommes de terre et haricots verts', 25, ['famille'],
  [['porc', 175], ['creme', 30], ['pdt', 300, 1], ['haricotsv', 200], ['huile', 5], ['oignon', 50]], ['moutarde'],
  ['Cuis les pommes de terre à l’eau 15 min et les haricots verts 6 min.',
    'Fais dorer le filet mignon en médaillons 3 min par face dans l’huile avec l’oignon.',
    'Ajoute la crème et une cuillère à soupe de moutarde, laisse 2 min.']);
repas('d7', ['din', 'dej'], 'Wok de dinde aux légumes et riz', 15, ['rapide'],
  [['dinde', 150], ['wok', 300], ['riz', 90, 1], ['huile', 10], ['amandes', 12.5]], ['sauce soja', 'ail'],
  ['Lance le riz.', 'Saisis la dinde en lanières 4 min dans l’huile bien chaude.',
    'Ajoute les légumes surgelés, 6 min à feu vif, puis la sauce soja. Parsème d’amandes ou de noix concassées.']);
repas('d8', ['din', 'dej'], 'Dahl de lentilles corail et riz', 25, ['sans viande', 'économique', 'se congèle'],
  [['lentilles', 90], ['coco', 100], ['tomconc', 200], ['oignon', 50], ['epinards', 100], ['riz', 45, 1], ['huile', 10], ['skyr', 150]], ['curry', 'ail'],
  ['Fais revenir l’oignon dans l’huile avec le curry.',
    'Ajoute les lentilles rincées, les tomates, le lait de coco et un verre d’eau. Laisse 15 min.',
    'Ajoute les épinards 3 min avant la fin. Sers avec le riz, skyr en dessert.']);
repas('d9', ['din', 'dej'], 'Gratin de pâtes poulet-brocoli', 25, ['famille'],
  [['pates', 80, 1], ['poulet', 130], ['brocoli', 200], ['creme', 45], ['emmental', 30]], [],
  ['Cuis les pâtes et ajoute le brocoli dans la casserole 4 min avant la fin.', 'Fais dorer le poulet en dés.',
    'Mélange le tout avec la crème dans un plat, fromage au-dessus, 10 min sous le gril.']);
repas('d10', ['din'], 'Pizzas tortilla jambon-champignons', 12, ['rapide', 'famille', 'plaisir'],
  [['wrap', 120], ['coulis', 80], ['mozza', 62.5], ['jambon', 120], ['champignons', 125], ['salade', 60], ['huile', 5]], ['origan'],
  ['Étale le coulis sur les tortillas, ajoute jambon, champignons émincés, mozzarella et origan.', 'Enfourne 8 min à 220 °C.',
    'Sers avec la salade assaisonnée.']);
repas('d11', ['din', 'dej'], 'Poulet rôti, pommes de terre et carottes au four', 40, ['famille', 'une seule plaque'],
  [['poulet', 160], ['pdt', 300, 1], ['carotte', 160], ['oignon', 100], ['huile', 10]], ['herbes de Provence', 'paprika'],
  ['Coupe pommes de terre, carottes et oignon en morceaux, mélange avec l’huile et les herbes sur une plaque.',
    'Pose le poulet assaisonné au milieu.', 'Enfourne 30 min à 200 °C, en retournant à mi-cuisson.'],
  '10 min de préparation, le four fait le reste. Avec un poulet entier pour la famille, garde le blanc pour toi.');
repas('d14', ['din', 'dej'], 'Boulettes de bœuf à la tomate, semoule et courgettes', 25, ['famille'],
  [['boeuf', 150], ['coulis', 150], ['semoule', 85, 1], ['courgette', 200], ['oignon', 50], ['huile', 5], ['parmesan', 7]], ['herbes de Provence'],
  ['Forme des boulettes avec le bœuf, l’oignon haché, du sel et du poivre.',
    'Fais-les dorer dans l’huile, ajoute le coulis et la courgette en dés, couvre 12 min.',
    'Prépare la semoule : même hauteur d’eau bouillante, 5 min à couvert.']);

/* Collations */
repas('s1', ['col'], 'Skyr, fruits rouges et amandes', 2, ['rapide'], [['skyr', 150], ['fruitsrouges', 80], ['amandes', 25]], [],
  ['Mélange le tout dans un bol.']);
repas('s2', ['col'], 'Banane, skyr et miel', 2, ['rapide'], [['skyr', 150], ['banane', 120], ['miel', 7]], [],
  ['Coupe la banane en rondelles sur le skyr et ajoute un filet de miel.']);
repas('s3', ['col'], 'Pomme, beurre de cacahuète et skyr', 2, ['rapide'], [['pomme', 150], ['bcac', 15], ['skyr', 150]], [],
  ['Coupe la pomme en quartiers et trempe-les dans le beurre de cacahuète. Skyr à côté.']);
repas('s4', ['col'], 'Galettes de riz, blanc de dinde et amandes', 3, ['rapide', 'à emporter'], [['galette', 27], ['blancdinde', 90], ['tomate', 120], ['amandes', 12.5]], [],
  ['Pose une tranche de dinde et une rondelle de tomate sur chaque galette. Les amandes à côté.']);
repas('s5', ['col'], 'Œufs durs et clémentines', 2, ['à emporter'], [['oeuf', 110], ['clementine', 140]], [],
  ['Cuis les œufs 9 min (plusieurs à la fois, ils se gardent 4 jours au frigo).']);
repas('s6', ['col'], 'Skyr et chocolat noir', 1, ['rapide', 'plaisir'], [['skyr', 150], ['choco', 20], ['clementine', 70]], [],
  ['Deux carrés de chocolat noir avec le skyr, une clémentine pour finir.']);

/* Poissons : saumon, cabillaud et thon, les plus courants. Elle en mange, les autres plats n'en contiennent pas. */
repas('p1', ['din', 'dej'], 'Saumon au four, riz et brocoli', 20, ['poisson', 'famille'],
  [['saumon', 130], ['riz', 90, 1], ['brocoli', 200], ['huile', 5]], ['citron', 'aneth ou persil'],
  ['Préchauffe le four à 200 °C et lance le riz.', 'Pose le pavé sur une plaque avec un filet d’huile, du sel et du poivre, puis enfourne 12 à 15 min.',
    'Cuis le brocoli 5 min à la vapeur ou au micro-ondes.', 'Sers avec un trait de citron et les herbes.'],
  'Le saumon est cuit quand sa chair se détache à la fourchette.');
repas('p2', ['din', 'dej'], 'Cabillaud à la tomate, pommes de terre et haricots verts', 25, ['poisson', 'famille'],
  [['cabillaud', 140], ['tomconc', 200], ['oignon', 50], ['pdt', 300, 1], ['haricotsv', 200], ['huile', 10]], ['ail', 'herbes de Provence'],
  ['Cuis les pommes de terre à l’eau 15 min et les haricots verts 6 min.',
    'Fais revenir l’oignon émincé dans l’huile, ajoute les tomates concassées, l’ail et les herbes, laisse 5 min.',
    'Pose le cabillaud dans la sauce, couvre et laisse 8 min à feu doux.']);
repas('p3', ['dej'], 'Salade de pâtes au thon', 15, ['poisson', 'à emporter', 'se garde 2 jours'],
  [['pates', 80, 1], ['thon', 100], ['tomate', 120], ['concombre', 150], ['mais', 70], ['huile', 10]], ['vinaigre', 'moutarde'],
  ['Cuis les pâtes, puis passe-les sous l’eau froide.', 'Coupe la tomate et le concombre en dés, égoutte le thon et le maïs.',
    'Mélange le tout et assaisonne : huile d’olive, vinaigre, moutarde.'],
  'Prépare-la la veille : elle est encore meilleure le lendemain.');
repas('p4', ['dej'], 'Wraps thon-crudités', 10, ['poisson', 'rapide', 'à emporter'],
  [['wrap', 120], ['thon', 100], ['skyr', 50], ['salade', 30], ['tomate', 120], ['mais', 70]], ['citron', 'paprika'],
  ['Émiette le thon égoutté et mélange-le avec le skyr, un trait de citron, du sel, du poivre et du paprika.',
    'Tartine les tortillas, ajoute la salade, la tomate et le maïs, puis roule.']);
repas('p5', ['din', 'dej'], 'Pâtes au saumon et épinards', 20, ['poisson', 'famille'],
  [['pates', 80, 1], ['saumon', 130], ['epinards', 200], ['creme', 30], ['oignon', 50], ['huile', 5]], ['citron', 'ail'],
  ['Cuis les pâtes.', 'Fais revenir l’oignon dans l’huile, ajoute le saumon en dés 4 min, puis les épinards décongelés.',
    'Verse la crème et un trait de citron, puis mélange avec les pâtes égouttées.']);
repas('p6', ['din'], 'Papillote de cabillaud, courgettes et semoule', 20, ['poisson', 'rapide'],
  [['cabillaud', 140], ['courgette', 200], ['tomate', 120], ['semoule', 85, 1], ['huile', 10]], ['citron', 'thym'],
  ['Préchauffe le four à 200 °C.',
    'Sur une feuille de papier cuisson, pose la courgette en rondelles, la tomate, puis le cabillaud. Ajoute l’huile, le citron, le thym, du sel et du poivre, et ferme la papillote.',
    'Enfourne 15 min.', 'Prépare la semoule : même hauteur d’eau bouillante, 5 min à couvert.']);

const MEAL = {};
for (const m of MEALS) MEAL[m.id] = m;

/* Semaine type : du poisson deux soirs, et les restes du dîner de la veille certains midis. */
const SEMAINE = {
  lun: { pdj: 'b1', dej: 'l1', col: 's1', din: 'd1' },
  mar: { pdj: 'b2', dej: 'd1', col: 's3', din: 'p1' },
  mer: { pdj: 'b3', dej: 'p3', col: 's4', din: 'd3' },
  jeu: { pdj: 'b5', dej: 'd3', col: 's5', din: 'd2' },
  ven: { pdj: 'b7', dej: 'd2', col: 's2', din: 'p2' },
  sam: { pdj: 'b4', dej: 'l10', col: 's6', din: 'd5' },
  dim: { pdj: 'b6', dej: 'd11', col: 's1', din: 'd8' },
};

/* =====================================================================
   3. Quantités ménagères
   ===================================================================== */
const FRACS = (() => { const s = new Set(); for (let k = 1; k <= 24; k++) { s.add(+(k / 4).toFixed(2)); s.add(+(k / 3).toFixed(2)); } return [...s].sort((a, b) => a - b); })();
const GLYPH = { 25: '¼', 33: '⅓', 50: '½', 67: '⅔', 75: '¾' };

/* Fraction lisible la plus proche de n (¼, ⅓, ½, ⅔, ¾ et entiers), ou null si rien n'est assez proche. */
function fracText(n, tol) {
  let best = null, bd = 9;
  for (const f of FRACS) { const d = Math.abs(f - n); if (d < bd) { bd = d; best = f; } }
  if (best == null || bd > (tol == null ? 0.09 : tol)) return null;
  const w = Math.floor(best + 0.001), rest = Math.round((best - w) * 100);
  const g = GLYPH[rest] || '';
  return { v: best, t: (w ? String(w) : '') + (w && g ? ' ' : '') + g || '0' };
}
function grText(q) { const g = q >= 30 ? r5(q) : Math.round(q); return g >= 1000 ? nf(g / 1000, 1) + ' kg' : nf(g) + ' g'; }
function clText(q) { return q >= 1000 ? nf(q / 1000, 1) + ' L' : nf(Math.round(q / 10)) + ' cl'; }

/* « ½ verre (90 g) », « 2 tranches », « 1 c. à soupe », « 130 g » */
function qtyText(id, q) {
  const f = F[id];
  const poids = f.liq ? clText(q) : grText(q);
  const fr = fracText(q / f.ug);
  if (!fr) return poids;
  const unite = f.u1 ? ' ' + (fr.v >= 2 ? f.uN : f.u1) : '';
  return fr.t + unite + (f.sg || f.liq ? ' (' + poids + ')' : '');
}

/* Crans possibles pour un aliment qui s'ajuste (en grammes). */
function crans(id) {
  const f = F[id];
  if (f.m === 'f') return FRACS.map(x => x * f.ug);
  const pas = f.half ? 0.5 : 1;
  return Array.from({ length: 24 }, (_, i) => (i + 1) * pas * f.ug);
}
/* Portion réduite d'un ingrédient qui ne s'ajuste pas tout seul : au poids à 5 g près, à la mesure ménagère la plus proche, ou en pièces entières. */
const DENSE = 80, PART_MIN = 0.6;
function portion(id, base, part) {
  const f = F[id], q = base * part;
  if (f.sg) return Math.max(5, r5(q));
  if (f.m === 'f') return cranProche(id, q, base * 0.4, base);
  const pas = f.m === 'c' || f.half ? f.ug / 2 : f.ug;
  return Math.min(base, Math.max(pas, Math.round(q / pas) * pas));
}
function cranProche(id, q, lo, hi) {
  let best = null, bd = 1e9;
  for (const c of crans(id)) { if (c < lo - 0.5 || c > hi + 0.5) continue; const d = Math.abs(c - q); if (d < bd) { bd = d; best = c; } }
  return best == null ? q : best;
}

function macros(ings) {
  const t = { k: 0, p: 0, g: 0, l: 0 };
  for (const i of ings) {
    if (i.v) { const x = i.x || 1; t.k += i.v.k * x; t.p += i.v.p * x; t.g += i.v.g * x; t.l += i.v.l * x; continue; }      // aliment à soi : valeurs par portion, x portions
    const f = F[i.f || i[0]], q = (i.q != null ? i.q : i[1]) / 100; t.k += f.k * q; t.p += f.p * q; t.g += f.g * q; t.l += f.l * q;
  }
  return t;
}
function macrosRepas(id) { return macros(MEAL[id].ing); }

/* =====================================================================
   4. Menus du jour, ajustés à la cible
   ===================================================================== */
function idsDuJour(plan, jour, type) {
  const d = Object.assign({}, SEMAINE[jour], plan && plan.sem && plan.sem[jour]);
  return { pdj: d.pdj, dej: d.dej, col: d.col, din: d.din };
}

/* Ingrédients retirés d'un repas.
   plan.sans[repas] = [aliments] : ta version habituelle du plat, chaque fois qu'il revient.
   sansJour[créneau] = { id: repas, f: [aliments] } : pour un jour précis ; elle prime, même vide (« aujourd'hui, la recette complète »),
   tant que le repas prévu à ce créneau n'a pas changé. Un plat garde toujours au moins un ingrédient. */
/* Ingrédients ajoutés à un repas, au plus huit. Un ajout : [aliment, grammes] pour un aliment de la table, ou, pour un aliment à soi,
   une copie de sa fiche { n, k, p, g, l, u, x } (valeurs par portion, x portions) : elle ne dépend plus de « Mes aliments ».
   plan.plus[repas] : ajouts habituels ; sansJour[créneau].plus : ceux d'un jour précis. */
const MAX_PLUS = 8;
function plusPropre(a) {
  const out = [], nb = (v, lo, hi) => (typeof v === 'number' && isFinite(v) && v >= lo && v <= hi ? v : null);
  for (const e of Array.isArray(a) ? a : []) {
    if (out.length >= MAX_PLUS) break;
    if (Array.isArray(e)) { if (typeof e[0] === 'string' && F[e[0]] && nb(e[1], 0.5, 3000) != null) out.push([e[0], e[1]]); }
    else if (e && typeof e === 'object' && typeof e.n === 'string' && e.n.trim() && nb(e.k, 0, 5000) != null)
      out.push({ n: e.n.trim().slice(0, 80), k: e.k, p: nb(e.p, 0, 500) || 0, g: nb(e.g, 0, 1000) || 0, l: nb(e.l, 0, 500) || 0, u: typeof e.u === 'string' ? e.u.slice(0, 30) : '', x: nb(e.x, 0.1, 10) || 1 });
  }
  return out;
}
function sansDe(plan, m, s, sansJour) {
  const j = sansJour && sansJour[s], tous = m.ing.map(x => x[0]);
  const propre = a => (Array.isArray(a) ? tous.filter(f => a.includes(f)) : []);
  const hab = propre(plan && plan.sans && plan.sans[m.id]), parJour = !!(j && j.id === m.id && Array.isArray(j.f));
  let f = parJour ? propre(j.f) : hab;
  if (f.length >= tous.length) f = [];
  const habPlus = plusPropre(plan && plan.plus && plan.plus[m.id]);
  return { f, hab: hab.length >= tous.length ? [] : hab, jour: parJour, plus: parJour ? plusPropre(j.plus) : habPlus, habPlus };
}
/* Valeurs d'un repas noté au journal, d'après ses ingrédients : [aliment, grammes] pour ceux de la recette (moins ceux qui ont été
   retirés), [aliment, grammes, 1] pour un ajout, ou la fiche d'un aliment à soi. */
function macrosItem(ing, sans) {
  const s = sans || [];
  return macros((ing || []).map(i => (Array.isArray(i) ? (F[i[0]] && (i[2] || !s.includes(i[0])) ? i : null) : i && typeof i === 'object' && typeof i.k === 'number' ? { v: i, x: i.x } : null)).filter(Boolean));
}
/* Nom et quantité d'un ingrédient, qu'il vienne de la table ou d'une fiche à soi. */
function nomIng(i) { const v = i.v || (!Array.isArray(i) && !i.f ? i : null); return v ? v.n : F[i.f || i[0]].n; }
function qteIng(i, mult) {
  const v = i.v || (!Array.isArray(i) && !i.f ? i : null), m = mult || 1;
  if (!v) return qtyText(i.f || i[0], (i.q != null ? i.q : i[1]) * m);
  const x = (i.x || v.x || 1) * m, fr = fracText(x, 0.02), n = fr ? fr.t : nf(x, 1);
  return v.u ? (x === 1 ? v.u : n + ' × ' + v.u) : n + (x >= 2 ? ' portions' : ' portion');
}
/* « gouda et mayonnaise » : pour dire ce qui a été ajouté. */
function nomsPlus(liste) {
  const a = (liste || []).filter(i => (Array.isArray(i) ? i[2] && F[i[0]] : i && (i.plus || (!i.f && i.n)))).map(i => { const n = nomIng(i); return i.v || (!Array.isArray(i) && !i.f) ? n : n.charAt(0).toLowerCase() + n.slice(1); });
  return a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a.join('');
}
/* « sans jambon et tomates, avec gouda » */
function versionTexte(sans, plus) { const s = nomsSans(sans), p = nomsPlus(plus); return (s ? 'sans ' + s : '') + (s && p ? ', ' : '') + (p ? 'avec ' + p : ''); }
/* « jambon blanc dégraissé et tomates » : pour dire ce qui a été retiré. */
function nomsSans(sans) {
  const a = (sans || []).filter(f => F[f]).map(f => F[f].n.charAt(0).toLowerCase() + F[f].n.slice(1));
  return a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a.join('');
}

/* Construit les 4 repas d'un jour. Les féculents marqués s'ajustent par crans ménagers
   (¼ de verre, une tranche, une demi-pomme de terre) pour approcher la cible en kcal.
   Ils sont calculés sur la recette complète : retirer un ingrédient ne fait donc pas grossir une autre portion,
   l'énergie du repas baisse, simplement. */
function buildDay(plan, jour, type, cible, sansJour) {
  const ids = idsDuJour(plan, jour, type), slots = {}, leviers = [];
  let leger = 0, dense = 0, lev0 = 0;
  for (const s of SLOTS) {
    const m = MEAL[ids[s]]; if (!m) continue;
    const ing = m.ing.map(x => ({ f: x[0], q: x[1], base: x[1], lv: !!x[2] }));
    slots[s] = { id: m.id, meal: m, ing };
    for (const i of ing) { const k = F[i.f].k * i.q / 100; if (i.lv) { leviers.push(i); lev0 += k; } else if (F[i.f].k >= DENSE) dense += k; else leger += k; }
  }
  /* Portions : les recettes sont écrites pour un gros appétit. Quand la cible du jour est plus basse, tout ce qui pèse en énergie
     (viande, poisson, fromage, matières grasses) se réduit du même pas, jamais sous 60 % ; les légumes, les fruits et les laitages légers ne bougent pas. */
  const part = cible && dense + lev0 > 0 ? clamp((cible - leger) / (dense + lev0), PART_MIN, 1) : 1;
  let fixe = leger;
  for (const s of SLOTS) if (slots[s]) for (const i of slots[s].ing) if (!i.lv && F[i.f].k >= DENSE) { if (part < 0.97) i.q = portion(i.f, i.base, part); fixe += F[i.f].k * i.q / 100; }
  const kcalLev = () => leviers.reduce((a, i) => a + F[i.f].k * i.q / 100, 0);
  if (cible && leviers.length) {
    const base = kcalLev();
    const ech = clamp((cible - fixe) / base, 0.5, 1.8);
    for (const i of leviers) i.q = cranProche(i.f, i.base * ech, i.base * 0.5, i.base * 1.8);
    for (let n = 0; n < 10; n++) {                       // affinage : un cran à la fois tant que l'écart diminue
      const ecart = cible - fixe - kcalLev();
      if (Math.abs(ecart) < 25) break;
      let mieux = null;
      for (const i of leviers) {
        const cs = crans(i.f); let idx = 0, bd = 1e9;
        cs.forEach((c, j) => { const d = Math.abs(c - i.q); if (d < bd) { bd = d; idx = j; } });
        const j = idx + (ecart > 0 ? 1 : -1); if (j < 0 || j >= cs.length) continue;
        const q2 = cs[j]; if (q2 < i.base * 0.5 - 0.5 || q2 > i.base * 1.8 + 0.5) continue;
        const reste = Math.abs(ecart - F[i.f].k * (q2 - i.q) / 100);
        if (reste < Math.abs(ecart) - 5 && (!mieux || reste < mieux.reste)) mieux = { i, q2, reste };
      }
      if (!mieux) break;
      mieux.i.q = mieux.q2;
    }
  }
  const tot = { k: 0, p: 0, g: 0, l: 0 };
  for (const s of SLOTS) {
    const sl = slots[s]; if (!sl) continue;
    const r = sansDe(plan, sl.meal, s, sansJour);
    sl.tous = sl.ing; for (const i of sl.tous) i.off = r.f.includes(i.f);                 // tous : la recette entière, dans l'ordre, puis les ajouts ; ing : ce qui se mange
    for (const e of r.plus) sl.tous.push(Array.isArray(e) ? { f: e[0], q: e[1], base: e[1], lv: false, plus: true } : { f: null, v: e, x: e.x, q: 0, base: 0, lv: false, plus: true });
    sl.ing = sl.tous.filter(i => !i.off); sl.sans = r.f; sl.hab = r.hab; sl.plus = r.plus; sl.habPlus = r.habPlus; sl.sansJour = r.jour;
    const t = macros(sl.ing); sl.tot = t; for (const x in tot) tot[x] += t[x];
  }
  return { jour, type: type || 'repos', slots, tot, cible, part };
}

/* Repas équivalents pour un créneau, du plus proche au plus éloigné (énergie et protéines). */
function alternatives(creneau, idActuel) {
  const ref = idActuel && MEAL[idActuel] ? macrosRepas(idActuel) : null;
  return MEALS.filter(m => m.s.includes(creneau)).map(m => { const t = macrosRepas(m.id); return { m, t, ecart: ref ? Math.abs(t.k - ref.k) + 6 * Math.abs(t.p - ref.p) : 0 }; })
    .sort((a, b) => a.ecart - b.ecart);
}

/* Tire une nouvelle semaine : pas deux fois le même plat, des restes au déjeuner un jour sur deux environ, du poisson deux soirs (jamais de suite). */
function nouvelleSemaine(rnd) {
  rnd = rnd || Math.random;
  const pick = (pool, deja) => { const libres = pool.filter(m => !deja.has(m.id)); const src = libres.length ? libres : pool; return src[Math.floor(rnd() * src.length)]; };
  const par = c => MEALS.filter(m => m.s[0] === c);
  const pdj = par('pdj'), dej = par('dej'), col = par('col'), din = par('din'), mer = din.filter(m => m.tags.includes('poisson')), terre = din.filter(m => !m.tags.includes('poisson'));
  const sem = {}, vu = { pdj: new Set(), dej: new Set(), col: new Set(), din: new Set() };
  const a = Math.floor(rnd() * 3), b = a + 3 + Math.floor(rnd() * 2);
  let hier = null;
  JOURS.forEach((j, n) => {
    const d = {};
    let m = pick(pdj, vu.pdj); vu.pdj.add(m.id); if (vu.pdj.size >= pdj.length) vu.pdj.clear(); d.pdj = m.id;
    if (hier && MEAL[hier].s.includes('dej') && n % 2 === 1) d.dej = hier;
    else { m = pick(dej, vu.dej); vu.dej.add(m.id); d.dej = m.id; }
    m = pick(col, vu.col); vu.col.add(m.id); if (vu.col.size >= col.length) vu.col.clear(); d.col = m.id;
    m = pick((n === a || n === b) && mer.length ? mer : terre, vu.din); vu.din.add(m.id); d.din = m.id; hier = m.id;
    sem[j] = d;
  });
  return sem;
}

/* =====================================================================
   5. Liste de courses
   ===================================================================== */
function achatText(id, q) {
  const f = F[id], arr = v => (f.b && v < 100 ? Math.ceil(v / 5) * 5 : Math.ceil(v / 50) * 50);            // un ajout pèse souvent peu : arrondi à 5 g sous 100 g
  if (f.pl) { const n = Math.max(1, Math.ceil(q / f.ug)); return n + ' ' + (n >= 2 ? f.uN : f.u1); }
  if (f.pk) { const n = Math.max(1, Math.ceil(q / f.pk[0] - 0.05)); return n + ' ' + (n >= 2 ? f.pk[2] : f.pk[1]); }
  if (f.liq) return clText(arr(q));
  if (f.m === 'n') {
    const n = Math.max(1, Math.ceil(q / f.ug - 0.05));
    return n + (f.u1 ? ' ' + (n >= 2 ? f.uN : f.u1) : '') + (f.sg ? ' (environ ' + grText(arr(q)) + ')' : '');
  }
  return 'environ ' + grText(arr(q));
}

function courses(plan, profile, T) {
  const sommes = {}, placard = new Set();
  const fam = Math.max(1, (profile && profile.famille) || 1);
  for (const j of JOURS) {
    const type = (profile && profile.jours && profile.jours[j]) || 'repos';
    const jour = buildDay(plan, j, type, T ? (type === 'repos' ? T.repos : T.sport) : null);
    for (const s of SLOTS) {
      const sl = jour.slots[s]; if (!sl) continue;
      const mult = s === 'din' ? fam : 1;
      for (const i of sl.ing) if (i.f) sommes[i.f] = (sommes[i.f] || 0) + i.q * mult;          // un aliment à soi, ajouté à un plat, n'a ni poids ni rayon : il reste hors de la liste
      for (const x of sl.meal.st) placard.add(x);
    }
  }
  const rayons = RAYONS.map(r => ({ id: r[0], nom: r[1], items: [] }));
  const par = {}; rayons.forEach(r => { par[r.id] = r; });
  for (const id of Object.keys(sommes)) { const f = F[id]; (par[f.pl ? 'pl' : f.r] || par.ep).items.push({ id, n: f.n, q: achatText(id, sommes[id]), g: sommes[id] }); }
  for (const x of [...placard].sort()) par.pl.items.push({ id: 'st:' + x, n: x.charAt(0).toUpperCase() + x.slice(1), q: '' });
  rayons.forEach(r => r.items.sort((a, b) => a.n.localeCompare(b.n, 'fr')));
  return rayons.filter(r => r.items.length);
}

/* =====================================================================
   6. Corps : mesures, bilans, cibles
   ===================================================================== */
function mesures(body) { return Object.keys((body && body.m) || {}).sort().map(d => Object.assign({ d }, body.m[d])); }
function serie(body, champ) { return mesures(body).filter(x => x[champ] != null).map(x => ({ d: x.d, v: x[champ] })); }
function latestWeight(body) { const a = serie(body, 'p'); return a.length ? a[a.length - 1] : null; }

const RYTHMES = { maintien: [0, 'Maintien'], doux: [0.10, 'Doux'], progressif: [0.17, 'Progressif'], date: [null, 'Selon ma date d’objectif'] };
const ACTIVITES = { assis: [1.25, 'Surtout assis'], debout: [1.4, 'Souvent debout ou en déplacement'], physique: [1.55, 'Travail physique'] };

/* Plan daté : une ligne droite du point de départ (date, poids) jusqu'à l'objectif (date, poids).
   Le point de départ est fixé quand l'objectif est enregistré, pour que les cibles ne bougent pas chaque jour. */
function planObjectif(profile, body) {
  const o = (profile && profile.obj) || {};
  if (!o.poids || !/^\d{4}-\d{2}-\d{2}$/.test(o.date || '')) return null;
  const a = serie(body, 'p');
  const de = o.de && o.de.d && o.de.v ? o.de : ((profile.depart && a.find(x => x.d >= profile.depart)) || a[0]);
  if (!de) return null;
  const jours = dayNum(o.date) - dayNum(de.d);
  if (jours < 7) return null;
  const kg = de.v - o.poids;
  return { de: { d: de.d, v: de.v }, fin: o.date, cible: o.poids, jours, kg, parSemaine: kg / (jours / 7) };
}
/* Poids prévu par le plan un jour donné. */
function poidsPlan(plan, iso) { return plan.de.v - plan.kg * clamp((dayNum(iso) - dayNum(plan.de.d)) / plan.jours, 0, 1); }
/* Rythme le plus rapide que l'application accepte : 25 % de déficit et 1 % du poids par semaine, en kcal par jour. */
function deficitMax(tdee, poids) { return Math.min(tdee * 0.25, 0.01 * poids * 7700 / 7); }

/* Cibles du moment. Garde-fous : jamais sous le métabolisme de base (formule de Mifflin-St Jeor),
   jamais plus de 25 % de déficit, pas de déficit si l'IMC est déjà bas.
   profile.but : 'perdre' (un déficit doux, au rythme choisi), 'stable' (maintien) ou 'aucun' (elle ne veut pas parler de poids).
   Sans taille ni pesée, avec le but 'aucun', l'appli se cale sur le repère courant des étiquettes : 2 000 kcal par jour. */
const REPERE = { k: 2000, p: 75, l: 70 };
function computeTargets(profile, body, today) {
  const p = profile || {};
  const lw = latestWeight(body), poids = lw ? lw.v : null;
  if (!poids || !p.taille) {
    if (p.but !== 'aucun') return null;
    const k = REPERE.k, g = Math.round((k - REPERE.p * 4 - REPERE.l * 9) / 4);
    return { repere: true, poids: null, age: null, imc: null, lbm: null, bmrM: null, bmrT: null, bmr: null, src: 'repère des étiquettes', fact: null, seances: 0, tdee: k, rythme: 'maintien', def: 0, plancher: k, adj: 0,
      moyenne: k, repos: k, sport: k, prot: REPERE.p, lip: REPERE.l, glRepos: g, glSport: g, deficit: 0, parSemaine: 0, enPause: false, bas: false, auPlancher: false, eau: p.eau || 2000, plan: null };
  }
  const age = clamp(dateOf(today).getFullYear() - (p.naissance || 1990), 14, 100);
  const bmrM = 10 * poids + 6.25 * p.taille - 5 * age + (p.sexe === 'h' ? 5 : -161);
  const bmr = bmrM, src = 'formule de Mifflin-St Jeor';
  const fact = (ACTIVITES[p.activite] || ACTIVITES.assis)[0];
  const tdee = bmr * fact;
  const imc = poids / Math.pow(p.taille / 100, 2);
  const enPause = !!(p.pause && today <= p.pause);
  const bas = imc < 20;
  const perd = p.but === 'perdre';
  const rythme = !perd ? 'maintien' : RYTHMES[p.rythme] ? p.rythme : 'doux';
  let def = RYTHMES[rythme][0], plan = null;
  if (rythme === 'date') {
    plan = planObjectif(p, body);
    if (!plan) def = RYTHMES.doux[0];                                     // pas de date valable : rythme doux
    else if (plan.kg <= 0 || poids <= plan.cible + 0.2) { def = 0; plan.atteint = true; }
    else if (today >= plan.fin) { def = RYTHMES.doux[0]; plan.passe = true; }
    else {
      const besoin = plan.parSemaine * 7700 / 7, max = deficitMax(tdee, poids);
      def = Math.min(besoin, max) / tdee;
      if (besoin > max + 1) plan.limite = 'rythme';
    }
  }
  if (bas || enPause) def = 0;
  const plancher = r10(Math.max(bmrM, tdee * 0.75));
  const adj = clamp(p.adj || 0, -300, 400);
  let moyenne = r10(tdee * (1 - def)) + (def > 0 ? adj : Math.max(0, adj));
  if (def > 0 && moyenne < plancher) { moyenne = plancher; if (plan && !plan.limite) plan.limite = 'plancher'; }
  const repos = Math.max(moyenne, r10(bmrM)), sport = repos;
  const prot = clamp(r5(1.2 * poids), 60, 110);                            // de quoi tenir sans fonte musculaire, sans viser un programme de musculation
  const lip = clamp(r5(repos * 0.32 / 9), 45, 85);
  const gl = k => Math.max(0, Math.round((k - prot * 4 - lip * 9) / 4));
  const deficit = Math.round(tdee - moyenne);
  if (plan && plan.limite && deficit > 0) plan.arrivee = addDays(plan.de.d, Math.ceil(plan.kg / (deficit * 7 / 7700) * 7));   // date réaliste au rythme plafonné
  return {
    repere: false, poids, age, imc, lbm: null, bmrM: Math.round(bmrM), bmrT: null, bmr: Math.round(bmr), src, fact, seances: 0,
    tdee: r10(tdee), rythme, def, plancher, adj, moyenne, repos, sport, prot, lip, glRepos: gl(repos), glSport: gl(sport),
    deficit, parSemaine: deficit * 7 / 7700, enPause, bas, auPlancher: def > 0 && moyenne <= plancher, eau: p.eau || 2000, plan,
  };
}
function cibleJour(T) { return { k: T.repos, p: T.prot, l: T.lip, g: T.glRepos, eau: T.eau }; }

/* Tendance du poids : droite de régression sur les `fen` derniers jours.
   Il faut au moins 4 pesées étalées sur 10 jours pour conclure. */
function tendance(points, today, fen) {
  fen = fen || 21;
  const t0 = dayNum(today) - fen;
  const pts = points.filter(s => dayNum(s.d) > t0).map(s => ({ x: dayNum(s.d), y: s.v }));
  if (pts.length < 4 || pts[pts.length - 1].x - pts[0].x < 10) return null;
  const n = pts.length, mx = pts.reduce((a, q) => a + q.x, 0) / n, my = pts.reduce((a, q) => a + q.y, 0) / n;
  let num = 0, den = 0;
  for (const q of pts) { num += (q.x - mx) * (q.y - my); den += (q.x - mx) * (q.x - mx); }
  const pente = den ? num / den : 0, dernier = pts[n - 1].y;
  return { semaine: pente * 7, pct: -pente * 7 / dernier * 100, n, jours: pts[n - 1].x - pts[0].x, dernier };
}

/* Moyenne glissante sur 7 jours, pour lisser les variations d'eau. */
function lissage(points) {
  return points.map((s, i) => {
    const x = dayNum(s.d); let a = 0, c = 0;
    for (let j = i; j >= 0 && x - dayNum(points[j].d) < 7; j--) { a += points[j].v; c++; }
    return { d: s.d, v: a / c };
  });
}


/* =====================================================================
   7. Journal
   ===================================================================== */
function totalJour(day) {
  const t = { k: 0, p: 0, g: 0, l: 0, n: 0 };
  if (!day || !day.meals) return t;
  for (const s of Object.keys(day.meals)) for (const it of day.meals[s] || []) {
    const x = it.x || 1; t.k += (it.k || 0) * x; t.p += (it.p || 0) * x; t.g += (it.g || 0) * x; t.l += (it.l || 0) * x; t.n++;
  }
  return t;
}


/* Après un écart : ce qu'il reste pour la journée, et les repas à venir allégés par crans ménagers.
   Règles : on ne touche qu'aux féculents marqués (un féculent peut être laissé de côté pour un repas), jamais aux protéines
   ni aux légumes, aucun repas n'est supprimé, et l'allègement s'arrête dès que la journée revient à la cible : il ne creuse
   jamais le déficit. Si cela ne suffit pas, la journée finit au-dessus de la cible, sans rattrapage le lendemain. */
/* ---------- Horaires des repas ----------
   Des repères, jamais des interdits : chaque repas a son heure habituelle et une heure à ne pas dépasser, un délai sépare deux repas,
   et le dîner se termine avant une heure conseillée, calculée d'après l'heure du coucher. Un repas en retard reste notable.
   Les heures sont en minutes depuis minuit. profile.heures = { on, h: { pdj, dej, col, din }, fin: { pdj, dej, col }, coucher, ecart }. */
const HEURES_DEF = { h: { pdj: 480, dej: 750, col: 990, din: 1170 }, marge: { pdj: 90, dej: 90, col: 60 }, coucher: 0, ecart: 180, avantCoucher: 150 };
const ECARTS = [120, 150, 180, 210, 240];
const minDe = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(typeof t === 'string' ? t.trim() : ''); if (!m) return null; const v = +m[1] * 60 + +m[2]; return +m[1] < 24 && +m[2] < 60 ? v : null; };
const hhmm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
/* « 8 h », « 12 h 30 » ; « 45 min », « 2 h 40 ». Espaces insécables : une heure ne se coupe pas en fin de ligne. */
const hTexte = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return Math.floor(m / 60) + '\u00a0h' + (m % 60 ? '\u00a0' + String(m % 60).padStart(2, '0') : ''); };
const dureeTexte = m => { m = Math.max(1, Math.round(m)); const h = Math.floor(m / 60), r = m % 60; return h ? h + '\u00a0h' + (r ? '\u00a0' + String(r).padStart(2, '0') : '') : r + '\u00a0min'; };
/* Les horaires en vigueur : ceux du profil, complétés et remis d'aplomb. */
function heuresDe(profile) {
  const x = profile && profile.heures && typeof profile.heures === 'object' ? profile.heures : {}, D = HEURES_DEF;
  const min = v => (typeof v === 'number' && isFinite(v) && v >= 0 && v <= 1439 ? Math.round(v) : null);
  let c = min(x.coucher); if (c == null) c = D.coucher;
  const out = { on: x.on !== false, ecart: ECARTS.includes(x.ecart) ? x.ecart : D.ecart, coucher: c < 720 ? c + 1440 : c };          // un coucher après minuit termine la même soirée
  let avant = -60;
  SLOTS.forEach((s, i) => {
    let h = min(x.h && x.h[s]); if (h == null) h = D.h[s];
    if (h < avant + 30) h = Math.min(1380, avant + 60);                                      // les repas se suivent dans l'ordre de la journée
    let fin;
    if (i === SLOTS.length - 1) fin = Math.max(h + 30, Math.min(1410, out.coucher - D.avantCoucher));          // dîner : deux heures et demie avant le coucher
    else { fin = min(x.fin && x.fin[s]); if (fin == null || fin <= h) fin = Math.min(1439, h + D.marge[s]); }
    out[s] = { h, fin }; avant = h;
  });
  return out;
}
/* Ce qui s'enregistre dans le profil, d'après les horaires en vigueur. */
function heuresBrutes(profile) {
  const H = heuresDe(profile), o = { on: H.on, h: {}, fin: {}, coucher: H.coucher % 1440, ecart: H.ecart };
  SLOTS.forEach((s, i) => { o.h[s] = H[s].h; if (i < SLOTS.length - 1) o.fin[s] = H[s].fin; });
  return o;
}
/* Où en est chaque repas du jour, à l'heure qu'il est (minutes depuis minuit).
   note : noté au journal ; saute : sauté ; passe : pas noté alors qu'un repas plus tardif l'est ; attente : le délai depuis le dernier repas court encore ;
   ok : c'est le moment ; retard : l'heure limite est passée ; tard : son heure viendra ; trop : plus de place aujourd'hui (la collation, quand la journée est trop courte).
   Après un repas pris tard, la suite se décale : chaque repas garde son délai après le précédent. Si le dîner devait alors dépasser l'heure conseillée,
   les repas se rapprochent, jusqu'à deux heures d'écart ; si cela ne suffit pas, la collation cède sa place.
   prochain : le repas à mettre en avant. dernier : heure du dernier repas noté. vers : heure prévue de chaque repas à venir. */
const ECART_MIN = 120, COLLATION = 'col';
function etatRepas(day, pj, H, now) {
  if (!H || !H.on || !pj) return null;
  const meals = (day && day.meals) || {}, saute = (day && day.saute) || {}, out = { slots: {}, prochain: null, dernier: null, decale: false, serre: false, hors: null, ecart: H.ecart, limite: H[SLOTS[SLOTS.length - 1]].fin };
  let iNote = -1; SLOTS.forEach((s, i) => { if ((meals[s] || []).length) iNote = i; });
  for (const s of SLOTS) for (const it of meals[s] || []) if (typeof it.h === 'number' && isFinite(it.h) && (out.dernier == null || it.h > out.dernier)) out.dernier = it.h;
  const din = SLOTS[SLOTS.length - 1], Td = H[din].fin - 30;                                    // dîner commencé au plus tard une demi-heure avant l'heure conseillée
  let liste = SLOTS.filter((s, i) => i > iNote && pj.slots[s] && !saute[s]), g = H.ecart;
  const chaine = (l, x) => { let t = out.dernier; const c = {}; for (const s of l) { c[s] = t == null ? H[s].h : Math.max(H[s].h, t + x); t = c[s]; } return c; };
  const tient = (l, c) => !l.includes(din) || c[din] <= Td;
  let plan = chaine(liste, g);
  if (out.dernier != null && !tient(liste, plan)) {
    const essai = l => { for (let x = H.ecart; x >= ECART_MIN; x -= 5) { const c = chaine(l, x); if (tient(l, c)) return { g: x, c }; } return null; };
    let r = essai(liste);
    if (!r && liste.includes(COLLATION) && liste.length > 1) { out.hors = COLLATION; liste = liste.filter(s => s !== COLLATION); plan = chaine(liste, g); r = tient(liste, plan) ? { g, c: plan } : essai(liste); }
    if (r) { g = r.g; plan = r.c; } else { g = Math.min(H.ecart, ECART_MIN); plan = chaine(liste, g); for (const s of liste) plan[s] = Math.max(out.dernier, Math.min(plan[s], Td)); }
    out.serre = g < H.ecart; out.ecart = g;
  }
  let premier = true;
  SLOTS.forEach((s, i) => {
    const R = H[s], e = { s, h: R.h, vers: R.h, fin: R.fin, dispo: null, etat: null, din: s === din };
    if ((meals[s] || []).length) e.etat = 'note';
    else if (!pj.slots[s]) e.etat = null;
    else if (saute[s]) e.etat = 'saute';
    else if (i < iNote) e.etat = 'passe';
    else if (s === out.hors) e.etat = 'trop';
    else {
      e.vers = plan[s]; e.decale = e.vers > R.h + 10;
      if (premier && out.dernier != null) e.dispo = e.din ? Math.max(out.dernier, Math.min(out.dernier + g, Td)) : out.dernier + g;
      if (!e.din && e.decale) e.fin = Math.max(R.fin, e.vers + 45);                              // un repas décalé garde trois quarts d'heure pour être à l'heure
      e.etat = e.dispo != null && now < e.dispo ? 'attente' : now > e.fin ? 'retard' : premier || now >= e.vers - 30 ? 'ok' : 'tard';
      if (e.etat === 'attente') e.reste = e.dispo - now;
      if (e.decale) out.decale = true;
      premier = false;
    }
    out.slots[s] = e;
  });
  const de = (...t) => SLOTS.filter(s => t.includes(out.slots[s].etat)), retard = de('retard');
  out.prochain = de('attente', 'ok')[0] || retard[retard.length - 1] || de('tard')[0] || null;
  return out;
}
/* La ligne d'horaire d'un repas prévu : { ton, t }. */
function quandRepas(e, now) {
  if (!e) return null;
  if (e.etat === 'attente') return { ton: 'attente', t: 'Pas avant ' + hTexte(e.dispo) + ' : encore ' + dureeTexte(e.reste) };
  if (e.etat === 'retard') return { ton: 'retard', t: e.din ? 'Heure conseillée dépassée : ' + hTexte(e.fin) : 'En retard depuis ' + hTexte(e.fin) };
  if (e.etat === 'trop') return { ton: 'retard', t: 'Plus le temps avant le dîner : à sauter' };
  if (e.etat === 'ok') return { ton: 'ok', t: (now > e.vers ? 'C’est l’heure' : 'Vers ' + hTexte(e.vers)) + (e.din ? ', à finir avant ' : ', au plus tard ') + hTexte(e.fin) };
  if (e.etat === 'tard') return { ton: 'tard', t: 'Vers ' + hTexte(e.vers) };
  return null;
}
/* Quand la journée est décalée : la suite, en une phrase. noms : { pdj: 'petit-déjeuner', … } */
function planTexte(er, noms) {
  if (!er || (!er.decale && !er.hors)) return '';
  const a = SLOTS.filter(s => ['attente', 'ok', 'tard'].includes((er.slots[s] || {}).etat)).map(s => noms[s] + ' vers ' + hTexte(er.slots[s].vers));
  return (a.length ? 'Journée décalée : ' + (a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a[0]) + '.' : 'Journée décalée.')
    + (er.serre ? ' Repas rapprochés, ' + dureeTexte(er.ecart) + ' d’écart, pour dîner avant ' + hTexte(er.limite) + '.' : '')
    + (er.hors ? ' Plus le temps pour la collation : saute-la, ou prends-la avec un repas.' : '');
}

function resteDuJour(day, pj, cj) {
  const tot = totalJour(day), meals = (day && day.meals) || {}, saute = (day && day.saute) || {};
  let dernier = -1; SLOTS.forEach((s, i) => { if ((meals[s] || []).length) dernier = i; });
  const aVenir = SLOTS.filter((s, i) => i > dernier && pj.slots[s] && !saute[s]);
  const sautes = SLOTS.filter(s => saute[s] && pj.slots[s] && !(meals[s] || []).length);          // sautés : ils ne sont plus à venir, et leurs protéines manquent
  const reste = cj.k - tot.k, prevu = aVenir.reduce((a, s) => a + pj.slots[s].tot.k, 0), protPrevu = aVenir.reduce((a, s) => a + pj.slots[s].tot.p, 0);
  const out = { tot, reste, protReste: Math.max(0, cj.p - tot.p), protManque: sautes.length ? Math.max(0, cj.p - tot.p - protPrevu) : 0, sautes, aVenir, prevu, fin: tot.k + prevu, cas: 'fini', aj: null, gain: 0, depasse: 0, lignes: [] };
  if (!aVenir.length) { out.depasse = Math.max(0, Math.round(-reste)); return out; }
  if (tot.n === 0 && !sautes.length) { out.cas = 'debut'; return out; }
  const ecart = prevu - reste;                                      // positif : les repas prévus dépassent ce qu'il reste
  if (ecart <= 100) { out.cas = ecart < -150 ? 'marge' : 'ok'; return out; }          // à 100 kcal près, la journée est dans la cible
  const lev = [];
  for (const s of aVenir) for (const i of pj.slots[s].ing) if (i.lv) lev.push({ s, i, q: i.q });
  let gagne = 0;
  for (let n = 0; n < 40; n++) {
    const besoin = ecart - gagne; if (besoin <= 40) break;
    let mieux = null;
    for (const l of lev) {
      if (l.q <= 0) continue;
      const plusBas = crans(l.i.f).filter(c => c < l.q - 0.5);
      const q2 = plusBas.length ? plusBas[plusBas.length - 1] : 0, g = F[l.i.f].k * (l.q - q2) / 100, apres = Math.abs(besoin - g);
      if (apres < besoin - 1 && (!mieux || apres < mieux.apres)) mieux = { l, q2, g, apres };
    }
    if (!mieux) break;
    mieux.l.q = mieux.q2; gagne += mieux.g;
  }
  if (gagne >= 60) {                                                  // en dessous, l'allègement ne vaut pas le dérangement
    out.aj = {}; out.gain = gagne;
    for (const l of lev) if (l.q < l.i.q - 0.5) {
      (out.aj[l.s] = out.aj[l.s] || { id: pj.slots[l.s].id, q: {} }).q[l.i.f] = l.q;
      out.lignes.push({ s: l.s, f: l.i.f, avant: l.i.q, apres: l.q });
    }
  }
  out.fin = tot.k + prevu - out.gain;
  out.depasse = Math.max(0, Math.round(out.fin - cj.k));
  out.cas = out.fin - cj.k <= 100 ? 'ajuste' : 'depasse';
  return out;
}
/* Applique au plan du jour les portions adaptées enregistrées (day.aj), si le repas prévu n'a pas changé depuis. */
function appliquerAj(pj, aj) {
  if (!aj) return pj;
  let touche = false;
  for (const s of Object.keys(aj)) {
    const sl = pj.slots[s], a = aj[s]; if (!sl || !a || a.id !== sl.id || !a.q) continue;
    for (const i of sl.ing) if (i.lv && typeof a.q[i.f] === 'number' && a.q[i.f] >= 0 && a.q[i.f] <= i.q) { i.q = a.q[i.f]; touche = true; }
    sl.aj = true; sl.tot = macros(sl.ing);
  }
  if (touche) { pj.tot = { k: 0, p: 0, g: 0, l: 0 }; for (const s of SLOTS) if (pj.slots[s]) for (const x in pj.tot) pj.tot[x] += pj.slots[s].tot[x]; pj.aj = true; }
  return pj;
}

/* =====================================================================
   Série d'eau : jours à la suite où la cible est atteinte
   ===================================================================== */
const PALIERS_EAU = [3, 7, 14, 30, 60, 100, 200, 365];
/* Hauteur de la flamme : 0 éteinte, puis un cran à chaque palier franchi (5 au plus). */
function cranSerie(n, paliers) { if (n < 1) return 0; let c = 1; for (const p of paliers) if (n >= p) c++; return Math.min(5, c); }
function ecartJours(a, b) { return Math.round((dateOf(b) - dateOf(a)) / 864e5); }
/* Série de jours où la cible d'eau est atteinte. Un jour manqué la remet à zéro ; la journée en cours reste « en jeu » jusqu'à minuit.
   cible(d) : cible du jour en ml. reg : registre gardé d'une fois à l'autre ({ d : dernier jour réussi, n : longueur ce jour-là, m : record }),
   qui prolonge la série quand les jours plus anciens ne sont plus chargés (complet = false). */
function serieEau(days, today, cible, reg, complet) {
  days = days || {};
  const ok = d => { const j = days[d]; return !!j && (j.eau || 0) > 0 && (j.eau || 0) >= (j.ec || cible(d)); };
  const hier = addDays(today, -1), auj = ok(today), fin = auj ? today : ok(hier) ? hier : null;
  let n = 0, deb = null;
  if (fin) {
    deb = fin; n = 1;
    while (ok(addDays(deb, -1))) { deb = addDays(deb, -1); n++; }
    if (!complet && reg && reg.d && reg.n > 0) {
      const premier = Object.keys(days).sort()[0], deb0 = addDays(reg.d, 1 - reg.n);
      if (premier && deb <= premier && reg.d >= addDays(deb, -1) && deb0 < deb) { n += ecartJours(deb0, deb); deb = deb0; }
    }
  }
  // record : la plus longue suite connue
  let record = Math.max(n, (reg && reg.m) || 0), suite = 0, prec = null;
  for (const d of Object.keys(days).sort()) {
    if (!ok(d)) continue;
    suite = prec && addDays(prec, 1) === d ? suite + 1 : 1; prec = d; if (suite > record) record = suite;
  }
  const cj = (days[today] && days[today].ec) || cible(today), bu = (days[today] && days[today].eau) || 0;
  const dern = !n && reg && reg.n > 0 && reg.d ? { n: reg.n, d: reg.d } : null;          // dernière série, quand il n'y en a plus en cours
  return { n, deb, fin, auj, enJeu: !auj && n > 0, record, cible: cj, bu, verres: Math.max(0, Math.ceil((cj - bu) / 250)), cran: cranSerie(n, PALIERS_EAU), palier: PALIERS_EAU.find(p => p > n) || null, dern };
}
/* Registre à garder après un calcul : le dernier jour réussi, la longueur ce jour-là, le record. Rien ne change tant qu'aucune série ne court. */
function registreEau(se, reg) {
  const r = { d: (reg && reg.d) || null, n: (reg && reg.n) || 0, m: Math.max(se.record, (reg && reg.m) || 0) };
  if (se.fin) { r.d = se.fin; r.n = se.n; }
  return r;
}

/* =====================================================================
   SCÈNE : ce qui est à elle. La tournée (applaudissements, salles, étoiles), la garde-robe, les disques, les tâches, les chansons.
   Aucun accès à la page ici : tout se teste séparément.
   ===================================================================== */

/* ---------- La tournée ----------
   Chaque semaine rapporte au plus 100 applaudissements :
   6 par jour où au moins deux repas sont notés (42), 2 par jour où une tâche est barrée (14), 2 par jour où la cible d'eau est atteinte (14),
   10 par séance de création, deux au plus (20), et 10 pour la pesée de la semaine. Sans suivi du poids, ces 10 viennent de cinq jours de repas notés.
   Les applaudissements récompensent la régularité, jamais la balance ni le fait de manger moins : un écart noté compte comme un repas noté.
   Les semaines récentes sont recalculées d'après les données, les plus anciennes viennent du registre (S.rang.w).
   Une semaine du registre : [jours de repas notés, jours avec une tâche faite, jours d'eau, séances de création, pesée ou semaine complète]. */
const SALLES = [['cave', 'Ma cave', 0], ['cafe', 'Le café-concert', 150], ['theatre', 'Le petit théâtre', 400], ['festival', 'Le festival d’été', 800],
  ['salle', 'La grande salle', 1300], ['arene', 'L’arène', 1900], ['vegas', 'Las Vegas', 2600]];
const SEANCES_CREA = 2, MINUTES_CREA = 20, BIS = 400;
function jourNote(day) { if (!day || !day.meals) return false; let n = 0; for (const s of Object.keys(day.meals)) if ((day.meals[s] || []).length) n++; return n >= 2; }
function jourEau(day, cible) { return !!day && (day.eau || 0) > 0 && (day.eau || 0) >= (day.ec || cible); }
function ptsSemaine(e) { return Math.min(7, e[0] || 0) * 6 + Math.min(7, e[1] || 0) * 2 + Math.min(7, e[2] || 0) * 2 + Math.min(SEANCES_CREA, e[3] || 0) * 10 + (e[4] ? 10 : 0); }
function semaineTour(lundi, S, cibleEau) {
  const fin = addDays(lundi, 6), m = (S.body && S.body.m) || {}, suivi = !!S.profile && S.profile.but !== 'aucun';
  let j = 0, t = 0, e = 0, c = 0;
  for (let i = 0; i < 7; i++) {
    const day = (S.days || {})[addDays(lundi, i)]; if (!day) continue;
    if (jourNote(day)) j++;
    if ((day.tf || 0) > 0) t++;
    if (jourEau(day, cibleEau)) e++;
    c += clamp(Math.round(day.sc || 0), 0, 9);
  }
  const pesee = Object.keys(m).some(d => d >= lundi && d <= fin && m[d] && m[d].p != null), p = pesee || (!suivi && j >= 5) ? 1 : 0;
  return [j, t, e, c, p];
}
/* Étoiles dépensées dans la garde-robe : la somme des prix payés. */
function depenses(scene) { let n = 0; const a = (scene && scene.a) || {}; for (const k of Object.keys(a)) n += Math.max(0, Math.round(+a[k] || 0)); return n; }
function tourEtat(S, today, cibleEau) {
  cibleEau = cibleEau || (S.profile && S.profile.eau) || 2000;
  const w = {}, vieux = (S.rang && S.rang.w) || {};
  for (const k of Object.keys(vieux)) if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Array.isArray(vieux[k])) w[k] = vieux[k].slice(0, 5).map(x => +x || 0);
  const cette = mondayOf(today), limite = addDays(cette, -56);          // neuf semaines recalculées, le reste vient du registre
  for (let l = cette; l >= limite; l = addDays(l, -7)) {
    const e = semaineTour(l, S, cibleEau);
    if (e.some(x => x)) w[l] = e; else delete w[l];
  }
  let total = 0; for (const k of Object.keys(w)) total += ptsSemaine(w[k]);
  let idx = 0; SALLES.forEach((r, i) => { if (total >= r[2]) idx = i; });
  const suiv = SALLES[idx + 1] || null, base = SALLES[idx][2], e = w[cette] || [0, 0, 0, 0, 0], dep = depenses(S.scene);
  return {
    w, total, idx, salle: SALLES[idx][0], nom: SALLES[idx][1], suivant: suiv ? { id: suiv[0], nom: suiv[1], seuil: suiv[2], manque: suiv[2] - total } : null,
    pct: suiv ? clamp((total - base) / (suiv[2] - base) * 100, 0, 100) : 100, bis: suiv ? 0 : Math.floor((total - base) / BIS),
    semaine: { j: e[0], t: e[1], e: e[2], c: e[3], p: e[4], pts: ptsSemaine(e) }, etoiles: Math.max(0, total - dep), depense: dep,
  };
}
/* Série de semaines (du lundi au dimanche) où les deux séances de création sont faites. La semaine en cours reste « en jeu » jusqu'à dimanche soir. */
function serieCrea(w, today) {
  w = w || {};
  const ok = l => { const e = w[l]; return !!e && (e[3] || 0) >= SEANCES_CREA; };
  const cette = mondayOf(today), avant = addDays(cette, -7), auj = ok(cette), fin = auj ? cette : ok(avant) ? avant : null;
  let n = 0; if (fin) for (let l = fin; ok(l); l = addDays(l, -7)) n++;
  let record = n, suite = 0, prec = null;
  for (const l of Object.keys(w).sort()) {
    if (!ok(l)) continue;
    suite = prec && addDays(prec, 7) === l ? suite + 1 : 1; prec = l; if (suite > record) record = suite;
  }
  const e = w[cette] || [0, 0, 0, 0, 0], faites = Math.min(e[3] || 0, SEANCES_CREA);
  return { n, fin, auj, enJeu: !auj && n > 0, record, faites, prevues: SEANCES_CREA, reste: SEANCES_CREA - faites };
}

/* ---------- La garde-robe ----------
   Toujours le même avatar : seuls le haut, le bas et les chaussures changent de couleur (un calque par pièce).
   Une pièce : [identifiant, nom, couleur de la pastille, prix en étoiles]. La première de chaque famille est la tenue d'origine, déjà à elle.
   Les prix sont pensés pour durer : près de 6 000 étoiles en tout, soit plus d'un an à 100 applaudissements par semaine.
   S.scene = { a : { 'haut:mauve' : prix payé }, p : { haut, bas, pieds } portés, d : { disque : date d'obtention } }. */
const GARDE = {
  haut: [['noir', 'Noir', '#1c1c1f', 0], ['mauve', 'Mauve', '#a678f5', 60], ['rouge', 'Rouge', '#e63946', 90], ['rose', 'Rose', '#f772b0', 120], ['blanc', 'Blanc', '#faf8ff', 150],
    ['bleu', 'Bleu roi', '#3d63d8', 180], ['emeraude', 'Émeraude', '#1fa87a', 210], ['corail', 'Corail', '#ff7a59', 240], ['turquoise', 'Turquoise', '#22b8c7', 270],
    ['soleil', 'Jaune soleil', '#ffd23f', 300], ['argent', 'Argent pailleté', '#c9ced8', 380], ['or', 'Or pailleté', '#e8b84a', 480]],
  bas: [['bleu', 'Jean bleu', '#a9c3e6', 0], ['noir', 'Noir', '#2b2f38', 80], ['gris', 'Gris', '#9aa1ad', 110], ['blanc', 'Blanc', '#f3f5fa', 140], ['rose', 'Rose', '#d989a8', 170],
    ['mauve', 'Mauve', '#b59be6', 200], ['brut', 'Jean brut', '#3c5a8c', 230], ['rouge', 'Rouge', '#d2454f', 260], ['emeraude', 'Émeraude', '#3fae8a', 290], ['or', 'Doré pailleté', '#e3bb5a', 420]],
  pieds: [['noires', 'Noires', '#1c1c1f', 0], ['blanches', 'Blanches', '#f3f5fa', 100], ['rouges', 'Rouges', '#e63946', 140], ['roses', 'Roses', '#f772b0', 170], ['mauves', 'Mauves', '#a678f5', 200],
    ['turquoise', 'Turquoise', '#22b8c7', 230], ['argent', 'Argent pailleté', '#c9ced8', 320], ['or', 'Or pailleté', '#e8b84a', 420]],
};
const GARDE_L = { haut: ['Hauts', 'haut'], bas: ['Bas', 'bas'], pieds: ['Chaussures', 'chaussures'] };
const pieceDe = (fam, id) => (GARDE[fam] || []).find(x => x[0] === id) || null;
const aMoi = (scene, fam, id) => !!pieceDe(fam, id) && (GARDE[fam][0][0] === id || ((scene && scene.a) || {})[fam + ':' + id] != null);
/* La tenue portée : pour chaque famille, la pièce choisie si elle est bien à elle, sinon celle d'origine. */
function tenue(scene) {
  const p = (scene && scene.p) || {}, t = {};
  for (const fam of Object.keys(GARDE)) t[fam] = aMoi(scene, fam, p[fam]) ? p[fam] : GARDE[fam][0][0];
  return t;
}

/* ---------- Les tâches ----------
   Une tâche : { id, t : texte, dom : domaine, q : 'jour' | 'sem' | 'libre', d : date (le jour voulu, ou le lundi de la semaine voulue),
   rep : '' | 'j' (chaque jour) | 's' (chaque semaine), f : date où elle a été barrée, c : date de création }. */
const DOMAINES = [['scene', 'Scène'], ['sensioria', 'Sensioria'], ['chansons', 'Chansons'], ['perso', 'Perso']];
const DOMAINE_L = { scene: 'Scène', sensioria: 'Sensioria', chansons: 'Chansons', perso: 'Perso' };
const MAX_TACHES = 300;
function tacheFaite(t, today) {
  if (!t.f) return false;
  if (t.rep === 'j') return t.f === today;
  if (t.rep === 's') return mondayOf(t.f) === mondayOf(today);
  return true;
}
/* Range les tâches pour l'écran : celles du jour (les faites du jour restent visibles, barrées), celles de la semaine, les autres, puis les anciennes faites.
   Une tâche d'un jour passé qui n'a pas été faite revient d'elle-même dans « Aujourd'hui », sans reproche. */
function rangerTaches(liste, today) {
  const dim = addDays(mondayOf(today), 6), out = { auj: [], sem: [], tard: [], faites: [] };
  for (const t of liste || []) {
    const fait = tacheFaite(t, today);
    if (fait) { if (t.f === today || t.rep) (t.rep === 's' && t.f !== today ? out.sem : out.auj).push(t); else out.faites.push(t); continue; }
    if (t.rep === 'j') out.auj.push(t);
    else if (t.rep === 's') out.sem.push(t);
    else if (t.q === 'jour') (t.d <= today ? out.auj : t.d <= dim ? out.sem : out.tard).push(t);
    else if (t.q === 'sem') (t.d <= dim ? out.sem : out.tard).push(t);
    else out.tard.push(t);
  }
  const ordre = (a, b) => (tacheFaite(a, today) ? 1 : 0) - (tacheFaite(b, today) ? 1 : 0) || (a.d || '9').localeCompare(b.d || '9') || (a.c || '').localeCompare(b.c || '');
  out.auj.sort(ordre); out.sem.sort(ordre); out.tard.sort(ordre);
  out.faites.sort((a, b) => (b.f || '').localeCompare(a.f || ''));
  return out;
}
/* Petite précision sous une tâche : son domaine, et quand elle est prévue si ce n'est pas aujourd'hui. */
function quandTache(t, today) {
  if (t.rep === 'j') return 'chaque jour';
  if (t.rep === 's') return 'chaque semaine';
  if (t.q === 'jour' && t.d) {
    if (t.d === today) return '';
    if (t.d === addDays(today, 1)) return 'demain';
    if (t.d < today) return 'depuis ' + dateOf(t.d).toLocaleDateString('fr-FR', { weekday: 'long' });
    return dateOf(t.d).toLocaleDateString('fr-FR', dayNum(t.d) - dayNum(today) < 7 ? { weekday: 'long' } : { day: 'numeric', month: 'long' });
  }
  if (t.q === 'sem' && t.d && t.d > addDays(mondayOf(today), 6)) return 'semaine du ' + dateOf(t.d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
  return '';
}

/* ---------- Les chansons ----------
   Un titre : { id, t : titre, e : [5 cases, une par étape], n : notes ou paroles, c : date de création }.
   Une idée du carnet : { id, t : texte, d : date, a : 1 si une mélodie fredonnée y est attachée (le son reste dans le téléphone), s : sa durée en secondes }. */
const ETAPES = ['Idée', 'Texte', 'Mélodie', 'Maquette', 'Enregistrement'];
const ETAPES_AIDE = ['Le thème, une phrase, une émotion de départ.', 'Les couplets et le refrain, même en brouillon.', 'L’air du refrain et des couplets, fredonné ou joué.',
  'Une première version chantée, enregistrée simplement.', 'La version finale, en studio ou à la maison.'];
const MAX_TITRES = 60, MAX_IDEES = 200, ALBUM = 6;
const etapesFaites = c => ETAPES.reduce((n, _, i) => n + (c && c.e && c.e[i] ? 1 : 0), 0);
const chansonFinie = c => etapesFaites(c) === ETAPES.length;
const prochaineEtape = c => { const i = ETAPES.findIndex((_, k) => !(c && c.e && c.e[k])); return i < 0 ? null : i; };

/* ---------- Les disques ----------
   Des étapes à fêter, à part de la tournée. Un disque gagné le reste (sa date est gardée dans S.scene.d), même si la condition ne tient plus ensuite.
   Ceux du poids n'existent que si elle a choisi de viser un poids ; ils se lisent sur la moyenne des pesées, pas sur une pesée isolée,
   et en parts du chemin, jamais en kilos : aucun chiffre de poids n'est écrit dans le code. */
function cheminPoids(S) {
  const p = S.profile || {}, obj = p.obj && p.obj.poids;
  if (p.but !== 'perdre' || !obj) return null;
  const a = serie(S.body, 'p'); if (!a.length) return null;
  const de = (p.depart && a.find(x => x.d >= p.depart)) || a[0], tot = de.v - obj;
  if (tot <= 0.5) return null;
  const li = lissage(a).filter(x => x.d >= de.d), bas = li.length ? Math.min.apply(null, li.map(x => x.v)) : de.v;
  return clamp((de.v - bas) / tot, 0, 1);
}
function disques(S, today, tour) {
  const w = (tour && tour.w) || {}, sems = Object.keys(w).filter(k => ptsSemaine(w[k]) >= 50).length;
  const finies = ((S.chansons && S.chansons.l) || []).filter(chansonFinie).length, sc = serieCrea(w, today), gagnes = (S.scene && S.scene.d) || {};
  const out = [
    { id: 'premiere', metal: 'argent', nom: 'Première scène', txt: 'Une première semaine à 50 applaudissements', ok: sems >= 1 },
    { id: 'titre', metal: 'or', nom: 'Première chanson', txt: 'Ta première chanson terminée', ok: finies >= 1 },
    { id: 'mois', metal: 'or', nom: 'Un mois sur les planches', txt: 'Quatre semaines à 50 applaudissements', ok: sems >= 4 },
    { id: 'crea', metal: 'platine', nom: 'Rendez-vous tenus', txt: 'Quatre semaines de création de suite', ok: sc.record >= 4 },
    { id: 'saison', metal: 'platine', nom: 'Une saison entière', txt: 'Douze semaines à 50 applaudissements', ok: sems >= 12 },
    { id: 'album', metal: 'diamant', nom: 'Mon album', txt: pl6(ALBUM) + ' chansons terminées', ok: finies >= ALBUM },
  ];
  const ch = cheminPoids(S);
  if (ch != null || gagnes.p25 || gagnes.p50 || gagnes.p100) {
    const c = ch || 0;
    out.splice(1, 0, { id: 'p25', metal: 'argent', nom: 'Premier palier', txt: 'Un quart du chemin vers ton objectif', ok: c >= 0.25 });
    out.splice(4, 0, { id: 'p50', metal: 'or', nom: 'Mi-chemin', txt: 'La moitié du chemin vers ton objectif', ok: c >= 0.5 });
    out.push({ id: 'p100', metal: 'diamant', nom: 'Objectif atteint', txt: 'Tu es arrivée là où tu voulais aller', ok: c >= 1 });
  }
  for (const d of out) { d.date = gagnes[d.id] || null; d.gagne = !!d.date; d.nouveau = d.ok && !d.date; }
  return out;
}
function pl6(n) { return ['Zéro', 'Une', 'Deux', 'Trois', 'Quatre', 'Cinq', 'Six', 'Sept', 'Huit', 'Neuf', 'Dix'][n] || String(n); }
/* =====================================================================
   INTERFACE (1/4) : état, sauvegarde sur le téléphone, rendu, graphiques. Repris de Rang S.
   ===================================================================== */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => (o == null ? o : JSON.parse(JSON.stringify(o)));
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const num = v => { const x = parseFloat(String(v == null ? '' : v).replace(',', '.').replace(/[^\d.\-]/g, '')); return isFinite(x) ? x : null; };
const fv = v => (v == null ? '' : String(v).replace('.', ','));
const ic = (n, c) => '<svg class="ic' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>';
const fmtJ = (iso, o) => dateOf(iso).toLocaleDateString('fr-FR', o || { day: 'numeric', month: 'short' });
const fmtLong = iso => dateOf(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const pl = (n, un, des) => n + ' ' + (n > 1 ? des : un);
const VIEWS = {}, ACTIONS = {}, CHANGES = {}, INPUTS = {}, FORMS = {}, SHEETS = {};
const VERSION = '30 décembre 2026 (a38d92fd)';

/* ---------- État ---------- */
const S = { profile: null, plan: null, body: null, foods: null, rang: null, taches: null, chansons: null, scene: null, days: {} };
const TOP = ['profile', 'plan', 'body', 'foods', 'rang', 'taches', 'chansons', 'scene'];
const UI = { tab: 'accueil', repas: 'journal', moi: 'tournee', domaine: '', garde: 'haut', jour: null, menuJour: null, plage: '3m', top: false };
let SHEET = null, TODAY = isoOf(new Date()), TG = null, TOUR = null, SERIES = null;
/* Hors de Claude, la page tourne comme une appli installée : rappels, installation, assistant par clé API personnelle. Dans les deux cas, les données restent sur l'appareil. */
const AUTONOME = !(window.claude && typeof window.claude.use === 'function');
const Sync = { mode: 'boot', key: 'local', synced: false, saveErr: null, hasMirror: false };
const DEFAUT = {
  plan: () => ({ v: 1 }), body: () => ({ v: 1, m: {}, b: {} }), foods: () => ({ v: 1, list: [] }), profile: () => ({ v: 1 }), rang: () => ({ v: 1, w: {} }),
  taches: () => ({ v: 1, l: [] }), chansons: () => ({ v: 1, l: [], idees: [] }), scene: () => ({ v: 1, a: {}, p: {}, d: {} }),
};

/* ---------- Copie locale (affichage immédiat, saisies hors connexion) ---------- */
const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; /* stockage indisponible ou plein */ } },
};
function loadMirror(key) {
  const m = LS.get('tz1:' + key); if (!m || !m.S) return false;
  for (const k of TOP) S[k] = m.S[k] || null;
  S.days = m.S.days || {};
  return true;
}
let mirrorT = 0;
function saveMirror() {
  clearTimeout(mirrorT);
  mirrorT = setTimeout(() => {
    const m = { days: S.days };
    for (const k of TOP) m[k] = S[k];
    const ok = LS.set('tz1:' + Sync.key, { S: m, t: Date.now() });
    if (!ok !== (Sync.saveErr === 'plein')) { Sync.saveErr = ok ? null : 'plein'; banner(); }
  }, 250);
}


/* ---------- Sauvegarde : tout reste sur cet appareil ---------- */
function getDoc(key) { return key.startsWith('days/') ? S.days[key.slice(5)] : S[key]; }
function putDoc(key, v) {
  if (key.startsWith('days/')) { if (v == null) delete S.days[key.slice(5)]; else S.days[key.slice(5)] = v; }
  else S[key] = v;
}
function initSync() { Sync.mode = 'local'; Sync.key = 'local'; Sync.hasMirror = loadMirror('local'); Sync.synced = true; afterSync(); }

function afterSync() { banner(); saveMirror(); render(); }


function canWrite() { return Sync.mode === 'local'; }
/* Toute modification passe par ici : mise à jour immédiate à l'écran, puis sauvegarde. */
function mutate(key, fn, o) {
  if (!canWrite()) { toast('Tes données se chargent. Réessaie dans un instant.'); return false; }
  let cur = getDoc(key);
  cur = cur ? clone(cur) : key.startsWith('days/') ? { date: key.slice(5), meals: {} } : DEFAUT[key]();
  const r = fn(cur);
  putDoc(key, r === null ? null : cur);
  saveMirror();
  if (key !== 'rang' && (key === 'body' || key === 'profile' || key === 'scene' || key.startsWith('days/'))) majRang();
  if (!o || !o.quiet) scheduleRender(o && o.wait ? 90 : 0);
  return true;
}
/* Registre de la tournée (semaines d'applaudissements, série d'eau) : mis à jour après une saisie, jamais au simple chargement. */
let rangT = 0;
function majRang() {
  clearTimeout(rangT);
  rangT = setTimeout(() => {
    if (!S.profile || !TG || !canWrite()) return;
    const w = tourEtat(S, TODAY, TG.eau).w, e0 = (S.rang && S.rang.e) || null, e = registreEau(serieEau(S.days, TODAY, cibleEau, e0, true), e0);
    if (JSON.stringify(w) !== JSON.stringify((S.rang && S.rang.w) || {}) || JSON.stringify(e) !== JSON.stringify(e0)) mutate('rang', r => { r.v = 1; r.w = w; if (e) r.e = e; }, { quiet: true });
  }, 1200);
}


function banner() {
  const t = Sync.saveErr === 'plein' ? 'Le stockage de cet appareil est plein ou bloqué : tes dernières saisies risquent de ne pas être gardées. Exporte tes données depuis les réglages.' : '';
  const b = $('#banner'); b.textContent = t; b.hidden = !t;
}


/* ---------- Claude dans la page (lecture de la photo d'un repas) ---------- */
const AI = { fn: null, lim: null, off: false };
async function initAI() {
  if (AUTONOME) { AI.fn = Cle.get() ? clientApi() : null; AI.lim = AI.fn ? { images: { maxCount: 4 } } : null; AI.off = false; if (AI.fn) majModeles(false); scheduleRender(); return; }
  try { const s = window.claude && window.claude.use ? await window.claude.use('sample') : null; if (!s) return; AI.fn = s; try { AI.lim = await s.limits(); } catch (e) { AI.lim = null; } scheduleRender(); }
  catch (e) { /* pas d'assistant dans cette vue */ }
}
const aiOk = () => !!AI.fn && !AI.off;
const aiImg = () => aiOk() && !!(AI.lim && AI.lim.images);
/* Lecture d'images et estimations : même appel dans Claude et sur le téléphone. `cote` réduit la photo avant l'envoi. */
async function aiJson(prompt, o) {
  o = o || {}; const p = { signal: o.signal };
  if (o.images && o.images.length) { const c = o.cote || (AUTONOME ? 1568 : 0); p.images = c ? await Promise.all(o.images.map(b => reduire(b, c))) : o.images; }
  return AI.fn.json(prompt, p);
}
async function reduire(blob, cote) {
  let bmp;
  try { bmp = await createImageBitmap(blob, { imageOrientation: 'from-image' }); } catch (e) { try { bmp = await createImageBitmap(blob); } catch (e2) { throw { code: 'image_rejected' }; } }
  const k = Math.min(1, cote / Math.max(bmp.width, bmp.height)), w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); cx.drawImage(bmp, 0, 0, w, h); if (bmp.close) bmp.close();
  return await new Promise((ok, ko) => cv.toBlob(b => (b ? ok(b) : ko({ code: 'image_rejected' })), 'image/jpeg', 0.86));
}

/* ---------- Sur le téléphone : appels directs à l'API de Claude, avec la clé de la personne ----------
   La clé n'est écrite que dans le stockage de cet appareil. Elle n'apparaît ni dans le code ni dans le dépôt. */
const API = { url: 'https://api.anthropic.com/v1/', version: '2026-10-21', secours: { precis: ['claude-sonnet-5-6', 'Claude Sonnet'], eco: ['claude-haiku-5-5', 'Claude Haiku'] } };
const Cle = {
  get() { try { return localStorage.getItem('tz1:cle') || ''; } catch (e) { return ''; } },
  set(v) { try { if (v) localStorage.setItem('tz1:cle', v); else localStorage.removeItem('tz1:cle'); return true; } catch (e) { return false; } },
};
const apiEntetes = cle => ({ 'content-type': 'application/json', 'x-api-key': cle, 'anthropic-version': API.version, 'anthropic-dangerous-direct-browser-access': 'true' });
async function apiErreur(r) {
  let m = ''; try { const j = await r.json(); m = String((j && j.error && j.error.message) || ''); } catch (e) { /* corps illisible */ }
  if (r.status === 401) return { code: /^CORS requests are not allowed/i.test(m) ? 'navigateur_bloque' : 'cle_invalide' };
  if (r.status === 402 || (r.status === 400 && /credit|spend limit|billing/i.test(m))) return { code: 'credit' };
  if (r.status === 403) return { code: 'cle_refusee' };
  if (r.status === 404) return { code: 'modele' };
  if (r.status === 413 || (r.status === 400 && /image/i.test(m))) return { code: 'image_rejected' };
  if (r.status === 429) return { code: 'rate_limited' };
  return { code: 'service' };
}
const reseau = e => (e && e.code ? e : e && e.name === 'AbortError' ? { code: 'cancelled' } : { code: 'hors_ligne' });
/* Les modèles changent avec le temps : on demande la liste à l'API et on garde le plus récent de chaque gamme. */
async function listerModeles(cle) {
  let r; try { r = await fetch(API.url + 'models?limit=100', { headers: apiEntetes(cle) }); } catch (e) { throw reseau(e); }
  if (!r.ok) throw await apiErreur(r);
  const j = await r.json(), out = { t: Date.now() };
  for (const m of (j && j.data) || []) {
    if (!m || (m.lifecycle && m.lifecycle !== 'active')) continue;
    const cap = m.capabilities || {}, niveau = m.line === 'sonnet' ? 'precis' : m.line === 'haiku' ? 'eco' : null;
    if (!niveau || out[niveau] || (cap.image_input && cap.image_input.supported === false)) continue;
    out[niveau] = { id: String(m.id), nom: String(m.display_name || m.id).slice(0, 40), effort: !!(cap.effort && cap.effort.low && cap.effort.low.supported) };
  }
  return out;
}
async function majModeles(force) {
  const vu = LS.get('tz1:modeles');
  if (!force && vu && Date.now() - (vu.t || 0) < 7 * 864e5) return vu;
  try { const m = await listerModeles(Cle.get()); LS.set('tz1:modeles', m); return m; } catch (e) { if (force) throw e; return vu; }
}
function niveauIA() { return (LS.get('tz1:ia') || {}).niveau === 'eco' ? 'eco' : 'precis'; }
function modeleCourant() { const n = niveauIA(), m = (LS.get('tz1:modeles') || {})[n]; return m && m.id ? m : { id: API.secours[n][0], nom: API.secours[n][1], effort: true }; }
async function apiMessage(corps, o, retente) {
  const cle = Cle.get(); if (!cle) throw { code: 'cle_invalide' };
  const m = modeleCourant(), body = Object.assign({ model: m.id, max_tokens: 6000 }, corps);
  delete body.effort;
  if (m.effort && corps.effort) body.output_config = { effort: corps.effort };     // la réflexion compte dans max_tokens et se paie comme la réponse
  let r; try { r = await fetch(API.url + 'messages', { method: 'POST', headers: apiEntetes(cle), body: JSON.stringify(body), signal: o && o.signal }); } catch (e) { throw reseau(e); }
  if (r.ok) return r;
  const err = await apiErreur(r);
  if (err.code === 'modele' && !retente) { try { await majModeles(true); } catch (e) { throw err; } return apiMessage(corps, o, true); }
  throw err;
}
async function lireFlux(r, onText) {
  const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', text = '', stop = null;
  for (;;) {
    const { done, value } = await rd.read(); if (done) break;
    buf = (buf + dec.decode(value, { stream: true })).replace(/\r\n/g, '\n');
    let i;
    while ((i = buf.indexOf('\n\n')) >= 0) {
      const bloc = buf.slice(0, i); buf = buf.slice(i + 2);
      for (const ligne of bloc.split('\n')) {
        if (!ligne.startsWith('data:')) continue;
        let ev; try { ev = JSON.parse(ligne.slice(5).trim()); } catch (e) { continue; }
        if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') { text += ev.delta.text; if (onText) onText({ text }); }
        else if (ev.type === 'message_delta' && ev.delta && ev.delta.stop_reason) stop = ev.delta.stop_reason;
        else if (ev.type === 'error') throw { code: 'service', text };
      }
    }
  }
  return { text, stop };
}
const base64De = blob => new Promise((ok, ko) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(',')[1] || ''); f.onerror = () => ko({ code: 'image_rejected' }); f.readAsDataURL(blob); });
function clientApi() {
  /* Même forme que l'assistant fourni par Claude : fn(tours, {onText, signal}) et fn.json(consigne, {images, signal}). */
  const fn = async (input, o) => {
    o = o || {}; const tours = [];
    for (const t of typeof input === 'string' ? [{ role: 'user', content: input }] : input) {     // deux tours de suite du même côté sont réunis
      const d = tours[tours.length - 1]; if (d && d.role === t.role) d.content += '\n\n' + t.content; else tours.push({ role: t.role, content: String(t.content) });
    }
    const r = await apiMessage({ messages: tours, stream: true, max_tokens: 3000, effort: 'low' }, o);    // conversation courte : effort bas, réponse rapide
    let res; try { res = await lireFlux(r, o.onText); } catch (e) { throw reseau(e); }
    if (res.stop === 'refusal') throw { code: 'refused', text: res.text };
    return { text: res.text, truncated: res.stop === 'max_tokens' };
  };
  fn.json = async (prompt, o) => {
    o = o || {}; const content = [];
    for (const b of o.images || []) content.push({ type: 'image', source: { type: 'base64', media_type: /^image\/(png|gif|webp)$/.test(b.type) ? b.type : 'image/jpeg', data: await base64De(b) } });
    content.push({ type: 'text', text: prompt });
    const r = await apiMessage({ messages: [{ role: 'user', content }] }, o);
    let j; try { j = await r.json(); } catch (e) { throw reseau(e); }
    if (j.stop_reason === 'refusal') throw { code: 'refused' };
    const txt = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join(''), a = txt.indexOf('{'), z = txt.lastIndexOf('}');
    if (a < 0 || z <= a) throw { code: 'invalid_json' };
    try { return JSON.parse(txt.slice(a, z + 1)); } catch (e) { throw { code: 'invalid_json' }; }
  };
  return fn;
}

function aiErr(e) {
  const c = e && e.code;
  if (c === 'cle_invalide') return 'Ta clé API n’est pas acceptée. Vérifie-la dans les réglages.';
  if (c === 'cle_refusee') return 'Cette clé API n’a pas le droit d’utiliser ce modèle. Vérifie-la dans la console Claude.';
  if (c === 'navigateur_bloque') return 'Ton compte API refuse les appels faits depuis un navigateur. Ce réglage se change dans la console Claude.';
  if (c === 'credit') return 'Ton compte API n’a plus de crédit. Recharge-le dans la console Claude.';
  if (c === 'hors_ligne') return 'Pas de connexion. Réessaie quand le réseau revient.';
  if (c === 'modele') return 'Ce modèle n’est plus proposé. Ouvre les réglages pour actualiser la liste.';
  if (c === 'service') return 'Le service ne répond pas. Réessaie dans un instant.';
  if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(c)) { AI.off = true; scheduleRender(); return 'L’assistant n’est pas disponible dans cette vue.'; }
  if (c === 'images_unavailable') { if (AI.lim) AI.lim.images = null; return 'La lecture d’images n’est pas disponible ici. Saisis les valeurs à la main.'; }
  if (c === 'rate_limited') return e.reason === 'usage_limit' ? 'Tu as atteint ta limite d’utilisation de Claude. Réessaie plus tard.' : 'Trop de demandes à la fois. Réessaie dans un instant.';
  if (c === 'session_expired') return 'Ta session a expiré. Reconnecte-toi à Claude puis réessaie.';
  if (c === 'image_rejected') return 'Cette image n’est pas lisible. Essaie une photo plus nette ou une capture d’écran.';
  if (c === 'refused') return 'Claude n’a pas pu traiter cette demande. Reformule-la.';
  if (c === 'invalid_json') return 'La lecture n’a pas abouti. Réessaie, ou saisis les valeurs à la main.';
  if (c === 'cancelled') return '';
  return 'Le service ne répond pas. Réessaie dans un instant.';
}

/* ---------- Rendu ---------- */
const TABS = [['accueil', 'Accueil', 'house', 'Tizi Ana'], ['repas', 'Repas', 'utensils', 'Mes repas'], ['taches', 'Tâches', 'list-checks', 'Mes tâches'], ['chansons', 'Chansons', 'music', 'Mes chansons'], ['moi', 'Moi', 'user', 'Mon espace']];
let rT = 0, rPending = false;
function scheduleRender(ms) { clearTimeout(rT); rT = setTimeout(render, ms || 0); }
function typing() { const a = document.activeElement; return !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'checkbox' && $('#view').contains(a); }
document.addEventListener('focusout', () => { if (rPending) scheduleRender(140); });
/* Règle de la maison : rien ne bouge à l'écran entre l'appui et le relâché d'un doigt. Après une saisie, le rendu attend donc la fin du geste. */

function chrome(on) {
  $('#tabs').hidden = !on; $('#gear').hidden = !on;
  const eb = $('#etoiles');
  $('.bar').classList.toggle('nu', !on);
  if (!on) { $('#title').textContent = 'Tizi Ana'; eb.hidden = true; return; }
  const t = TABS.find(x => x[0] === UI.tab) || TABS[0];
  $('#title').textContent = t[3];
  eb.hidden = !TOUR;
  if (TOUR) { eb.innerHTML = ETOILE + '<b class="num">' + nf(TOUR.etoiles) + '</b>'; eb.setAttribute('aria-label', pl(TOUR.etoiles, 'étoile', 'étoiles') + ' à dépenser. Ouvrir la garde-robe'); }
  for (const b of $$('#tabs button')) { if (b.dataset.tab === UI.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }
}
const cibleEau = () => TG.eau;


function render() {
  if (typing()) { rPending = true; return; }
  rPending = false; TODAY = isoOf(new Date());
  const v = $('#view'), sc = $('#scroll');
  if (!S.profile) {
    chrome(false);
    const attente = Sync.mode === 'boot';
    appliquerAmbiance();
    v.innerHTML = attente ? '<div class="load"><i></i><p>Chargement de tes données…</p></div>' : viewBienvenue();
    return;
  }
  TG = computeTargets(S.profile, S.body, TODAY);
  TOUR = TG ? tourEtat(S, TODAY, TG.eau) : null; suiviTour();
  SERIES = TOUR ? { eau: serieEau(S.days, TODAY, cibleEau, (S.rang || {}).e, true), crea: serieCrea(TOUR.w, TODAY) } : null; suiviSeries();
  appliquerAmbiance();
  chrome(true);
  const y = sc.scrollTop;
  v.innerHTML = TG ? (VIEWS[UI.tab] || VIEWS.accueil)() : '<p class="empty">Il manque une pesée pour calculer tes repères.</p><button class="btn" data-a="mesure">Noter une pesée</button>';
  mount(v);
  heureVu = heureSigne();
  sc.scrollTop = UI.top ? 0 : y; UI.top = false;
  feterSalle();
  if (AUTONOME) RAPPELS.noter();
}
function mount(root) {
  for (const el of $$('[data-tape]', root)) mountTape(el);
  for (const el of $$('[data-chart]', root)) { const f = CHARTS[el.dataset.chart]; if (f) f(el); }
}
let rsT = 0;
window.addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => { if (!typing()) mount($('#view')); }, 200); });

function go(tab) {
  UI.top = true;
  if (AUTONOME) { try { history.replaceState(history.state, '', '#' + tab); } catch (e) { /* adresse non modifiable */ } UI.tab = tab; render(); return; }      // appli installée : les rubriques n'empilent pas d'historique
  if (location.hash.replace('#', '') === tab) { UI.tab = tab; render(); return; }
  try { location.hash = tab; } catch (e) { UI.tab = tab; render(); }
  setTimeout(() => { if (UI.tab !== tab) { UI.tab = tab; render(); } }, 80);      // si la vue ne transmet pas le changement d'ancre
}
window.addEventListener('hashchange', () => { const h = location.hash.replace('#', ''); if (TABS.some(t => t[0] === h) && h !== UI.tab) { UI.tab = h; UI.top = true; if (SHEET) closeSheet(true, true); render(); } });
ACTIONS.go = el => { if (el.dataset.sub) UI[el.dataset.tab] = el.dataset.sub; go(el.dataset.tab); };
ACTIONS.sub = el => { UI[el.dataset.k] = el.dataset.v; render(); };

/* ---------- Feuilles, messages ---------- */
/* Appli installée : le bouton Retour du téléphone ferme la feuille ouverte au lieu de quitter l'appli. */
let retourFeuille = false, retourEnCours = false;      // retourEnCours : l'appli vient de demander un retour d'historique, qui n'est pas encore arrivé
function openSheet(name, p) {
  SHEET = Object.assign({ name }, p || {}); renderSheet();
  if (AUTONOME && !retourFeuille) { try { history.pushState({ feuille: 1 }, ''); retourFeuille = true; } catch (e) { /* historique indisponible */ } }
}
function closeSheet(silent, parRetour) {
  if (!SHEET) return;
  if (SHEET.url) { try { URL.revokeObjectURL(SHEET.url); } catch (e) { /* rien */ } }
  if (SHEET.ctl) { try { SHEET.ctl.abort(); } catch (e) { /* rien */ } }
  if (ENREG) arreterMicro();
  if (DICTEE) { try { DICTEE.abort(); } catch (e) { /* rien */ } }
  SHEET = null; renderSheet(); if (!silent) scheduleRender();
  if (!retourFeuille) return;
  if (parRetour) retourFeuille = false;
  else setTimeout(() => { if (!SHEET && retourFeuille) { retourFeuille = false; retourEnCours = true; setTimeout(() => { retourEnCours = false; }, 600); try { history.back(); } catch (e) { retourEnCours = false; } } }, 0);    // sauf si une autre feuille s'est ouverte entre-temps
}
window.addEventListener('popstate', () => { retourEnCours = false; if (retourFeuille && SHEET) closeSheet(false, true); else if (!SHEET) retourFeuille = false; });
function renderSheet() {
  const root = $('#sheets'), old = $('.sheet-b', root), y = old && root.dataset.n === (SHEET && SHEET.name + (SHEET.etape || '')) ? old.scrollTop : 0;
  if (!SHEET || !SHEETS[SHEET.name]) { root.innerHTML = ''; root.dataset.n = ''; return; }
  const c = SHEETS[SHEET.name](SHEET);
  root.dataset.n = SHEET.name + (SHEET.etape || '');
  root.innerHTML = '<div class="scrim" data-a="close"></div><section class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(c.t) + '"><header class="sheet-h">'
    + (c.back ? '<button class="ibtn" data-a="' + c.back + '" aria-label="Retour">' + ic('chevron-left') + '</button>' : '')
    + '<h2>' + esc(c.t) + '</h2><button class="ibtn" data-a="close" aria-label="Fermer">' + ic('x') + '</button></header><div class="sheet-b">' + c.h + '</div>'
    + (c.f ? '<footer class="sheet-f">' + c.f + '</footer>' : '') + '</section>';
  mount(root);
  const nb = $('.sheet-b', root); if (nb) nb.scrollTop = y;
}
ACTIONS.close = () => closeSheet();
let toastT = 0;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), clamp(1200 + String(t).length * 50, 2600, 6000)); }      // un message plus long reste plus longtemps
/* Horaires des repas : l'heure qu'il est, où en sont les repas d'aujourd'hui, et la ligne à afficher sous un repas prévu. */
const nowMin = () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); };
const etatDuJour = d => (d === TODAY && S.profile ? etatRepas(S.days[d], planJour(d), heuresDe(S.profile), nowMin()) : null);
const quandLigne = e => { const q = e ? quandRepas(e, nowMin()) : null; return q ? '<span class="quand q-' + q.ton + '" data-s="' + e.s + '">' + ic('clock', 's') + '<span>' + esc(q.t) + '</span></span>' : ''; };
/* Journée décalée par un repas tardif : la suite prévue, en une note. */
const NOMS_REPAS = { pdj: 'petit-déjeuner', dej: 'déjeuner', col: 'collation', din: 'dîner' };
const decaleNote = er => { const t = planTexte(er, NOMS_REPAS); return t ? '<p class="decale">' + ic('clock', 's') + '<span>' + esc(t) + '</span></p>' : ''; };
/* L'heure avance : chaque minute, les lignes d'horaire se mettent à jour sur place. L'écran n'est redessiné que si un repas change d'état
   (le délai est écoulé, l'heure limite est passée), et jamais pendant un geste : rien ne bouge sous le doigt. */
const heureSigne = () => { const er = etatDuJour(TODAY); return er ? SLOTS.map(s => (er.slots[s] || {}).etat).join() + '>' + er.prochain + '>' + planTexte(er, NOMS_REPAS) : ''; };
const heureVue = () => !SHEET && !!S.profile && !!TG && (UI.tab === 'accueil' || (UI.tab === 'repas' && UI.repas === 'journal' && !UI.jour));
let heureVu = '', doigt = false, defile = 0, heureT = 0;
function heureTic() {
  clearTimeout(heureT);
  if (document.hidden || !heureVue()) return;
  const er = etatDuJour(TODAY); if (!er) return;
  if (heureSigne() !== heureVu) { if (doigt || typing() || Date.now() - defile < 600) heureT = setTimeout(heureTic, 1500); else scheduleRender(); return; }
  const now = nowMin();
  for (const el of document.querySelectorAll('#view .quand[data-s]')) { const q = quandRepas(er.slots[el.dataset.s], now); if (q && el.lastChild) el.lastChild.textContent = q.t; }
}
/* Demande de confirmation, dans la page. */
function confirmer(t, texte, oui, cb) { openSheet('confirm', { t, texte, oui, cb }); }
SHEETS.confirm = s => ({ t: s.t, h: '<p style="padding:10px 0">' + esc(s.texte) + '</p>', f: '<button class="btn line" data-a="close">Annuler</button><button class="btn" data-a="confirm-oui">' + esc(s.oui) + '</button>' });
ACTIONS['confirm-oui'] = () => { const cb = SHEET && SHEET.cb; closeSheet(true); if (cb) cb(); scheduleRender(); };

/* ---------- Petits composants ---------- */
const fld = (id, label, val, o) => { o = o || {}; return '<div class="f"><label for="' + id + '">' + label + '</label><input class="in" id="' + id + '" name="' + id + '" type="' + (o.type || 'text') + '"' + (o.mode ? ' inputmode="' + o.mode + '"' : '') + ' value="' + esc(val == null ? '' : val) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.max ? ' max="' + o.max + '"' : '') + (o.min ? ' min="' + o.min + '"' : '') + (o.list ? ' list="' + o.list + '"' : '') + (o.c ? ' data-c="' + o.c + '"' : '') + (o.i ? ' data-i="' + o.i + '"' : '') + ' autocomplete="off">' + (o.hint ? '<span class="hint">' + o.hint + '</span>' : '') + '</div>'; };
const sel = (id, label, val, opts, c) => '<div class="f"><label for="' + id + '">' + label + '</label><select class="in" id="' + id + '" name="' + id + '"' + (c ? ' data-c="' + c + '"' : '') + '>' + opts.map(o => '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></div>';
const seg = (k, opts) => '<div class="seg" role="group">' + opts.map(o => '<button data-a="sub" data-k="' + k + '" data-v="' + o[0] + '" aria-pressed="' + (UI[k] === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
const TON = { ok: ['circle-check', 't-ok'], info: ['info', 't-info'], warn: ['triangle-alert', 't-warn'], crit: ['circle-alert', 't-crit'] };
const pill = (ton, txt) => '<span class="pill ' + TON[ton][1] + '">' + ic(TON[ton][0]) + esc(txt) + '</span>';
/* Exemples affichés entre parenthèses sous chaque famille de nutriments, pour savoir de quoi on parle. */
const EX_MACRO = { 'Protéines': 'viande, poisson, œufs, yaourt', 'Glucides': 'pain, riz, pâtes, fruits', 'Lipides': 'huile, beurre, fromage, noix' };
function meterRow(label, val, cible, unit, color) {
  const pct = cible ? clamp(val / cible * 100, 0, 100) : 0;
  return '<div class="mrow"><div class="mrow-h"><span><i class="sw" style="background:' + color + '"></i>' + label + (EX_MACRO[label] ? '<small class="ex">(' + EX_MACRO[label] + ')</small>' : '') + '</span><span class="num"><b>' + nf(Math.round(val)) + '</b> sur ' + nf(cible) + ' ' + unit + '</span></div>'
    + '<span class="meter" style="--c:' + color + ';--v:' + pct.toFixed(1) + '" role="img" aria-label="' + label + ' : ' + nf(Math.round(val)) + ' sur ' + nf(cible) + ' ' + unit + '"><i></i></span></div>';
}
function typeOf() { return 'repos'; }          // pas de jours de séance ici : la même cible tous les jours
function planJour(d) { const day = S.days[d] || {}; return appliquerAj(buildDay(S.plan, jourKey(d), 'repos', TG.repos, day.sans), day.aj); }

/* Résumé des apports : énergie restante, répartition, puis une jauge par macronutriment. */
function apports(tot, cj) {
  const reste = Math.round(cj.k - tot.k), pct = clamp(tot.k / cj.k * 100, 0, 100), haut = tot.k > cj.k * 1.1;
  let h = '<div class="energy"><p class="energy-n">';
  h += reste >= 0 ? '<b class="big num">' + nf(reste) + '</b><span>kcal restantes</span>' : '<b class="big num">' + nf(-reste) + '</b><span>kcal au-dessus de la cible</span>';
  h += '</p><p class="sub num">' + nf(Math.round(tot.k)) + ' mangées sur ' + nf(cj.k) + (haut ? ' ' + pill('warn', 'au-dessus de la cible') : '') + '</p>';
  h += '<span class="meter thick" style="--v:' + pct.toFixed(1) + (haut ? ';--c:var(--serious)' : '') + '" role="img" aria-label="Énergie : ' + nf(Math.round(tot.k)) + ' sur ' + nf(cj.k) + ' kcal"><i></i></span></div>';
  const kp = tot.p * 4, kg = tot.g * 4, kl = tot.l * 9, kt = kp + kg + kl;
  if (kt > 20) h += '<div class="split" role="img" aria-label="Répartition de l’énergie : protéines ' + Math.round(kp / kt * 100) + ' %, glucides ' + Math.round(kg / kt * 100) + ' %, lipides ' + Math.round(kl / kt * 100) + ' %">'
    + '<i style="flex:' + kp.toFixed(0) + ';background:var(--s1)"></i><i style="flex:' + kg.toFixed(0) + ';background:var(--s2)"></i><i style="flex:' + kl.toFixed(0) + ';background:var(--s3)"></i></div>';
  h += '<div class="mlist">' + meterRow('Protéines', tot.p, cj.p, 'g', 'var(--s1)') + meterRow('Glucides', tot.g, cj.g, 'g', 'var(--s2)') + meterRow('Lipides', tot.l, cj.l, 'g', 'var(--s3)') + '</div>';
  return h;
}
function eauBloc(d, day, cj) {
  const ml = (day && day.eau) || 0, n = Math.round(cj.eau / 250);
  let h = '<div class="water"><div class="mrow-h"><span>Eau</span><span class="num"><b>' + nf(ml / 1000, 2).replace(/,?0+$/, '') + ' L</b> sur ' + nf(cj.eau / 1000, 1) + ' L</span></div><div class="glasses" role="group" aria-label="Verres d’eau de 25 cl">';
  for (let i = 1; i <= n; i++) h += '<button class="glass" data-a="eau" data-d="' + d + '" data-n="' + i + '" aria-pressed="' + (ml >= i * 250) + '" aria-label="' + i + ' verre' + (i > 1 ? 's' : '') + '"></button>';
  return h + '</div><span class="hint">Un verre vaut 25 cl. Touche le dernier verre plein pour le retirer.</span></div>';
}
ACTIONS.eau = el => { const d = el.dataset.d, n = +el.dataset.n, cible = cibleEau(d), avant = (S.days[d] && S.days[d].eau) || 0; let apres = avant; if (mutate('days/' + d, day => { const cur = day.eau || 0; apres = day.eau = cur === n * 250 ? (n - 1) * 250 : n * 250; day.ec = cible; }) && avant < cible && apres >= cible) toast('Cible d’eau atteinte'); };      // ec : la cible de ce jour-là, gardée pour la série et les applaudissements

/* ---------- Mètre ruban ---------- */
let tapeVu = false;
function drawTape(el, o) {
  const W = Math.max(240, el.clientWidth || 328), top = 15, th = 40, H = top + th + 22;
  const vals = [o.start, o.cur, o.goal].filter(v => v != null);
  let lo = Math.min(...vals), hi = Math.max(...vals); const span = Math.max(hi - lo, o.min || 2); const c = (lo + hi) / 2; lo = Math.min(lo, c - span / 2) - span * 0.1; hi = Math.max(hi, c + span / 2) + span * 0.1;
  const rev = o.goal != null && o.start != null ? o.goal < o.start : true;
  const X = v => (rev ? hi - v : v - lo) / (hi - lo) * W, px = W / (hi - lo);
  const pas = [0.1, 0.2, 0.5, 1, 2, 5, 10].find(p => p * px >= 5) || 10, gros = [1, 2, 5, 10, 20, 50].find(p => p * px >= 36) || 50;
  let g = '<rect class="body" x="0" y="' + top + '" width="' + W + '" height="' + th + '" rx="4"/>';
  if (o.start != null && o.cur != null && Math.abs(X(o.start) - X(o.cur)) > 1) { const a = Math.min(X(o.start), X(o.cur)), b = Math.max(X(o.start), X(o.cur)); g += '<rect class="done" x="' + a.toFixed(1) + '" y="' + top + '" width="' + (b - a).toFixed(1) + '" height="' + th + '"/>'; }
  for (let i = Math.ceil(lo / pas); i * pas <= hi; i++) {
    const v = +(i * pas).toFixed(2), x = X(v); if (x < 3 || x > W - 3) continue;
    const maj = Math.abs(v / gros - Math.round(v / gros)) < 1e-6, mid = !maj && Math.abs(v * 2 / gros - Math.round(v * 2 / gros)) < 1e-6;
    g += '<line class="tk" x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + top + '" y2="' + (top + (maj ? 15 : mid ? 10 : 6)) + '"/>';
    if (maj && x > 12 && x < W - 12) g += '<text class="tn" x="' + x.toFixed(1) + '" y="' + (top + 30) + '" text-anchor="middle">' + nf(v) + '</text>';
  }
  const rep = (v, t) => { const x = X(v), a = x < 70 ? 'start' : x > W - 70 ? 'end' : 'middle'; return '<line class="mk" x1="' + x.toFixed(1) + '" x2="' + x.toFixed(1) + '" y1="' + (top + th - 9) + '" y2="' + (top + th + 5) + '"/><text class="ml" x="' + x.toFixed(1) + '" y="' + (H - 3) + '" text-anchor="' + a + '">' + t + '</text>'; };
  const loin = o.start != null && o.goal != null ? Math.abs(X(o.start) - X(o.goal)) > 150 : true;
  if (o.start != null && (loin || o.goal == null)) g += rep(o.start, 'Départ ' + nf(o.start, 1));
  if (o.goal != null) g += rep(o.goal, 'Objectif ' + nf(o.goal, 1));
  const xc = o.cur != null ? X(o.cur) : null, x0 = o.start != null && !tapeVu ? X(o.start) : xc;
  if (xc != null) g += '<path class="ptr" d="M-8,0 L8,0 L0,13 Z" style="transform:translate(' + x0.toFixed(1) + 'px,3px)"/>';
  el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.label) + '">' + g + '</svg>';
  if (xc != null && x0 !== xc) requestAnimationFrame(() => requestAnimationFrame(() => { const p = $('.ptr', el); if (p) p.style.transform = 'translate(' + xc.toFixed(1) + 'px,3px)'; }));
  tapeVu = true;
}
function depart(champ) { const a = serie(S.body, champ); if (!a.length) return null; const d0 = S.profile.depart; return (d0 && a.find(x => x.d >= d0)) || a[0]; }
function mountTape(el) {
  const k = el.dataset.tape, champ = k === 'taille' ? 't' : 'p', a = serie(S.body, champ); if (!a.length) return;
  const st = depart(champ), cur = a[a.length - 1], obj = (S.profile.obj || {})[k === 'taille' ? 'taille' : 'poids'];
  const u = k === 'taille' ? 'cm' : 'kg';
  drawTape(el, { start: st.v, cur: cur.v, goal: obj || null, min: k === 'taille' ? 4 : 2, label: (k === 'taille' ? 'Tour de taille' : 'Poids') + ' : départ ' + nf(st.v, 1) + ' ' + u + ', actuel ' + nf(cur.v, 1) + ' ' + u + (obj ? ', objectif ' + nf(obj, 1) + ' ' + u : '') });
}

/* ---------- Graphiques ---------- */
const CHARTS = {};
function ticksY(lo, hi, n) {
  const brut = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log10(brut))), f = brut / p, st = (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p, a = [];
  for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + 1e-9; v += st) a.push(+v.toFixed(6));
  return a;
}
const fmtTick = v => (v < 0 ? '−' : '') + nf(Math.abs(v), Math.abs(v % 1) > 1e-6 ? 1 : 0);
function tableVue(el, tetes, lignes) {
  const d = document.createElement('details'); d.className = 'tbl';
  const s = document.createElement('summary'); s.textContent = 'Voir les valeurs'; d.appendChild(s);
  const w = document.createElement('div'); w.className = 'tscroll'; const t = document.createElement('table');
  const tr = t.insertRow(); for (const x of tetes) { const th = document.createElement('th'); th.textContent = x; tr.appendChild(th); }
  for (const l of lignes) { const r = t.insertRow(); for (const x of l) r.insertCell().textContent = x; }
  w.appendChild(t); d.appendChild(w); el.appendChild(d);
}
function infobulle(el, x, lignes, titre) {
  let t = $('.tip', el); if (!t) { t = document.createElement('div'); t.className = 'tip'; el.appendChild(t); }
  t.textContent = '';
  const h = document.createElement('div'); h.textContent = titre; t.appendChild(h);
  for (const l of lignes) { const r = document.createElement('div'); if (l.c) { const k = document.createElement('i'); k.style.background = l.c; r.appendChild(k); } const b = document.createElement('b'); b.textContent = l.v; r.appendChild(b); r.appendChild(document.createTextNode(' ' + l.n)); t.appendChild(r); }
  const w = el.clientWidth, half = t.offsetWidth / 2; t.style.left = clamp(x, half + 2, w - half - 2) + 'px';
}
/* Courbe dans le temps. series : [{name, color, pts:[{x: numéro de jour, y}], line, faint}] */
function lineChart(el, cfg) {
  el.textContent = '';
  const ser = cfg.series.filter(s => s.pts.length); if (!ser.length) return;
  const W = Math.max(240, el.clientWidth || 328), H = cfg.h || 200, fmt = cfg.fmt || (v => nf(v, 1));
  const traces = ser.filter(s => s.line !== false);
  const m = { l: 40, r: 14 + Math.max(0, ...traces.map(s => fmt(s.pts[s.pts.length - 1].y).length)) * 7.4, t: 14, b: 24 };
  const xs = [...new Set(ser.flatMap(s => s.pts.map(p => p.x)))].sort((a, b) => a - b);
  let x0 = xs[0], x1 = xs[xs.length - 1]; if (x1 === x0) { x0 -= 3; x1 += 3; }
  const yv = ser.flatMap(s => s.pts.map(p => p.y)).concat((cfg.refs || []).map(r => r.y)); if (cfg.band) yv.push(cfg.band.lo, cfg.band.hi);
  let y0 = Math.min(...yv), y1 = Math.max(...yv); const pad = (y1 - y0) * 0.16 || Math.max(0.5, Math.abs(y1) * 0.01); y0 -= pad; y1 += pad;
  const X = x => m.l + (x - x0) / (x1 - x0) * (W - m.l - m.r), Y = y => m.t + (y1 - y) / (y1 - y0) * (H - m.t - m.b);
  let g = '';
  for (const t of ticksY(y0, y1, 4)) g += '<line class="gr" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(t).toFixed(1) + '" y2="' + Y(t).toFixed(1) + '"/><text x="' + (m.l - 7) + '" y="' + (Y(t) + 4).toFixed(1) + '" text-anchor="end">' + fmtTick(t) + '</text>';
  if (cfg.band) g += '<rect x="' + m.l + '" y="' + Y(cfg.band.hi).toFixed(1) + '" width="' + (W - m.l - m.r) + '" height="' + (Y(cfg.band.lo) - Y(cfg.band.hi)).toFixed(1) + '" fill="var(--ink2)" opacity=".13"/><text x="' + (m.l + 5) + '" y="' + (Y(cfg.band.hi) + 13).toFixed(1) + '">' + esc(cfg.band.label) + '</text>';
  const xt = xs.length > 2 ? [xs[0], xs[Math.floor(xs.length / 2)], xs[xs.length - 1]] : xs;
  [...new Set(xt)].forEach((x, i, a) => { g += '<text x="' + X(x).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="' + (i === 0 ? 'start' : i === a.length - 1 ? 'end' : 'middle') + '">' + esc(fmtJ(isoOf(new Date(x * 864e5)))) + '</text>'; });
  g += '<line class="ax" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + (H - m.b) + '" y2="' + (H - m.b) + '"/>';
  for (const r of cfg.refs || []) g += '<line class="ref" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(r.y).toFixed(1) + '" y2="' + Y(r.y).toFixed(1) + '"/><text x="' + (W - m.r) + '" y="' + (Y(r.y) - 5).toFixed(1) + '" text-anchor="end">' + esc(r.label) + '</text>';
  for (const s of ser) {
    const P = s.pts.map(p => [X(p.x), Y(p.y)]);
    if (s.line === false) { for (const q of P) g += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="2.5" fill="var(--base)"/>'; continue; }
    const dpath = P.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('');
    if (s.dash) {                                       // ligne de repère (le plan) : tirets neutres, sans points
      if (P.length > 1) g += '<path d="' + dpath + '" fill="none" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="6 5" stroke-linecap="round"/>';
      const f = P[P.length - 1]; g += '<text class="end" x="' + (f[0] + 7).toFixed(1) + '" y="' + (f[1] + 4).toFixed(1) + '">' + fmt(s.pts[s.pts.length - 1].y) + '</text>';
      continue;
    }
    if (cfg.area && traces.filter(t => !t.dash).length === 1 && P.length > 1) g += '<path d="' + dpath + 'L' + P[P.length - 1][0].toFixed(1) + ',' + (H - m.b) + 'L' + P[0][0].toFixed(1) + ',' + (H - m.b) + 'Z" fill="' + s.color + '" opacity=".1"/>';
    if (P.length > 1) g += '<path d="' + dpath + '" fill="none" stroke="' + s.color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
    if (P.length <= 16) for (const q of P.slice(0, -1)) g += '<circle class="dot" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="3.5" fill="' + s.color + '"/>';
    const e = P[P.length - 1];
    g += '<circle class="dot" cx="' + e[0].toFixed(1) + '" cy="' + e[1].toFixed(1) + '" r="5" fill="' + s.color + '"/><text class="end" x="' + (e[0] + 9).toFixed(1) + '" y="' + (e[1] + 4).toFixed(1) + '">' + fmt(s.pts[s.pts.length - 1].y) + '</text>';
  }
  g += '<line class="cross" y1="' + m.t + '" y2="' + (H - m.b) + '" visibility="hidden"/><rect class="hit" x="' + m.l + '" y="0" width="' + (W - m.l - m.r) + '" height="' + H + '" fill="transparent"/>';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('role', 'img'); svg.setAttribute('tabindex', '0'); svg.setAttribute('aria-label', cfg.label || 'Graphique');
  svg.innerHTML = g; el.appendChild(svg);
  if (ser.length > 1) { const lg = document.createElement('div'); lg.className = 'legend'; for (const s of ser) { const sp = document.createElement('span'); const k = document.createElement('i'); if (s.dash) k.className = 'tir'; else k.style.background = s.line === false ? 'var(--base)' : s.color; sp.appendChild(k); sp.appendChild(document.createTextNode(s.name)); lg.appendChild(sp); } el.appendChild(lg); }
  let idx = -1; const cross = $('.cross', svg);
  const montrer = i => {
    idx = clamp(i, 0, xs.length - 1); const x = xs[idx], px = X(x);
    cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.setAttribute('visibility', 'visible');
    infobulle(el, px / W * el.clientWidth, ser.map(s => { const p = s.pts.find(q => q.x === x); return p ? { c: s.dash ? 'var(--ink2)' : s.line === false ? 'var(--base)' : s.color, v: fmt(p.y) + (cfg.unit ? ' ' + cfg.unit : ''), n: s.name } : null; }).filter(Boolean), fmtJ(isoOf(new Date(x * 864e5)), { weekday: 'short', day: 'numeric', month: 'short' }));
  };
  const cacher = () => { cross.setAttribute('visibility', 'hidden'); const t = $('.tip', el); if (t) t.remove(); idx = -1; };
  const proche = ev => { const r = svg.getBoundingClientRect(), vx = (ev.clientX - r.left) / r.width * W; let b = 0, bd = 1e9; xs.forEach((x, i) => { const d = Math.abs(X(x) - vx); if (d < bd) { bd = d; b = i; } }); montrer(b); };
  svg.addEventListener('pointermove', proche); svg.addEventListener('pointerdown', proche); svg.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') cacher(); });
  svg.addEventListener('blur', cacher);
  svg.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') { montrer(idx < 0 ? xs.length - 1 : idx + 1); ev.preventDefault(); } else if (ev.key === 'ArrowLeft') { montrer(idx < 0 ? xs.length - 1 : idx - 1); ev.preventDefault(); } else if (ev.key === 'Escape') cacher(); });
  tableVue(el, ['Date'].concat(ser.map(s => s.name + (cfg.unit ? ' (' + cfg.unit + ')' : ''))), xs.slice().reverse().map(x => [fmtJ(isoOf(new Date(x * 864e5)), { day: 'numeric', month: 'short', year: 'numeric' })].concat(ser.map(s => { const p = s.pts.find(q => q.x === x); return p ? fmt(p.y) : ''; }))));
}

/* =====================================================================
   Ce qu'il reste à manger aujourd'hui
   ===================================================================== */
const liste = a => (a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a[0] || '');

/* Après ce qui a été noté aujourd'hui : ce qu'il reste, et les repas à venir adaptés si besoin. */
function resteBloc(d) {
  if (d !== TODAY || !TG) return '';
  const day = S.days[d], cj = cibleJour(TG, typeOf(d)), pj = planJour(d), r = resteDuJour(day, pj, cj);
  if (r.cas === 'debut') return '';
  const noms = liste(r.aVenir.map(s => SLOTS_L[s].toLowerCase())), plusieurs = r.aVenir.length > 1, adapte = !!(day && day.aj && pj.aj);
  let t, p, corps = '';
  const nomSaute = r.sautes.length > 1 ? 'les repas sautés' : r.sautes.length ? 'le ' + SLOTS_L[r.sautes[0]].toLowerCase() + ' sauté' : '', marge = r.cas === 'marge' && r.sautes.length > 0, sauteP = r.sautes.length > 0 && r.protManque > 15;
  if (r.cas === 'fini') {
    if (r.reste >= -60) { t = 'Journée bouclée'; p = r.reste > 150 ? 'Il te reste ' + nf(Math.round(r.reste)) + ' kcal. Si tu as encore faim, un fruit ou un skyr passent sans problème.' : 'Tu termines dans ta cible.'; }
    else { t = 'Journée au-dessus de la cible'; p = 'Tu dépasses de ' + nf(r.depasse) + ' kcal. Rien à rattraper : un jour au-dessus ne change pas la tendance. Reprends simplement ton plan demain.'; }
  } else if (r.cas === 'ok' || r.cas === 'marge') {
    t = 'Pour finir la journée';
    p = 'Il te reste ' + nf(Math.round(r.reste)) + ' kcal et ' + (plusieurs ? 'tes repas à venir (' + noms + ') en comptent ' : 'ton ' + noms + ' en compte ') + nf(Math.round(r.prevu)) + '. '
      + (r.cas === 'marge' && r.sautes.length ? 'Avec ' + nomSaute + ', il te manquera environ ' + nf(Math.round(r.reste - r.prevu)) + ' kcal' + (r.protManque > 15 ? ' et ' + nf(Math.round(r.protManque)) + ' g de protéines' : '') + ' ce soir : ajoute des œufs, un skyr, du poisson ou du blanc de poulet à un repas.'
        : r.cas === 'marge' ? 'Tu gardes environ ' + nf(Math.round(r.reste - r.prevu)) + ' kcal de marge : un fruit ou un skyr en plus si tu as faim.' : r.prevu - r.reste > 20 ? 'Tu termines dans ta cible, à ' + nf(Math.round(r.prevu - r.reste)) + ' kcal près.' : 'Tu termines dans ta cible.');
  } else {
    t = r.cas === 'ajuste' ? 'Ce que tu peux encore manger' : 'Journée un peu au-dessus';
    p = (r.reste > 0 ? 'Il te reste ' + nf(Math.round(r.reste)) + ' kcal pour ' + (plusieurs ? 'tes repas à venir (' + noms + '), qui en comptent ' : 'ton ' + noms + ', qui en compte ') + nf(Math.round(r.prevu)) + '. ' : 'Ta cible du jour est atteinte, et il reste ' + (plusieurs ? 'des repas prévus (' + noms + '). ' : 'ton ' + noms + '. '))
      + (r.cas === 'ajuste' ? 'Avec des féculents allégés, tu termines dans ta cible' + (r.depasse > 20 ? ', à ' + nf(r.depasse) + ' kcal près' : '') + ', sans toucher aux protéines ni aux légumes.' : (r.aj ? 'Même avec des féculents allégés, la' : 'La') + ' journée finira environ ' + nf(r.depasse) + ' kcal au-dessus. Ce n’est pas grave : garde tes repas, sans en sauter, et reprends ton plan demain.');
    if (r.lignes.length) corps += '<ul>' + r.lignes.map(l => '<li>' + SLOTS_L[l.s] + ' : ' + (l.apres > 0 ? esc(F[l.f].n.toLowerCase()) + ', ' + esc(qtyText(l.f, l.apres)) + ' au lieu de ' + esc(qtyText(l.f, l.avant)) : 'sans ' + esc(F[l.f].n.toLowerCase()) + ' cette fois (' + esc(qtyText(l.f, l.avant)) + ' prévu)') + '</li>').join('') + '</ul>';
    if (r.aj) corps += '<div class="acts"><button class="btn sm" data-a="aj-ok">Adapter mes repas</button></div>';
  }
  if (r.aVenir.length && r.protReste > 25 && !marge && !sauteP) p += ' Il te manque encore ' + nf(Math.round(r.protReste)) + ' g de protéines : garde la viande, le poisson, les œufs ou le skyr de tes repas.';
  if (sauteP && !marge && r.cas !== 'fini') p += ' Avec ' + nomSaute + ', il te manquera environ ' + nf(Math.round(r.protManque)) + ' g de protéines ce soir : ajoute des œufs, un skyr, du poisson ou du blanc de poulet à un repas.';
  if (adapte) corps += '<p>' + pill('ok', 'Portions adaptées à ce que tu as noté') + ' <button class="link" data-a="aj-raz">Revenir aux portions prévues</button></p>';
  return '<div class="today-c"><h3>' + t + '</h3><p>' + p + '</p>' + corps + '</div>';
}
ACTIONS['aj-ok'] = () => {
  const d = TODAY, r = resteDuJour(S.days[d], planJour(d), cibleJour(TG, typeOf(d))); if (!r.aj) return;
  if (mutate('days/' + d, day => { day.aj = Object.assign({}, day.aj, r.aj); })) toast('Repas adaptés');
};
ACTIONS['aj-raz'] = () => { if (mutate('days/' + TODAY, day => { delete day.aj; })) toast('Portions prévues rétablies'); };

/* =====================================================================
   INTERFACE (2/4) : repas (journal, menus, courses). Repris de Rang S.
   ===================================================================== */
VIEWS.repas = () => seg('repas', [['journal', 'Journal'], ['menus', 'Menus'], ['courses', 'Courses']]) + ({ journal: vJournal, menus: vMenus, courses: vCourses }[UI.repas] || vJournal)();

function facts(t) {
  return '<div class="facts"><div class="kv"><b>Énergie</b><b class="num">' + nf(Math.round(t.k)) + ' kcal</b></div><div class="kv"><span>Protéines</span><span class="num">' + nf(Math.round(t.p)) + ' g</span></div>'
    + '<div class="kv"><span>Glucides</span><span class="num">' + nf(Math.round(t.g)) + ' g</span></div><div class="kv"><span>Lipides</span><span class="num">' + nf(Math.round(t.l)) + ' g</span></div></div>';
}

/* ---------- Journal ---------- */
function slotBloc(d, s, items, sl, e) {
  const k = items.reduce((a, it) => a + (it.k || 0) * (it.x || 1), 0), hs = items.map(it => it.h).filter(v => typeof v === 'number'), saute = !!(e && e.etat === 'saute');
  let h = '<article class="slot"><header><h3>' + SLOTS_L[s] + '</h3>' + (items.length ? '<span class="sub num">' + (hs.length ? 'à ' + esc(hTexte(Math.min(...hs))) + (items[0].tard ? ' (en retard)' : '') + ', ' : '') + nf(Math.round(k)) + ' kcal</span>' : '') + '</header>';
  for (const it of items) {
    const x = it.x || 1, fr = fracText(x, 0.02);
    h += '<button class="item" data-a="item" data-d="' + d + '" data-s="' + s + '" data-i="' + esc(it.id) + '">' + ic('check', 's') + '<span>' + esc(it.n) + (it.ing && versionTexte(it.sans, it.ing) ? ' <small class="sub">' + esc(versionTexte(it.sans, it.ing)) + '</small>' : '') + (x !== 1 ? ' <small class="sub">× ' + (fr ? fr.t : fv(x)) + '</small>' : '') + '</span><span class="num sub">' + nf(Math.round((it.p || 0) * x)) + ' g prot.</span><span class="num">' + nf(Math.round((it.k || 0) * x)) + ' kcal</span></button>';
  }
  if (!items.length && sl && saute) h += '<div class="plan"><div class="row-m"><span class="row-t barre">' + esc(sl.meal.n) + '</span><span class="sub">Repas sauté</span></div><button class="btn sm line" data-a="sauter-non" data-d="' + d + '" data-s="' + s + '">Annuler</button></div>';
  else if (!items.length && sl) h += '<div class="plan"><button class="plan-n" data-a="recette" data-j="' + jourKey(d) + '" data-s="' + s + '" data-d="' + d + '"><span class="row-t">' + esc(sl.meal.n) + '</span><span class="sub num">' + (sl.aj ? 'Portions adaptées : ' : 'Prévu : ') + nf(Math.round(sl.tot.k)) + ' kcal, ' + nf(Math.round(sl.tot.p)) + ' g de protéines' + (versionTexte(sl.sans, sl.tous) ? ', ' + esc(versionTexte(sl.sans, sl.tous)) : '') + '</span>' + quandLigne(e) + '</button><button class="btn sm" data-a="mange" data-d="' + d + '" data-s="' + s + '">Mangé</button></div>';
  h += '<div class="liens"><button class="link" data-a="ajout" data-d="' + d + '" data-s="' + s + '">' + (s === 'extra' ? 'Ajouter un extra' : items.length ? 'Ajouter autre chose' : 'J’ai mangé autre chose') + '</button>'
    + (!items.length && sl && e && ((e.etat === 'retard' && !e.din) || e.etat === 'trop') ? '<button class="link" data-a="sauter" data-d="' + d + '" data-s="' + s + '">Sauter ce repas</button>' : '') + '</div></article>';
  return h;
}
function vJournal() {
  const d = UI.jour || TODAY, cj = cibleJour(TG), day = S.days[d], tot = totalJour(day), pj = planJour(d), meals = (day && day.meals) || {};
  const titre = d === TODAY ? 'Aujourd’hui' : d === addDays(TODAY, -1) ? 'Hier' : d === addDays(TODAY, 1) ? 'Demain' : cap(fmtJ(d, { weekday: 'long' }));
  let h = '<div class="dnav"><button class="ibtn" data-a="jour" data-n="-1" aria-label="Jour précédent">' + ic('chevron-left') + '</button><button class="dnav-c" data-a="jour-auj" aria-label="Revenir à aujourd’hui"><b>' + titre + '</b><span class="sub">' + fmtJ(d, { day: 'numeric', month: 'long' }) + '</span></button><button class="ibtn" data-a="jour" data-n="1" aria-label="Jour suivant"' + (d >= addDays(TODAY, 7) ? ' disabled' : '') + '>' + ic('chevron-right') + '</button></div>';
  const rb = resteBloc(d);
  h += '<section class="sec" style="margin-top:8px"><div class="sec-h"><h2>Apports</h2></div>' + apports(tot, cj) + (rb ? '<div class="reste">' + rb + '</div>' : '') + '</section>';
  const er = etatDuJour(d);
  h += '<section class="sec"><div class="sec-h"><h2>Repas</h2><button class="link" data-a="aliments">Mes aliments</button></div>' + decaleNote(er) + '<div class="rows">';
  for (const s of SLOTS) h += slotBloc(d, s, meals[s] || [], pj.slots[s], er ? er.slots[s] : null);
  h += slotBloc(d, 'extra', meals.extra || [], null) + '</div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Eau</h2></div>' + eauBloc(d, day, cj) + '</section>';
  return h;
}
ACTIONS.jour = el => { const d = addDays(UI.jour || TODAY, +el.dataset.n); if (d > addDays(TODAY, 7)) return; UI.jour = d === TODAY ? null : d; render(); };
ACTIONS['jour-auj'] = () => { UI.jour = null; render(); };
ACTIONS.ci = el => mutate('days/' + el.dataset.d, day => { day.ci = day.ci || {}; const n = +el.dataset.n; if (day.ci[el.dataset.k] === n) delete day.ci[el.dataset.k]; else day.ci[el.dataset.k] = n; });

function itemDuCreneau(sl) {
  const it = { id: newId(), n: sl.meal.n, k: Math.round(sl.tot.k), p: +sl.tot.p.toFixed(2), g: +sl.tot.g.toFixed(2), l: +sl.tot.l.toFixed(2), x: 1, mid: sl.meal.id };     // deux décimales : le journal affiche les mêmes arrondis que la recette
  it.ing = ingDuCreneau(sl);                                                         // la recette telle qu'elle était prévue ce jour-là, ajouts compris
  if (sl.sans.length) it.sans = sl.sans.filter(f => it.ing.some(v => !estAjout(v) && v[0] === f));
  return it;
}
ACTIONS.mange = el => {
  const d = el.dataset.d, s = el.dataset.s, sl = planJour(d).slots[s]; if (!sl) return;
  if (SHEET) closeSheet(true);
  if (mutate('days/' + d, day => { day.meals = day.meals || {}; (day.meals[s] = day.meals[s] || []).push(Object.assign(itemDuCreneau(sl), heureDeSaisie(d, s))); plusSaute(day, s); })) toast((s === 'col' ? 'Collation notée' : SLOTS_L[s] + ' noté') + suiteRepas(d));
};
/* Un repas noté aujourd'hui garde son heure : le délai avant le suivant part de là. S'il est pris après son heure limite, il est marqué « en retard ». */
const enRetardA = (d, s, h) => {                                         // d'après les repas d'avant seulement : le repas se juge sur sa propre heure limite
  const day = S.days[d] || {}, m = {}; SLOTS.slice(0, SLOTS.indexOf(s)).forEach(x => { if (day.meals && day.meals[x]) m[x] = day.meals[x]; });
  const er = etatRepas({ meals: m }, planJour(d), heuresDe(S.profile), h);
  return !!(er && er.slots[s] && er.slots[s].etat === 'retard');
};
const heureDeSaisie = (d, s) => {
  if (d !== TODAY || s === 'extra') return {};
  const meals = (S.days[d] || {}).meals || {}, h = nowMin();
  if (SLOTS.slice(SLOTS.indexOf(s) + 1).some(x => (meals[x] || []).length)) return {};          // noté après un repas plus tardif : son heure n'est pas connue, elle se complète à la main
  return !(meals[s] || []).length && enRetardA(d, s, h) ? { h, tard: true } : { h };
};
const plusSaute = (day, s) => { if (!day.saute || !day.saute[s]) return; day.saute = Object.assign({}, day.saute); delete day.saute[s]; if (!Object.keys(day.saute).length) delete day.saute; };
function suiteRepas(d) {
  const er = etatDuJour(d), e = er && er.prochain ? er.slots[er.prochain] : null; if (!e) return '';
  const quand = e.etat === 'attente' ? ' pas avant ' + hTexte(e.dispo) : ' vers ' + hTexte(e.vers);
  if (er.decale || er.hors) return '. Journée décalée : ' + NOMS_REPAS[e.s] + quand + '.';          // la suite complète reste affichée dans la page
  return e.etat === 'attente' ? '. ' + SLOTS_L[e.s] + ' :' + quand + '.' : '';
}
ACTIONS.sauter = el => { const d = el.dataset.d, s = el.dataset.s; if (mutate('days/' + d, day => { day.saute = Object.assign({}, day.saute); day.saute[s] = true; })) toast(SLOTS_L[s] + ' sauté'); };
ACTIONS['sauter-non'] = el => { const d = el.dataset.d, s = el.dataset.s; mutate('days/' + d, day => plusSaute(day, s)); };

/* Élément du journal : portion, retrait */
ACTIONS.item = el => openSheet('item', { d: el.dataset.d, s: el.dataset.s, i: el.dataset.i });
function itemCourant() { const day = SHEET && S.days[SHEET.d]; return day && day.meals && (day.meals[SHEET.s] || []).find(x => x.id === SHEET.i); }
/* Ingrédients d'un plat du carnet noté au journal : ceux gardés à la saisie ; pour une saisie plus ancienne, ceux du plan du jour,
   à condition que les valeurs notées soient bien celles de ce plan.
   Un ingrédient noté : [aliment, grammes] s'il vient de la recette, [aliment, grammes, 1] s'il a été ajouté, ou la fiche d'un aliment à soi. */
const ingDuCreneau = sl => sl.tous.filter(i => i.v || i.q > 0).map(i => (i.v ? Object.assign({}, i.v, { x: i.x }) : i.plus ? [i.f, +i.q.toFixed(1), 1] : [i.f, +i.q.toFixed(1)]));
const estAjout = i => !Array.isArray(i) || !!i[2];
function ingDeItem(it, d, s) {
  if (Array.isArray(it.ing) && it.ing.length) return { ing: it.ing, sans: it.sans || [] };
  if (!it.mid) return null;
  const sl = planJour(d).slots[s]; if (!sl || sl.id !== it.mid) return null;
  const ing = ingDuCreneau(sl), sans = sl.sans.filter(f => ing.some(v => !estAjout(v) && v[0] === f)), t = macrosItem(ing, sans);
  return Math.abs(t.k - it.k) <= 1.5 && Math.abs(t.p - it.p) <= 0.3 ? { ing, sans } : null;
}
/* Une ligne d'ingrédient à cocher. cle : l'aliment pour un ingrédient de la recette, « p » et son rang pour un ajout. */
const ligneIng = (c, cle, nom, coche, qte, note) => '<label class="check ing"><input type="checkbox" id="ing-' + cle + '" data-c="' + c + '" data-f="' + cle + '"' + (coche ? ' checked' : '') + '><span>' + esc(nom) + (note ? ' <small class="sub">' + note + '</small>' : '') + '</span><em class="num">' + (coche ? esc(qte) : 'retiré') + '</em></label>';
const boutonPlus = a => '<p style="margin-top:10px"><button class="link" data-a="' + a + '">Ajouter un ingrédient</button></p>';
SHEETS.item = () => {
  const it = itemCourant(); if (!it) return { t: 'Journal', h: '<p class="empty">Cet élément n’est plus dans le journal.</p>' };
  const x = it.x || 1, src = ingDeItem(it, SHEET.d, SHEET.s);
  let h = facts({ k: it.k * x, p: it.p * x, g: it.g * x, l: it.l * x }) + '<div class="f"><span class="flabel">Portion mangée</span><div class="chips">'
    + [0.5, 0.75, 1, 1.25, 1.5, 2].map(v => '<button class="chip" data-a="item-x" data-x="' + v + '" aria-pressed="' + (x === v) + '">' + fracText(v, 0.02).t + '</button>').join('') + '</div></div>';
  if (src) {
    let n = 0;
    h += '<h3 style="margin-top:16px">Dans ton assiette</h3><div class="rows">' + src.ing.map(i => (estAjout(i) ? ligneIng('item-plus', 'p' + (n++), nomIng(i), true, qteIng(i, x), 'ajouté') : ligneIng('item-ing', i[0], F[i[0]].n, !src.sans.includes(i[0]), qtyText(i[0], i[1] * x)))).join('') + '</div>'
      + boutonPlus('item-ajout') + '<p class="hint" style="margin-top:8px">Décoche ce que tu n’as pas mangé, ajoute ce que tu as mis en plus : les calories et les protéines se recalculent.</p>';
  }
  if (SHEET.s !== 'extra' && (typeof it.h === 'number' || SHEET.d === TODAY)) h += fld('item-h', 'Heure du repas', typeof it.h === 'number' ? hhmm(it.h) : '', { type: 'time', c: 'item-h' })
    + '<p class="hint">Le délai avant le repas suivant part de cette heure. Corrige-la si tu notes ton repas après coup.</p>';
  return { t: it.n, h, f: '<button class="btn line" data-a="item-del">Retirer du journal</button><button class="btn" data-a="close">Terminé</button>' };
};
CHANGES['item-h'] = el => {
  const { d, s, i } = SHEET, m = minDe(el.value), tard = m != null && d === TODAY && enRetardA(d, s, m);
  mutate('days/' + d, day => { const l = (day.meals || {})[s] || [], q = l.find(v => v.id === i); if (!q) return; if (m == null) delete q.h; else q.h = m; if (l[0] === q) { if (tard) q.tard = true; else delete q.tard; } });
};
/* Réécrit un repas noté d'après ses ingrédients. */
function majItem(d, s, i, ing, sans) {
  return mutate('days/' + d, day => {
    const q = ((day.meals || {})[s] || []).find(v => v.id === i); if (!q) return;
    const t = macrosItem(ing, sans);
    q.ing = JSON.parse(JSON.stringify(ing)); if (sans.length) q.sans = sans; else delete q.sans;
    q.k = Math.round(t.k); q.p = +t.p.toFixed(2); q.g = +t.g.toFixed(2); q.l = +t.l.toFixed(2);
  });
}
const VIDE = 'Garde au moins un ingrédient de la recette, ou retire le repas du journal.';
CHANGES['item-ing'] = el => {
  const { d, s, i } = SHEET, it = itemCourant(), src = it && ingDeItem(it, d, s), f = el.dataset.f; if (!src) return;
  const recette = src.ing.filter(v => !estAjout(v)).map(v => v[0]), garde = src.sans.filter(v => v !== f).concat(el.checked ? [] : [f]), sans = recette.filter(v => garde.includes(v));
  if (sans.length >= recette.length) { el.checked = true; return toast(VIDE); }
  majItem(d, s, i, src.ing, sans); renderSheet();
};
CHANGES['item-plus'] = el => {                               // décocher un ajout le retire de l'assiette
  const { d, s, i } = SHEET, it = itemCourant(), src = it && ingDeItem(it, d, s), n = +String(el.dataset.f).slice(1); if (!src) return;
  let k = -1; const ing = src.ing.filter(v => !estAjout(v) || ++k !== n);
  majItem(d, s, i, ing, src.sans); renderSheet();
};
ACTIONS['item-ajout'] = () => {
  const { d, s, i } = SHEET, it = itemCourant(), src = it && ingDeItem(it, d, s); if (!src) return;
  if (src.ing.filter(estAjout).length >= MAX_PLUS) return toast('Huit ajouts au plus par plat.');
  openSheet('ajout', { d, s, etape: 'liste', q: '', dest: { vue: 'item', d, s, i } });
};
ACTIONS['item-x'] = el => { const { d, s, i } = SHEET, x = +el.dataset.x; mutate('days/' + d, day => { const it = (day.meals[s] || []).find(q => q.id === i); if (it) it.x = x; }); renderSheet(); };
ACTIONS['item-del'] = () => { const { d, s, i } = SHEET; closeSheet(true); mutate('days/' + d, day => { day.meals[s] = (day.meals[s] || []).filter(q => q.id !== i); }); toast('Retiré du journal'); };

/* ---------- Ajouter un aliment, noter un écart ---------- */
const plat = platTexte;
ACTIONS.ajout = el => openSheet('ajout', { d: el.dataset.d, s: el.dataset.s, etape: 'liste', q: '' });
/* Sans rien taper : quelques aliments courants, pour montrer ce que la liste contient. */
const IDEES_PLAT = ['Gouda', 'Emmental', 'Fromage râpé', 'Mayonnaise', 'Ketchup', 'Beurre', 'Avocat', 'Jambon blanc', 'Œuf au plat', 'Huile d’olive'];
const IDEES = ['Œuf dur', 'Pain blanc', 'Banane', 'Yaourt nature', 'Pâtes cuites', 'Riz blanc cuit', 'Blanc de poulet cuit', 'Frites', 'Pizza', 'Sandwich garni', 'Hamburger', 'Cola'];
const kcalProt = (k, p) => nf(Math.round(k)) + ' kcal, ' + nf(Math.round(p)) + ' g de protéines';
const ligneAliment = f => ['f:' + f.id, f.n, (f.u1 ? qtyText(f.id, f.ug) : 'la pièce (' + grText(f.ug) + ')') + ' : ' + kcalProt(f.k * f.ug / 100, f.p * f.ug / 100) + (f.est ? ', estimation' : '')];
function resultats(q) {
  const mots = motsCles(q), k = mots.length > 0, out = [], plat1 = !!(SHEET && SHEET.dest);          // plat1 : on complète un plat, on ne note pas un repas
  const tri = (liste, nom, max) => (k ? liste.map(x => [noteRecherche(mots, nom(x)), x]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).map(x => x[1]) : liste).slice(0, max);
  const mes = tri((S.foods && S.foods.list) || [], f => f.n, k ? 12 : 6);
  if (mes.length) out.push(['Mes aliments', mes.map(f => ['c:' + f.id, f.n, (f.u ? f.u + ' : ' : '') + kcalProt(f.k, f.p)])]);
  let quotidien = false;
  const creer = '<p style="margin-top:14px"><button class="link" data-a="aliment" data-nom="' + esc(q.trim().slice(0, 80)) + '">' + (k ? 'Créer « ' + esc(q.trim().slice(0, 40)) + ' » dans mes aliments' : 'Créer un aliment à moi') + '</button></p>';
  if (k) {
    const pl = plat1 ? [] : tri(MEALS, m => m.n, 5), fo = chercherAliments(q, pl.length ? 14 : 30);
    if (fo.length) { out.push(['Aliments et plats', fo.map(ligneAliment)]); quotidien = fo.some(f => f.b); }
    if (pl.length) out.push(['Plats du carnet', pl.map(m => { const t = macrosRepas(m.id); return ['m:' + m.id, m.n, kcalProt(t.k, t.p)]; })]);
  } else {
    const idees = (plat1 ? IDEES_PLAT : IDEES).map(n => Object.values(F).find(f => f.b && f.n === n)).filter(Boolean);
    if (idees.length) { out.push(['Quelques idées', idees.map(ligneAliment)]); quotidien = true; }
  }
  if (plat1 && !out.length) return '<p class="empty">Rien ne correspond. Essaie un mot plus simple. Un aliment absent de la liste se crée dans « Mes aliments », depuis le journal.</p>';
  if (!out.length) return '<p class="empty">Rien ne correspond. Essaie un mot plus simple, ou note les calories toi-même' + (aiOk() ? ', ou fais estimer ton repas' : '') + '.</p>' + creer;
  return out.map(g => '<h3 style="margin-top:14px">' + g[0] + '</h3>' + g[1].map(r => '<button class="opt" data-a="ajout-sel" data-k="' + esc(r[0]) + '"><span class="row-m"><span class="row-t">' + esc(r[1]) + '</span><span class="sub num">' + esc(r[2]) + '</span></span>' + ic('plus') + '</button>').join('')).join('')
    + (plat1 ? '' : creer) + (quotidien ? '<p class="hint" style="margin-top:12px">' + (k ? '' : 'Tape quelques lettres : la liste compte ' + nf(Object.values(F).filter(f => !f.dbl).length) + ' aliments et plats. ') + 'Valeurs pour 100 g : table Ciqual 2025 de l’Anses. Les portions sont des repères : indique les grammes si tu connais le poids.</p>' : '');
}
function selection(k) {
  const t = k.slice(0, 1), id = k.slice(2);
  if (t === 'f') { const f = F[id]; return { type: 'f', id, n: f.n, pas: f.m === 'f' ? 0.25 : f.half ? 0.5 : 1 }; }
  if (t === 'm') { const m = MEAL[id], x = macrosRepas(id); return { type: 'x', n: m.n, k: x.k, p: x.p, g: x.g, l: x.l, mid: id }; }
  const c = ((S.foods && S.foods.list) || []).find(f => f.id === id); return c ? { type: 'x', n: c.n, k: c.k, p: c.p, g: c.g, l: c.l, cid: c.id, u: c.u || '' } : null;
}
const totalEst = res => res.filter(x => x.on).reduce((a, x) => { a.k += x.k; a.p += x.p * x.f; return a; }, { k: 0, p: 0 });
const totalEstTxt = res => { const t = totalEst(res); return nf(Math.round(t.k)) + ' kcal, ' + nf(Math.round(t.p)) + ' g de protéines'; };
SHEETS.ajout = s => {
  if (s.etape === 'portion') {
    const c = s.sel; let t, corps;
    if (c.type === 'f') {
      const f = F[c.id], q = s.g != null ? s.g : s.n * f.ug; t = { k: f.k * q / 100, p: f.p * q / 100, g: f.g * q / 100, l: f.l * q / 100 };
      corps = '<div class="kv"><span>Quantité</span><span class="step"><button class="ibtn" data-a="ajout-n" data-n="-1" aria-label="Moins">' + ic('minus') + '</button><b class="num" id="ajout-qte" style="min-width:150px">' + esc(s.g != null ? (f.liq ? clText(q) : grText(q)) : qtyText(c.id, q)) + '</b><button class="ibtn" data-a="ajout-n" data-n="1" aria-label="Plus">' + ic('plus') + '</button></span></div>'
        + fld('ajout-g', f.liq ? 'Ou une quantité précise (ml)' : 'Ou une quantité précise (g)', s.g != null ? fv(s.g) : '', { mode: 'decimal', i: 'ajout-g' });
    } else {
      const x = s.n; t = { k: c.k * x, p: c.p * x, g: c.g * x, l: c.l * x };
      corps = '<div class="f"><span class="flabel">Portion' + (c.u ? ' <small class="sub">1 = ' + esc(c.u) + '</small>' : '') + '</span><div class="chips">' + [0.5, 0.75, 1, 1.25, 1.5, 2].map(v => '<button class="chip" data-a="ajout-x" data-x="' + v + '" aria-pressed="' + (x === v) + '">' + fracText(v, 0.02).t + '</button>').join('') + '</div></div>';
    }
    return { t: c.n, back: 'ajout-retour', h: '<div id="ajout-facts">' + facts(t) + '</div>' + corps, f: '<button class="btn" data-a="ajout-ok">' + (s.dest ? 'Ajouter à ce plat' : 'Ajouter au journal') + '</button>' };
  }
  if (s.etape === 'libre') {
    const v = s.val || {};
    return { t: 'Noter les calories', back: 'ajout-retour', h: '<form data-f="ajout-libre" id="f-libre">' + fld('k', 'Énergie (kcal)', fv(v.k), { mode: 'decimal', ph: '650' }) + fld('n', 'Nom (facultatif)', v.n || '', { ph: 'Sandwich du midi' })
      + '<div class="grid3">' + fld('p', 'Protéines (g)', fv(v.p), { mode: 'decimal' }) + fld('g', 'Glucides (g)', fv(v.g), { mode: 'decimal' }) + fld('l', 'Lipides (g)', fv(v.l), { mode: 'decimal' }) + '</div>'
      + '<p class="hint">Seules les calories sont nécessaires. Les protéines, glucides et lipides se lisent sur l’emballage quand il y en a un.</p>'
      + '<label class="check"><input type="checkbox" id="garder" name="garder"><span>Garder dans mes aliments pour la prochaine fois</span></label></form>',
      f: '<button class="btn" form="f-libre">Ajouter au journal</button>' };
  }
  if (s.etape === 'ia') {
    const photo = s.url ? '<img class="photo" src="' + esc(s.url) + '" alt="Photo du repas à estimer">' : '';
    return { t: s.img ? 'Photo du repas' : 'Décrire le repas', back: 'ajout-retour', h: photo + '<form data-f="ajout-ia" id="f-ia"><div class="f"><label for="desc">' + (s.img ? 'Précision (facultatif)' : 'Qu’as-tu mangé ?') + '</label><textarea class="in" id="desc" name="desc" data-i="ajout-desc" placeholder="' + (s.img ? 'J’ai mangé la moitié de l’assiette, sans le pain' : 'Une assiette de spaghetti bolognaise au restaurant et une eau pétillante') + '">' + esc(s.desc || '') + '</textarea>'
      + '<span class="hint">Claude estime les calories, tu vérifies avant d’ajouter.' + (AUTONOME ? ' La photo part directement chez Anthropic avec ta clé API.' : '') + '</span></div></form>' + (s.msg ? '<p class="empty">' + esc(s.msg) + '</p>' : ''),
      f: (aiImg() ? '<label class="btn line filebtn">' + ic('camera', 's') + (s.img ? 'Changer' : 'Photo') + '<input type="file" accept="image/*" id="ajout-photo2" data-c="ajout-photo"' + (s.busy ? ' disabled' : '') + '></label>' : '') + '<button class="btn" form="f-ia"' + (s.busy ? ' disabled' : '') + '>' + (s.busy ? 'Estimation en cours…' : 'Estimer') + '</button>' };
  }
  if (s.etape === 'est') {
    const conf = { haute: 'Estimation assez sûre', moyenne: 'Estimation moyenne, à vérifier', faible: 'Estimation incertaine, à vérifier de près' }[s.conf] || 'Estimation à vérifier';
    return { t: 'Vérifie l’estimation', back: 'ajout-est-retour', h: (s.url ? '<img class="photo" src="' + esc(s.url) + '" alt="Photo du repas estimé" style="max-height:22vh">' : '')
      + '<p style="padding:8px 0 2px">' + pill(s.conf === 'haute' ? 'ok' : 'info', conf) + '</p>' + (s.rem ? '<p class="hint">' + esc(s.rem) + '</p>' : '')
      + '<div class="rows" style="margin-top:6px">' + s.res.map((x, i) => '<div class="est"><input type="checkbox" class="okc" id="est-on-' + i + '" data-c="est-on" data-n="' + i + '"' + (x.on ? ' checked' : '') + ' aria-label="Compter ' + esc(x.n) + '"><label for="est-on-' + i + '" class="row-m"><span class="row-t">' + esc(x.n) + '</span><span class="sub">' + esc(x.portion) + '</span></label><input class="nin" id="est-k-' + i + '" inputmode="numeric" value="' + Math.round(x.k) + '" data-i="est-k" data-n="' + i + '" aria-label="Calories de ' + esc(x.n) + '"></div>').join('') + '</div>'
      + '<div class="kv" style="border-top:3px solid var(--line);margin-top:4px"><b>Total</b><b class="num" id="est-total">' + totalEstTxt(s.res) + '</b></div><p class="hint">Corrige les calories d’une ligne ou décoche ce que tu n’as pas mangé. Une estimation sur photo peut s’écarter d’un quart de la réalité.</p>',
      f: '<button class="btn" data-a="est-ok">Ajouter au journal</button>' };
  }
  if (s.dest) return { t: 'Ajouter à ce plat', back: 'ajout-dest-retour', h: '<div class="f" style="margin-top:10px"><label for="ajout-q">Cherche l’aliment à ajouter</label><input class="in" id="ajout-q" data-i="ajout-q" value="' + esc(s.q) + '" placeholder="gouda, mayonnaise, avocat" autocomplete="off" autocapitalize="off" enterkeyhint="search"></div><div id="ajout-res">' + resultats(s.q) + '</div>' };
  const titre = { pdj: 'Ajouter au petit-déjeuner', dej: 'Ajouter au déjeuner', col: 'Ajouter à la collation', din: 'Ajouter au dîner', extra: 'Ajouter un extra' }[s.s];
  let rapide = '<div class="quick">';
  if (aiImg()) rapide += '<label class="btn filebtn">' + ic('camera') + 'Photo du repas<input type="file" accept="image/*" id="ajout-photo" data-c="ajout-photo"></label>';
  if (aiOk()) rapide += '<button class="btn line" data-a="ajout-etape" data-e="ia">' + ic('message-circle') + 'Décrire</button>';
  rapide += '<button class="btn line" data-a="ajout-etape" data-e="libre">' + ic('pencil') + 'Noter les calories</button></div>';
  if (aiImg()) rapide += '<p class="hint" style="margin-top:8px">En photo : ton plat, ou l’étiquette de l’emballage.</p>';
  return { t: titre, h: rapide + '<div class="f" style="margin-top:16px"><label for="ajout-q">Ou cherche un aliment, un plat</label><input class="in" id="ajout-q" data-i="ajout-q" value="' + esc(s.q) + '" placeholder="œuf, pain, frites, pizza" autocomplete="off" autocapitalize="off" enterkeyhint="search"></div><div id="ajout-res">' + resultats(s.q) + '</div>' };
};
INPUTS['ajout-q'] = el => { SHEET.q = el.value; $('#ajout-res').innerHTML = resultats(el.value); };
INPUTS['ajout-desc'] = el => { SHEET.desc = el.value; };
ACTIONS['ajout-sel'] = el => { const c = selection(el.dataset.k); if (!c) return; SHEET.sel = c; SHEET.n = 1; SHEET.g = null; SHEET.etape = 'portion'; renderSheet(); };
ACTIONS['ajout-retour'] = () => { if (SHEET.ctl) { try { SHEET.ctl.abort(); } catch (e) { /* rien */ } } if (SHEET.url) { try { URL.revokeObjectURL(SHEET.url); } catch (e) { /* rien */ } } Object.assign(SHEET, { etape: 'liste', msg: '', busy: false, img: null, url: null, res: null }); renderSheet(); };
ACTIONS['ajout-est-retour'] = () => { SHEET.etape = 'ia'; SHEET.msg = ''; renderSheet(); };
ACTIONS['ajout-etape'] = el => { SHEET.etape = el.dataset.e; SHEET.val = null; SHEET.msg = ''; renderSheet(); };
ACTIONS['ajout-n'] = el => { const c = SHEET.sel; SHEET.g = null; SHEET.n = Math.max(c.pas, +(SHEET.n + c.pas * +el.dataset.n).toFixed(2)); renderSheet(); };
ACTIONS['ajout-x'] = el => { SHEET.n = +el.dataset.x; renderSheet(); };
INPUTS['ajout-g'] = el => {
  const g = num(el.value), f = F[SHEET.sel.id]; SHEET.g = g && g > 0 ? Math.min(g, 3000) : null;
  const q = SHEET.g != null ? SHEET.g : SHEET.n * f.ug;
  $('#ajout-facts').innerHTML = facts({ k: f.k * q / 100, p: f.p * q / 100, g: f.g * q / 100, l: f.l * q / 100 });
  $('#ajout-qte').textContent = SHEET.g != null ? (f.liq ? clText(q) : grText(q)) : qtyText(f.id, q);
};
function ajouterAuJournal(items, message) {
  const { d, s } = SHEET, a = Array.isArray(items) ? items : [items]; closeSheet(true);
  if (mutate('days/' + d, day => { day.meals = day.meals || {}; const l = (day.meals[s] = day.meals[s] || []); for (const it of a) l.push(Object.assign({ id: newId(), x: 1 }, heureDeSaisie(d, s), it)); plusSaute(day, s); })) toast((message || 'Ajouté au journal') + suiteRepas(d));
}
/* Compléter un plat : l'aliment choisi rejoint la recette du jour, celle des menus ou le repas déjà noté, puis on y revient. */
function retourAuPlat(dest) { if (dest.vue === 'item') openSheet('item', { d: dest.d, s: dest.s, i: dest.i }); else openSheet('recette', { j: dest.j, s: dest.s, d: dest.d || null }); }
ACTIONS['ajout-dest-retour'] = () => retourAuPlat(SHEET.dest);
function ajouterAuPlat() {
  const sh = SHEET, c = sh.sel, dest = sh.dest; let e, fait;
  if (c.type === 'f') { const f = F[c.id], q = sh.g != null ? sh.g : sh.n * f.ug; e = [c.id, +q.toFixed(1)]; }
  else e = { n: c.n, k: Math.round(c.k), p: +c.p.toFixed(1), g: +c.g.toFixed(1), l: +c.l.toFixed(1), u: c.u || '', x: sh.n };
  if (dest.vue === 'item') {
    const day = S.days[dest.d], it = day && day.meals && (day.meals[dest.s] || []).find(v => v.id === dest.i), src = it && ingDeItem(it, dest.d, dest.s);
    fait = src && majItem(dest.d, dest.s, dest.i, src.ing.concat([Array.isArray(e) ? [e[0], e[1], 1] : e]), src.sans);
  } else { const s = { j: dest.j, s: dest.s, d: dest.d || null }, sl = creneauFeuille(s); fait = ecrireVersion(s, sl, sl.sans, sl.plus.concat([e])); }
  if (fait) toast('Ajouté à ce plat');
  retourAuPlat(dest);
}
ACTIONS['ajout-ok'] = () => {
  if (SHEET.dest) return ajouterAuPlat();
  const c = SHEET.sel;
  if (c.type === 'f') { const f = F[c.id], q = SHEET.g != null ? SHEET.g : SHEET.n * f.ug; const it = { n: f.n + ', ' + (SHEET.g != null ? (f.liq ? clText(q) : grText(q)) : qtyText(c.id, q)), k: Math.round(f.k * q / 100), p: +(f.p * q / 100).toFixed(1), g: +(f.g * q / 100).toFixed(1), l: +(f.l * q / 100).toFixed(1) }; return ajouterAuJournal(it); }
  const it = { n: c.n, k: Math.round(c.k), p: +c.p.toFixed(1), g: +c.g.toFixed(1), l: +c.l.toFixed(1), x: SHEET.n }; if (c.mid) it.mid = c.mid;
  ajouterAuJournal(it);
};
FORMS['ajout-libre'] = f => {
  const nom = f.n.value.trim().slice(0, 80), it = { n: nom || 'Repas hors plan', k: num(f.k.value), p: num(f.p.value) || 0, g: num(f.g.value) || 0, l: num(f.l.value) || 0 };
  if (it.k == null || it.k <= 0 || it.k > 5000) return toast('Indique les calories, en kcal.');
  it.k = Math.round(it.k);
  if (f.garder.checked && !nom) return toast('Donne un nom à cet aliment pour le garder.');
  if (f.garder.checked) mutate('foods', fo => { fo.list = (fo.list || []).filter(x => plat(x.n) !== plat(it.n)); fo.list.unshift(Object.assign({ id: newId() }, it)); fo.list = fo.list.slice(0, MAX_MES); }, { quiet: true });
  ajouterAuJournal(it);
};

/* ---------- Mes aliments : ceux qu'on crée soi-même, pour les retrouver dans la recherche. Les créer ne note rien au journal. ---------- */
const MAX_MES = 200;
const mesAliments = () => (S.foods && S.foods.list) || [];
ACTIONS.aliments = () => openSheet('aliments', {});
SHEETS.aliments = () => {
  const l = mesAliments();
  return { t: 'Mes aliments', h: '<p class="sub" style="padding:8px 0">Tes aliments à toi, avec leurs valeurs. Ils sortent en premier quand tu cherches. En ajouter un ici ne note rien au journal.</p>'
    + (l.length ? '<div class="rows">' + l.map(f => '<button class="opt" data-a="aliment" data-id="' + esc(f.id) + '" aria-label="Modifier ' + esc(f.n) + '"><span class="row-m"><span class="row-t">' + esc(f.n) + '</span><span class="sub num">' + esc((f.u ? f.u + ' : ' : '') + kcalProt(f.k, f.p)) + '</span></span>' + ic('pencil') + '</button>').join('') + '</div>'
      : '<p class="empty">Aucun pour l’instant. Ajoute par exemple ta barre, ton pain du boulanger ou un plat que tu fais souvent.</p>'),
    f: '<button class="btn" data-a="aliment">Ajouter un aliment</button>' };
};
/* Fiche d'un aliment à soi : nouveau ou à modifier. Ouverte depuis la recherche, elle y ramène ensuite. */
ACTIONS.aliment = el => openSheet('aliment', { id: el.dataset.id || null, nom: el.dataset.nom || '', vers: SHEET && SHEET.name === 'ajout' ? { d: SHEET.d, s: SHEET.s } : null });
function apresAliment(s, nom) { if (s.vers) openSheet('ajout', { d: s.vers.d, s: s.vers.s, etape: 'liste', q: nom || '' }); else openSheet('aliments', {}); }
SHEETS.aliment = s => {
  const f = s.id ? mesAliments().find(x => x.id === s.id) : null, v = f || { n: s.nom || '' };
  if (s.id && !f) return { t: 'Mes aliments', back: 'aliment-retour', h: '<p class="empty">Cet aliment n’est plus dans ta liste.</p>' };
  return { t: f ? 'Modifier l’aliment' : 'Nouvel aliment', back: 'aliment-retour', h: '<form data-f="aliment" id="f-aliment">' + fld('n', 'Nom', v.n || '', { ph: 'Barre protéinée au chocolat' })
    + fld('u', 'Pour quelle quantité (facultatif)', v.u || '', { ph: '1 barre, 1 pot, 100 g' }) + fld('k', 'Énergie (kcal)', fv(v.k), { mode: 'decimal', ph: '200' })
    + '<div class="grid3">' + fld('p', 'Protéines (g)', fv(v.p), { mode: 'decimal' }) + fld('g', 'Glucides (g)', fv(v.g), { mode: 'decimal' }) + fld('l', 'Lipides (g)', fv(v.l), { mode: 'decimal' }) + '</div>'
    + '<p class="hint">Recopie les valeurs de l’emballage, pour la quantité que tu manges d’habitude. Le nom et les calories suffisent.</p></form>',
    f: (f ? '<button class="btn line" data-a="aliment-del">Supprimer</button>' : '') + '<button class="btn" form="f-aliment">Enregistrer</button>' };
};
ACTIONS['aliment-retour'] = () => apresAliment(SHEET, SHEET.nom);
FORMS.aliment = f => {
  const s = SHEET, n = f.n.value.trim().slice(0, 80), k = num(f.k.value), u = f.u.value.trim().slice(0, 30);
  if (!n) return toast('Donne un nom à cet aliment.');
  if (k == null || k < 0 || k > 5000) return toast('Indique les calories, en kcal.');
  if (!s.id && mesAliments().length >= MAX_MES && !mesAliments().some(x => plat(x.n) === plat(n))) return toast('Ta liste est pleine (' + MAX_MES + ' aliments) : supprimes-en un d’abord.');
  const it = { n, k: Math.round(k), p: clamp(num(f.p.value) || 0, 0, 500), g: clamp(num(f.g.value) || 0, 0, 1000), l: clamp(num(f.l.value) || 0, 0, 500) }; if (u) it.u = u;
  if (!mutate('foods', fo => {
    const l = fo.list || [], i = s.id ? l.findIndex(x => x.id === s.id) : -1;
    if (i >= 0) { l[i] = Object.assign({ id: s.id }, it); fo.list = l; }
    else fo.list = [Object.assign({ id: newId() }, it)].concat(l.filter(x => plat(x.n) !== plat(n)));            // même nom : la nouvelle fiche remplace l'ancienne
  })) return;
  toast(s.id ? 'Aliment modifié' : 'Ajouté à tes aliments'); apresAliment(s, n);
};
ACTIONS['aliment-del'] = () => { const s = SHEET; if (!s.id || !mutate('foods', fo => { fo.list = (fo.list || []).filter(x => x.id !== s.id); })) return; toast('Aliment supprimé'); apresAliment(s, ''); };

/* Estimation par photo ou par description : Claude propose, la personne valide ligne par ligne. */
CHANGES['ajout-photo'] = async el => {
  const file = el.files && el.files[0]; el.value = ''; if (!file || !SHEET || SHEET.name !== 'ajout') return;
  const sh = SHEET; let img;
  try { img = await reduire(file, 1280); } catch (e) { if (SHEET === sh) { sh.etape = 'ia'; sh.msg = 'Cette image n’est pas lisible. Essaie une autre photo.'; renderSheet(); } return; }
  if (SHEET !== sh) return;
  if (sh.url) { try { URL.revokeObjectURL(sh.url); } catch (e) { /* rien */ } }
  sh.img = img; sh.url = URL.createObjectURL(img); sh.etape = 'ia'; sh.msg = ''; renderSheet();
};
const PROMPT_REPAS = 'Tu estimes les valeurs nutritionnelles d’un repas pour un journal alimentaire. '
  + 'S’il y a une photo, identifie chaque aliment ou plat visible et estime la quantité servie d’après la taille de l’assiette, des couverts et des contenants. Si la photo montre une étiquette nutritionnelle ou un emballage, relève les valeurs imprimées et applique-les à la quantité indiquée. '
  + 'Si la personne ajoute une description, elle prime sur ce que tu crois voir. Donne une estimation réaliste, ni basse ni haute, en comptant l’huile, le beurre, les sauces et les boissons sucrées visibles ou probables. Pour une quantité non précisée, prends une portion courante. '
  + 'Réponds avec un seul objet JSON, sans texte autour : {"plats":[{"nom":"libellé court en français","portion":"quantité estimée, par exemple 1 assiette (300 g)","kcal":nombre,"p":protéines en g,"g":glucides en g,"l":lipides en g}],"confiance":"haute, moyenne ou faible","remarque":"ce qui rend l’estimation incertaine, en une courte phrase, ou une chaîne vide"}. Huit plats au plus. Si rien ne correspond à de la nourriture, renvoie une liste "plats" vide et explique-le dans "remarque".';
FORMS['ajout-ia'] = async f => {
  const desc = f.desc.value.trim().slice(0, 600), sh = SHEET;
  if (!aiOk() || sh.busy) return;
  if (!desc && !sh.img) return toast('Ajoute une photo ou décris ton repas.');
  sh.desc = desc; sh.busy = true; sh.msg = ''; sh.ctl = new AbortController(); renderSheet();
  try {
    const r = await aiJson(PROMPT_REPAS + (desc ? '\n\nDescription de la personne : « ' + desc + ' »' : ''), { images: sh.img ? [sh.img] : null, signal: sh.ctl.signal });
    if (SHEET !== sh) return;
    const res = (r && Array.isArray(r.plats) ? r.plats : []).slice(0, 8).map(x => { const k = num(x && x.kcal); return k != null && k > 0 && k <= 5000 ? { n: String((x && x.nom) || 'Plat').slice(0, 60), portion: String((x && x.portion) || '').slice(0, 60), k: Math.round(k), k0: Math.round(k), p: clamp(num(x.p) || 0, 0, 400), g: clamp(num(x.g) || 0, 0, 800), l: clamp(num(x.l) || 0, 0, 400), f: 1, on: true } : null; }).filter(Boolean);
    sh.busy = false;
    if (!res.length) sh.msg = (r && r.remarque ? String(r.remarque).slice(0, 200) + ' ' : '') + 'Aucun aliment reconnu. Reprends la photo de plus près, ou note les calories toi-même.';
    else { sh.res = res; sh.conf = ['haute', 'moyenne', 'faible'].includes(r.confiance) ? r.confiance : 'moyenne'; sh.rem = String(r.remarque || '').slice(0, 200); sh.etape = 'est'; }
  } catch (e) { if (SHEET !== sh) return; sh.busy = false; sh.msg = aiErr(e) || 'Estimation interrompue.'; }
  renderSheet();
};
/* Corriger les calories d'une ligne garde ses proportions de protéines, glucides et lipides. */
INPUTS['est-k'] = el => { const x = SHEET.res[+el.dataset.n], k = num(el.value); if (!x) return; x.k = k != null && k >= 0 ? Math.min(Math.round(k), 5000) : 0; x.f = x.k0 ? x.k / x.k0 : 1; $('#est-total').textContent = totalEstTxt(SHEET.res); };
CHANGES['est-on'] = el => { const x = SHEET.res[+el.dataset.n]; if (!x) return; x.on = el.checked; $('#est-total').textContent = totalEstTxt(SHEET.res); };
ACTIONS['est-ok'] = () => {
  const a = SHEET.res.filter(x => x.on && x.k > 0).map(x => ({ n: x.n + (x.portion ? ', ' + x.portion : ''), k: x.k, p: +(x.p * x.f).toFixed(1), g: +(x.g * x.f).toFixed(1), l: +(x.l * x.f).toFixed(1), est: 1 }));
  if (!a.length) return toast('Garde au moins une ligne, avec ses calories.');
  ajouterAuJournal(a, a.length > 1 ? a.length + ' éléments ajoutés au journal' : 'Ajouté au journal');
};

/* ---------- Menus de la semaine ---------- */
function vMenus() {
  const j = UI.menuJour || jourKey(TODAY), day = buildDay(S.plan, j, 'repos', TG.repos), auj = jourKey(TODAY);
  const veille = idsDuJour(S.plan, JOURS[(JOURS.indexOf(j) + 6) % 7], 'repos').din;
  let h = '<div class="week" role="group" aria-label="Jour de la semaine">' + JOURS.map(x => '<button data-a="menu-jour" data-j="' + x + '" aria-pressed="' + (x === j) + '"' + (x === auj ? ' class="auj"' : '') + ' aria-label="' + JOURS_L[x] + (x === auj ? ', aujourd’hui' : '') + '">' + JOURS_L[x].slice(0, 3) + '</button>').join('') + '</div>';
  h += '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>' + JOURS_L[j] + '</h2></div>';
  h += '<p class="sub num">' + nf(Math.round(day.tot.k)) + ' kcal prévues pour une cible de ' + nf(day.cible) + '. Protéines ' + nf(Math.round(day.tot.p)) + ' g, glucides ' + nf(Math.round(day.tot.g)) + ' g, lipides ' + nf(Math.round(day.tot.l)) + ' g.</p><div class="rows" style="margin-top:6px">';
  for (const s of SLOTS) {
    const sl = day.slots[s];
    h += '<div class="row"><button class="plan-n" data-a="recette" data-j="' + j + '" data-s="' + s + '"><span class="sub">' + SLOTS_L[s] + (s === 'dej' && sl.id === veille ? ', reste de la veille' : '') + '</span><span class="row-t">' + esc(sl.meal.n) + '</span><span class="sub num">' + nf(Math.round(sl.tot.k)) + ' kcal, ' + nf(Math.round(sl.tot.p)) + ' g de protéines, ' + sl.meal.t + ' min' + (versionTexte(sl.sans, sl.tous) ? ', ' + esc(versionTexte(sl.sans, sl.tous)) : '') + '</span></button><button class="ibtn" data-a="swap" data-j="' + j + '" data-s="' + s + '" aria-label="Remplacer ce repas">' + ic('arrow-left-right') + '</button></div>';
  }
  h += '</div></section><div class="acts"><button class="btn line" data-a="sem-nouvelle">Tirer une nouvelle semaine</button>' + (S.plan && S.plan.sem ? '<button class="btn quiet" data-a="sem-type">Revenir à la semaine type</button>' : '') + '</div>';
  return h + '<p class="hint" style="margin-top:14px;max-width:62ch">Les féculents s’ajustent tout seuls à ta cible du jour, par crans simples : un quart de verre, une tranche, une demi-pomme de terre. Un verre, c’est un verre de cuisine de 20 cl.</p>';
}
ACTIONS['menu-jour'] = el => { UI.menuJour = el.dataset.j; render(); };
ACTIONS['sem-nouvelle'] = () => { if (mutate('plan', p => { p.sem = nouvelleSemaine(); })) toast('Nouvelle semaine de menus'); };
ACTIONS['sem-type'] = () => { if (mutate('plan', p => { delete p.sem; })) toast('Semaine type rétablie'); };

ACTIONS.recette = el => openSheet('recette', { j: el.dataset.j, s: el.dataset.s, d: el.dataset.d || null });
function creneauFeuille(s) { const day = s.d ? planJour(s.d) : buildDay(S.plan, s.j, 'repos', TG.repos); return day.slots[s.s]; }
const memesAliments = (a, b) => a.length === b.length && a.every(f => b.includes(f));
SHEETS.recette = s => {
  const sl = creneauFeuille(s), m = sl.meal, pareil = memesAliments(sl.sans, sl.hab) && JSON.stringify(sl.plus) === JSON.stringify(sl.habPlus); let np = 0;
  let h = '<p class="sub" style="padding-top:8px">' + SLOTS_L[s.s] + ' du ' + JOURS_L[s.j].toLowerCase() + ', ' + m.t + ' min</p><div class="tags">' + m.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join('') + '</div>' + facts(sl.tot);
  h += '<h3 style="margin-top:16px">Pour une personne</h3><div class="rows">' + sl.tous.map(i => (i.plus ? ligneIng('ing-plus', 'p' + (np++), nomIng(i), true, qteIng(i), 'ajouté')
    : ligneIng('ing', i.f, F[i.f].n, !i.off, i.q > 0 ? qtyText(i.f, i.q) : 'laissé de côté', i.lv && !i.off && Math.abs(i.q - i.base) > 1 ? (sl.aj ? 'adapté à ta journée' : 'ajusté à ta cible') : ''))).join('') + '</div>' + boutonPlus('ing-ajout');
  h += '<p class="hint" style="margin-top:8px">Décoche ce que tu ne manges pas, ajoute ce que tu mets en plus : les calories et les protéines se recalculent.</p>';
  if (s.d && !pareil) h += '<p class="hint">Vaut pour ce repas seulement. <button class="link" data-a="ing-tjs" style="padding:0">' + (sl.sans.length || sl.plus.length ? 'Toujours préparer ce plat comme ça' : 'Revenir pour de bon à la recette d’origine') + '</button></p>';
  else if (sl.hab.length || sl.habPlus.length) h += '<p class="hint">C’est ta version de ce plat : elle vaut chaque fois qu’il revient dans tes menus, et la liste de courses suit.</p>';
  if (m.st.length) h += '<p class="hint" style="margin-top:8px">Du placard : ' + esc(m.st.join(', ')) + '.</p>';
  h += '<h3 style="margin-top:18px">Préparation</h3><ol class="steps">' + m.steps.map(x => '<li>' + esc(x) + '</li>').join('') + '</ol>';
  if (m.tip) h += '<p class="hint" style="margin-top:12px;max-width:62ch">' + esc(m.tip) + '</p>';
  return { t: m.n, h, f: '<button class="btn line" data-a="swap" data-j="' + s.j + '" data-s="' + s.s + '">Remplacer</button>' + (s.d ? '<button class="btn" data-a="mange" data-d="' + s.d + '" data-s="' + s.s + '">Mangé</button>' : '<button class="btn" data-a="close">Fermer</button>') };
};
/* Retirer, remettre ou ajouter un ingrédient. Depuis le journal ou l'accueil : pour ce repas de ce jour. Depuis les menus : pour ce plat, chaque fois qu'il revient. */
const sansPlan = (p, id, set) => { p.sans = Object.assign({}, p.sans); if (set.length) p.sans[id] = set; else delete p.sans[id]; if (!Object.keys(p.sans).length) delete p.sans; };
const plusPlan = (p, id, plus) => { p.plus = Object.assign({}, p.plus); if (plus.length) p.plus[id] = plus; else delete p.plus[id]; if (!Object.keys(p.plus).length) delete p.plus; };
function ecrireVersion(s, sl, sans, plus) {
  const pareil = memesAliments(sans, sl.hab) && JSON.stringify(plus) === JSON.stringify(sl.habPlus);
  if (s.d) return mutate('days/' + s.d, day => { if (pareil) sansJourOte(day, s.s); else { day.sans = Object.assign({}, day.sans); day.sans[s.s] = Object.assign({ id: sl.id, f: sans }, plus.length ? { plus } : {}); } });
  return mutate('plan', p => { sansPlan(p, sl.id, sans); plusPlan(p, sl.id, plus); });
}
const sansJourOte = (day, s) => { if (!day.sans) return; day.sans = Object.assign({}, day.sans); delete day.sans[s]; if (!Object.keys(day.sans).length) delete day.sans; };
CHANGES.ing = el => {
  const s = SHEET; if (!s || s.name !== 'recette') return;
  const sl = creneauFeuille(s), f = el.dataset.f, garde = sl.sans.filter(v => v !== f).concat(el.checked ? [] : [f]), set = sl.tous.filter(i => !i.plus).map(i => i.f).filter(v => garde.includes(v));
  if (set.length >= sl.tous.filter(i => !i.plus).length) { el.checked = true; return toast('Garde au moins un ingrédient de la recette. Pour un autre repas, touche « Remplacer ».'); }
  ecrireVersion(s, sl, set, sl.plus); renderSheet();
};
CHANGES['ing-plus'] = el => {                                // décocher un ajout le retire du plat
  const s = SHEET; if (!s || s.name !== 'recette') return;
  const sl = creneauFeuille(s), n = +String(el.dataset.f).slice(1);
  ecrireVersion(s, sl, sl.sans, sl.plus.filter((_, k) => k !== n)); renderSheet();
};
ACTIONS['ing-ajout'] = () => {
  const s = SHEET, sl = creneauFeuille(s);
  if (sl.plus.length >= MAX_PLUS) return toast('Huit ajouts au plus par plat.');
  openSheet('ajout', { d: s.d, s: s.s, etape: 'liste', q: '', dest: { vue: 'recette', j: s.j, s: s.s, d: s.d || null } });
};
ACTIONS['ing-tjs'] = () => {
  const s = SHEET; if (!s || !s.d) return;
  const sl = creneauFeuille(s), set = sl.sans.slice(), plus = sl.plus.slice(), texte = versionTexte(set, sl.tous);
  if (!mutate('plan', p => { sansPlan(p, sl.id, set); plusPlan(p, sl.id, plus); })) return;
  mutate('days/' + s.d, day => sansJourOte(day, s.s));
  toast(texte ? 'Ce plat sera toujours préparé ' + texte : 'Recette d’origine rétablie');
  renderSheet();
};
ACTIONS.swap = el => openSheet('swap', { j: el.dataset.j, s: el.dataset.s, d: (SHEET && SHEET.d) || null });
SHEETS.swap = s => {
  const cur = idsDuJour(S.plan, s.j)[s.s];
  /* Ce que chaque plat pèserait ce jour-là, portions ajustées à sa cible : le chiffre affiché est celui qu'elle aura dans son menu. */
  const totSi = id => { const p = Object.assign({}, S.plan, { sem: Object.assign({}, S.plan && S.plan.sem) }); p.sem[s.j] = Object.assign({}, p.sem[s.j], { [s.s]: id }); return buildDay(p, s.j, 'repos', TG.repos).slots[s.s].tot; };
  return { t: 'Autres idées de ' + SLOTS_L[s.s].toLowerCase(), h: '<p class="sub" style="padding:8px 0">Pour le ' + JOURS_L[s.j].toLowerCase() + ', chaque semaine. Du plus proche au plus éloigné en énergie et en protéines.</p>'
    + alternatives(s.s, cur).map(a => { const t = totSi(a.m.id); return '<button class="opt" data-a="swap-set" data-id="' + a.m.id + '" aria-pressed="' + (a.m.id === cur) + '"><span class="row-m"><span class="row-t">' + esc(a.m.n) + '</span><span class="sub num">' + nf(Math.round(t.k)) + ' kcal, ' + nf(Math.round(t.p)) + ' g de protéines, ' + a.m.t + ' min</span></span></button>'; }).join('') };
};
ACTIONS['swap-set'] = el => {
  const j = SHEET.j, cle = SHEET.s, id = el.dataset.id;
  closeSheet(true);
  if (mutate('plan', p => { p.sem = p.sem || {}; p.sem[j] = Object.assign({}, p.sem[j]); p.sem[j][cle] = id; })) toast('Menu du ' + JOURS_L[j].toLowerCase() + ' mis à jour');
};

/* ---------- Liste de courses ---------- */
function vCourses() {
  const shop = (S.plan && S.plan.shop) || {}, ck = shop.ck || {}, extra = shop.extra || [], fam = Math.max(1, S.profile.famille || 1);
  const ray = courses(S.plan, S.profile, TG);
  const total = ray.reduce((a, r) => a + r.items.length, 0) + extra.length, fait = ray.reduce((a, r) => a + r.items.filter(i => ck[i.id]).length, 0) + extra.filter(e => e.ck).length;
  let h = '<section class="sec" style="margin-top:16px"><div class="sec-h"><h2>Courses de la semaine</h2><span class="sub num">' + fait + ' sur ' + total + '</span></div>';
  h += '<div class="kv" style="align-items:center"><span>Dîners cuisinés pour</span><span class="step"><button class="ibtn" data-a="fam" data-n="-1" aria-label="Une personne de moins">' + ic('minus') + '</button><b class="num">' + fam + '</b><button class="ibtn" data-a="fam" data-n="1" aria-label="Une personne de plus">' + ic('plus') + '</button></span></div>';
  h += '<p class="hint" style="max-width:62ch">Calculée d’après tes menus : tes portions pour sept jours, et les dîners multipliés par le nombre de personnes à table.</p></section>';
  for (const r of ray) h += '<section class="sec"><div class="sec-h"><h2>' + r.nom + '</h2></div><div class="rows">' + r.items.map(i => '<label class="check barre"><input type="checkbox" id="ck-' + esc(i.id.replace(/[^a-z0-9]/gi, '-')) + '" data-c="course" data-id="' + esc(i.id) + '"' + (ck[i.id] ? ' checked' : '') + '><span>' + esc(i.n) + '</span><em class="num">' + esc(i.q) + '</em></label>').join('') + '</div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Autres articles</h2></div><div class="rows">' + extra.map(e => '<label class="check barre"><input type="checkbox" id="cx-' + esc(e.id) + '" data-c="course-x" data-id="' + esc(e.id) + '"' + (e.ck ? ' checked' : '') + '><span>' + esc(e.n) + '</span><button class="ibtn" data-a="course-del" data-id="' + esc(e.id) + '" aria-label="Retirer ' + esc(e.n) + '">' + ic('x') + '</button></label>').join('')
    + '</div><form data-f="course-add" class="ask"><input class="in" name="n" id="course-n" placeholder="Ajouter un article" aria-label="Ajouter un article" autocomplete="off"><button class="btn">Ajouter</button></form></section>';
  return h + '<div class="acts"><button class="btn line" data-a="course-copie">Copier la liste</button><button class="btn quiet" data-a="course-raz">Tout décocher</button></div>';
}
ACTIONS.fam = el => mutate('profile', p => { p.famille = clamp((p.famille || 1) + +el.dataset.n, 1, 10); });
CHANGES.course = el => mutate('plan', p => { p.shop = p.shop || {}; p.shop.ck = Object.assign({}, p.shop.ck); if (el.checked) p.shop.ck[el.dataset.id] = true; else delete p.shop.ck[el.dataset.id]; }, { wait: true });
CHANGES['course-x'] = el => mutate('plan', p => { const e = ((p.shop || {}).extra || []).find(x => x.id === el.dataset.id); if (e) e.ck = el.checked; }, { wait: true });
ACTIONS['course-del'] = (el, ev) => { ev.preventDefault(); mutate('plan', p => { p.shop.extra = (p.shop.extra || []).filter(x => x.id !== el.dataset.id); }); };
FORMS['course-add'] = f => { const n = f.n.value.trim().slice(0, 60); if (!n) return; f.n.value = ''; f.n.blur(); mutate('plan', p => { p.shop = p.shop || {}; (p.shop.extra = p.shop.extra || []).push({ id: newId(), n, ck: false }); }); };
ACTIONS['course-raz'] = () => { if (mutate('plan', p => { p.shop = p.shop || {}; p.shop.ck = {}; (p.shop.extra || []).forEach(e => { e.ck = false; }); })) toast('Liste remise à zéro'); };
ACTIONS['course-copie'] = async () => {
  const shop = (S.plan && S.plan.shop) || {}, ck = shop.ck || {}, lignes = ['Courses, semaine du ' + fmtJ(mondayOf(TODAY))];
  for (const r of courses(S.plan, S.profile, TG)) { const it = r.items.filter(i => !ck[i.id]); if (!it.length) continue; lignes.push('', r.nom); for (const i of it) lignes.push('- ' + i.n + (i.q ? ' : ' + i.q : '')); }
  const ex = (shop.extra || []).filter(e => !e.ck); if (ex.length) { lignes.push('', 'Autres articles'); for (const e of ex) lignes.push('- ' + e.n); }
  const txt = lignes.join('\n');
  try { await navigator.clipboard.writeText(txt); toast('Liste copiée'); } catch (e) { openSheet('texte', { t: 'Liste de courses', txt }); }
};
SHEETS.texte = s => ({ t: s.t, h: '<p class="hint" style="padding:8px 0">La copie automatique n’est pas permise ici. Sélectionne le texte et copie-le.</p><textarea class="in" style="min-height:50vh" readonly>' + esc(s.txt) + '</textarea>' });

/* =====================================================================
   INTERFACE (3/4, première partie) : ce qui est à elle. Ambiances, scène, première ouverture, accueil, tournée, garde-robe, suivi, réglages.
   ===================================================================== */
const IMG = 'img/';
const ETOILE = '<svg class="etoile" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.4l-6.1 3.4 1.4-6.8L2.2 9.3l6.9-.8z"/></svg>';
const ECLATS = '<svg class="eclats" viewBox="0 0 34 30" aria-hidden="true"><polygon points="12,2 14.6,9.4 22,12 14.6,14.6 12,22 9.4,14.6 2,12 9.4,9.4"/><polygon points="26,14 27.6,18.4 32,20 27.6,21.6 26,26 24.4,21.6 20,20 24.4,18.4"/></svg>';

/* ---------- Ambiances ----------
   Six habillages au choix. Chacun a sa version des décors : [identifiant, nom, teinte des décors, couleur de fond (pour la barre du téléphone)]. */
const AMBIANCES = [['a', 'Nuit de concert', 'nuit', '#160f26'], ['b', 'Projecteurs', 'clair', '#5a31c4'], ['c', 'Lilas', 'clair', '#efe2ff'], ['d', 'Soleil', 'soleil', '#ffdc66'], ['e', 'Rose poudré', 'rose', '#ffe3ea'], ['f', 'Lagon', 'lagon', '#d5f3ee']];
function ambiance() { const a = (S.profile && S.profile.amb) || LS.get('tz1:amb') || 'b'; return AMBIANCES.find(x => x[0] === a) || AMBIANCES[1]; }
function appliquerAmbiance() {
  const a = ambiance(), r = document.documentElement; if (r.dataset.amb === a[0]) return;
  r.dataset.amb = a[0];
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', a[3]);
}
ACTIONS.amb = el => {
  const a = el.dataset.v; if (!AMBIANCES.some(x => x[0] === a)) return;
  LS.set('tz1:amb', a); if (S.profile) S.profile.amb = a;
  appliquerAmbiance();
  for (const b of $$('.amb')) b.setAttribute('aria-pressed', b.dataset.v === a);          // sur place : rien de ce qui est en cours de saisie n'est redessiné
  if (S.profile && mutate('profile', p => { p.amb = a; }, { quiet: true })) scheduleRender();
};
const choixAmbiance = () => '<div class="ambs" role="group" aria-label="Ambiance">' + AMBIANCES.map(a => '<button type="button" class="amb amb-' + a[0] + '" data-a="amb" data-v="' + a[0] + '" aria-pressed="' + (ambiance()[0] === a[0]) + '"><i></i><span>' + a[1] + '</span></button>').join('') + '</div>';

/* ---------- La scène ----------
   Le décor de la salle, l'avatar et sa tenue, puis le public au premier plan. Taille et place de l'avatar par salle, en % de la hauteur de la scène. */
const PLACE = { cave: [71.2, 6.8], cafe: [68, 9.2], theatre: [64, 10], festival: [60.8, 10.4], salle: [57.6, 10.8], arene: [53.6, 10.4], vegas: [57.6, 10.8] };
const DECOR_L = { cave: 'Ta cave : des briques, une ampoule, un vieux tapis et un micro', cafe: 'Le café-concert : guirlandes, néon et petite scène en bois', theatre: 'Le petit théâtre : rideaux, rampe de lumières et premiers rangs',
  festival: 'Le festival d’été : scène en plein air, ciel étoilé et foule', salle: 'La grande salle : projecteurs, écrans et ton nom en lumières', arene: 'L’arène : des gradins à perte de vue et des milliers de lumières', vegas: 'Las Vegas : escalier illuminé, feux d’artifice et ton nom en grand' };
function avatarHtml(t) {
  let h = '<img src="' + IMG + 'avatar.webp" alt="">';
  for (const fam of ['bas', 'pieds', 'haut']) if (t[fam] !== GARDE[fam][0][0]) h += '<img src="' + IMG + 'tenue-' + fam + '-' + t[fam] + '.webp" alt="">';
  return h;
}
function sceneHtml(salle, o) {
  o = o || {}; const v = ambiance()[2], p = PLACE[salle];
  return '<div class="scene' + (o.voile ? ' voile' : '') + '" role="img" aria-label="' + esc(DECOR_L[salle]) + '"><img class="fond" src="' + IMG + 'decor-' + v + '-' + salle + '-fond.webp" alt="">'
    + (o.vide ? '' : '<span class="av" style="height:' + p[0] + '%;bottom:' + p[1] + '%">' + avatarHtml(o.tenue || tenue(S.scene)) + '</span>')
    + (salle !== 'cave' ? '<img class="public" src="' + IMG + 'decor-' + v + '-' + salle + '-public.webp" alt="">' : '') + '</div>';
}
const nomCourt = n => cap(n.replace(/^(Le |La |L’|Ma )/, ''));

/* Une nouvelle salle s'annonce une fois, par sa scène ; rien au chargement, rien si le total baisse. */
let PASSAGE = null;
function suiviTour() {
  if (!TOUR) return;
  const k = 'tz1:sallevue:' + Sync.key, vu = LS.get(k);
  if (vu == null || TOUR.idx < vu) { LS.set(k, TOUR.idx); return; }
  if (TOUR.idx > vu) { LS.set(k, TOUR.idx); PASSAGE = { de: vu, a: TOUR.idx }; }
  /* Les disques gagnés sont datés une fois pour toutes. */
  const neufs = disques(S, TODAY, TOUR).filter(d => d.nouveau);
  if (neufs.length && canWrite()) {
    mutate('scene', s => { s.d = Object.assign({}, s.d); for (const d of neufs) s.d[d.id] = TODAY; }, { quiet: true });
    toast('Nouveau disque : ' + neufs[neufs.length - 1].nom);
  }
}
function suiviSeries() {
  if (!SERIES) return;
  const k = 'tz1:serievu:' + Sync.key, vu = LS.get(k), a = [SERIES.eau.n, SERIES.crea.n];
  if (!Array.isArray(vu)) { LS.set(k, a); return; }
  if (a[0] > vu[0] && a[0] > 1) toast('Série d’eau : ' + a[0] + ' jours de suite');
  if (a[1] > vu[1]) toast(a[1] === 1 ? 'Tes deux séances de création sont faites' : 'Création : ' + a[1] + ' semaines de suite');
  if (a[0] !== vu[0] || a[1] !== vu[1]) LS.set(k, a);
}
function feterSalle() {
  if (!PASSAGE || SHEET || !TOUR) return;
  if (retourEnCours) { setTimeout(feterSalle, 120); return; }
  const n = PASSAGE; PASSAGE = null;
  clearTimeout(toastT); $('#toast').classList.remove('on');
  openSheet('passage', n);
  try { if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive && !matchMedia('(prefers-reduced-motion: reduce)').matches) navigator.vibrate([25, 150, 25, 150, 25, 325, 160]); } catch (e) { /* pas de vibreur */ }
}
SHEETS.passage = sh => {
  const s = SALLES[sh.a] || SALLES[0], suiv = SALLES[sh.a + 1];
  return { t: 'Nouvelle salle', h: '<div class="passage">' + sceneHtml(s[0]) + '<p class="passage-k">Tu changes de salle</p><h3 class="passage-t">' + esc(s[1]) + '</h3>'
    + '<p class="passage-p num">' + (suiv ? 'Ta régularité t’a menée jusqu’ici. Prochaine salle : ' + esc(nomCourt(suiv[1])) + ', à ' + nf(suiv[2]) + ' applaudissements.' : 'La plus belle scène de la tournée. Elle est à toi.') + '</p></div>',
    f: '<button class="btn" data-a="close">Continuer</button>' };
};

/* =====================================================================
   Première ouverture
   ===================================================================== */
const BUTS = [['perdre', 'Je veux perdre du poids', 'L’appli calcule un repère de calories doux, jamais en dessous de ce dont ton corps a besoin.'],
  ['stable', 'Je veux rester stable', 'Un repère de calories pour garder ton poids, sans objectif à atteindre.'],
  ['aucun', 'Je ne veux pas parler de poids', 'Aucune pesée, aucun chiffre à donner. Tes menus suivent le repère courant des étiquettes.']];
const butsHtml = (nom, cur, sansAucun) => '<div class="buts" role="radiogroup" aria-label="Côté poids">' + BUTS.filter(b => !sansAucun || b[0] !== 'aucun').map(b => '<label class="but"><input type="radio" name="' + nom + '" value="' + b[0] + '" data-c="but-choix"' + (cur === b[0] ? ' checked' : '') + '><span><b>' + b[1] + '</b><small>' + b[2] + '</small></span></label>').join('') + '</div>';
const mesuresHtml = (but, p, poids) => '<div id="bv-mesures"' + (but && but !== 'aucun' ? '' : ' hidden') + '><div class="grid2">' + fld('naissance', 'Année de naissance', (p && p.naissance) || '', { mode: 'numeric' }) + fld('taille', 'Taille (cm)', (p && p.taille) || '', { mode: 'numeric' }) + '</div>'
  + '<div class="grid2">' + fld('poids', 'Poids actuel (kg)', poids || '', { mode: 'decimal' }) + '<div id="bv-obj"' + (but === 'perdre' ? '' : ' hidden') + '>' + fld('obj', 'Poids visé (facultatif)', fv(p && p.obj && p.obj.poids), { mode: 'decimal' }) + '</div></div>'
  + sel('activite', 'Au quotidien', (p && p.activite) || 'debout', Object.keys(ACTIVITES).map(k => [k, ACTIVITES[k][1]]))
  + '<p class="hint" style="max-width:60ch">Ces chiffres servent à calculer ton repère de calories. Ils restent sur ce téléphone, et tu peux les changer ou les retirer quand tu veux.</p></div>';
CHANGES['but-choix'] = el => { const m = $('#bv-mesures'), o = $('#bv-obj'); if (m) m.hidden = el.value === 'aucun'; if (o) o.hidden = el.value !== 'perdre'; };
function lireMesures(f, but) {
  if (but === 'aucun') return {};
  const v = { naissance: num(f.naissance.value), taille: num(f.taille.value), poids: num(f.poids.value), obj: but === 'perdre' ? num(f.obj.value) : null, activite: ACTIVITES[f.activite.value] ? f.activite.value : 'debout' }, an = new Date().getFullYear();
  if (!v.naissance || v.naissance < an - 100 || v.naissance > an - 14) return toast('Indique une année de naissance valide.');
  if (!v.taille || v.taille < 120 || v.taille > 230) return toast('Indique ta taille en centimètres.');
  if (!v.poids || v.poids < 35 || v.poids > 300) return toast('Indique ton poids en kilos.');
  if (v.obj != null && (v.obj < 35 || v.obj > 300 || v.obj >= v.poids)) return toast('Le poids visé doit être plus bas que ton poids actuel. Laisse la case vide si tu préfères.');
  if (v.obj != null && v.obj / Math.pow(v.taille / 100, 2) < 18.5) return toast('Ce poids visé correspond à un IMC sous 18,5. Choisis un objectif plus haut, ou parles-en à un médecin.');
  return v;
}
const NOM_DE_SCENE = 'Tizi Ana';          // le nom que l'appli emploie d'office : l'accueil ne le demande pas (il reste modifiable dans les réglages)
function viewBienvenue() {
  return '<section class="welcome"><div class="salut"><h2>Bienvenue' + ECLATS + '</h2></div><p style="max-width:60ch">Ton appli à toi : tes repas, tes tâches, tes chansons, et une tournée qui avance avec ta régularité. Tout ce que tu notes reste sur ce téléphone.</p>'
    + '<form data-f="bienvenue">'
    + '<h3 style="margin-top:22px">Et côté poids ?</h3><p class="hint" style="margin:4px 0 10px">C’est toi qui décides, et tu pourras changer d’avis dans les réglages. Ta tournée avance de la même façon dans les trois cas.</p>' + butsHtml('but', '') + mesuresHtml('', null, '')
    + '<h3 style="margin-top:22px">À quelles heures manges-tu d’habitude ?</h3><div class="grid2">' + SLOTS.map(s => fld('h-' + s, SLOTS_L[s], hhmm(HEURES_DEF.h[s]), { type: 'time' })).join('') + '</div>'
    + fld('coucher', 'Vers quelle heure te couches-tu en général ?', hhmm(HEURES_DEF.coucher), { type: 'time' })
    + '<p class="hint" style="max-width:60ch">Ces repères servent à espacer tes repas. Rien n’est bloqué : un repas en retard se note quand même.</p>'
    + '<h3 style="margin-top:22px">Ton ambiance</h3><p class="hint" style="margin:4px 0 10px">Elle se change à tout moment dans les réglages.</p>' + choixAmbiance()
    + '<button class="btn wide" style="margin-top:22px">C’est parti</button></form>'
    + '<p class="hint" style="margin-top:22px">Tu as déjà une sauvegarde de l’appli ?</p><div class="acts" style="margin-top:8px"><button class="btn line" data-a="importer">Importer une sauvegarde</button></div></section>';
}
FORMS.bienvenue = f => {
  const but = f.but.value; if (!BUTS.some(b => b[0] === but)) return toast('Choisis ce qui te convient côté poids.');
  const v = lireMesures(f, but); if (!v) return;
  const heures = { on: true, h: {}, coucher: minDe(f.coucher.value), ecart: HEURES_DEF.ecart };
  for (const s of SLOTS) { const m = minDe(f['h-' + s].value); heures.h[s] = m == null ? HEURES_DEF.h[s] : m; }
  if (heures.coucher == null) heures.coucher = HEURES_DEF.coucher;
  if (SLOTS.some((s, i) => i && heures.h[s] <= heures.h[SLOTS[i - 1]])) return toast('Indique tes heures de repas dans l’ordre de la journée.');
  if (!canWrite()) return toast('Tes données se chargent. Réessaie dans un instant.');
  if (v.poids) mutate('body', b => { b.m = b.m || {}; b.m[TODAY] = { p: v.poids }; }, { quiet: true });
  const prof = { v: 1, prenom: NOM_DE_SCENE, sexe: 'f', but, activite: v.activite || 'debout', rythme: 'doux', adj: 0, obj: { poids: v.obj || null }, eau: 2000, famille: 1, depart: TODAY, heures, amb: ambiance()[0] };
  if (v.naissance) { prof.naissance = Math.round(v.naissance); prof.taille = Math.round(v.taille); }
  LS.set('tz1:sallevue:' + Sync.key, 0); UI.top = true;
  mutate('profile', p => Object.assign(p, prof));
};

/* =====================================================================
   Accueil
   ===================================================================== */
const repasNotes = day => { let n = 0; for (const s of SLOTS) if (day && day.meals && (day.meals[s] || []).length) n++; return n; };
function rappelsAvis() {
  if (!AUTONOME) return '';
  const c = RAPPELS.conf(); if (!c || !c.change) return '';
  return '<p class="hint" id="rappels-avis" style="margin-top:14px">' + (c.e ? 'Le code des rappels a changé : ' : 'Les rappels ne passent plus sur ce téléphone : ')
    + '<button class="link" data-a="reglages" style="padding:0">' + (c.e ? 'recopie-le depuis les réglages' : 'réactive-les dans les réglages') + '</button>.</p>';
}
function carteScene() {
  const t = TOUR;
  return '<section class="scene-c">' + sceneHtml(t.salle) + '<span class="pastille num">Salle ' + (t.idx + 1) + ' sur ' + SALLES.length + '</span><div class="scene-b"><div class="scene-t"><div><h3>' + esc(t.nom) + '</h3><p class="sub">Ta salle du moment</p></div>'
    + '<button class="btn sm" data-a="go" data-tab="moi" data-sub="tournee">Ma tournée' + ic('chevron-right', 's') + '</button></div>'
    + '<span class="meter" style="--v:' + t.pct.toFixed(1) + '" role="img" aria-label="' + (t.suivant ? Math.round(t.pct) + ' % du chemin vers la salle suivante' : 'Dernière salle atteinte') + '"><i></i></span>'
    + '<div class="scene-l"><b class="num">' + nf(t.total) + ' ' + (t.total > 1 ? 'applaudissements' : 'applaudissement') + '</b><span class="sub num">' + (t.suivant ? esc(nomCourt(t.suivant.nom)) + ' dans ' + nf(t.suivant.manque) : t.bis ? pl(t.bis, 'soir', 'soirs') + ' à guichets fermés' : 'Tu es tout en haut de l’affiche') + '</span></div></div></section>';
}
/* L'eau sur l'accueil : des verres à toucher, comme dans le journal. Toucher un verre remplit jusqu'à lui ; toucher le dernier verre plein le retire. */
function eauAccueil(d, day, cj, se) {
  const ml = (day && day.eau) || 0, n = Math.round(cj.eau / 250), verres = Math.floor(ml / 250);
  let h = '<div class="tuile large eau"><div class="tete"><span>' + ic('droplet') + 'Eau</span><b class="num">' + pl(verres, 'verre', 'verres') + ' sur ' + n + '</b></div><div class="glasses" role="group" aria-label="Verres d’eau de 25 cl">';
  for (let i = 1; i <= n; i++) h += '<button class="glass" data-a="eau" data-d="' + d + '" data-n="' + i + '" aria-pressed="' + (ml >= i * 250) + '" aria-label="' + i + ' verre' + (i > 1 ? 's' : '') + '"></button>';
  return h + '</div><small class="num">' + (se.auj ? (se.n > 1 ? 'Cible atteinte, ' + se.n + ' jours de suite' : 'Cible atteinte') : verres ? 'Touche le dernier verre plein pour le retirer' : se.n ? 'Série de ' + pl(se.n, 'jour', 'jours') + ' en jeu' : 'Touche un verre pour le remplir') + '</small></div>';
}
VIEWS.accueil = () => {
  const d = TODAY, p = S.profile, day = S.days[d], cj = cibleJour(TG), tot = totalJour(day), reste = Math.round(cj.k - tot.k), rn = repasNotes(day);
  const sc = SERIES.crea;
  const rt = rangerTaches((S.taches && S.taches.l) || [], d), tf = rt.auj.filter(t => tacheFaite(t, d)).length, afaire = rt.auj.filter(t => !tacheFaite(t, d));
  let h = '<div class="salut"><p>' + cap(fmtLong(d)) + '</p><h2>Bonjour' + (p.prenom ? ' ' + esc(p.prenom) : '') + ECLATS + '</h2></div>' + carteScene();

  h += '<section class="sec" style="margin-top:22px"><div class="sec-h"><h2>Aujourd’hui</h2><button class="link num" data-a="semaine">' + TOUR.semaine.pts + ' sur 100 cette semaine</button></div><div class="tuiles">' + eauAccueil(d, day, cj, SERIES.eau)
    + '<button class="tuile" data-a="go" data-tab="repas" data-sub="journal"><span>' + ic('utensils') + 'Repas</span><b class="num">' + (rn ? pl(rn, 'repas noté', 'repas notés') : 'Rien de noté') + '</b><small class="num">' + (reste >= 0 ? 'Reste ' + nf(reste) + ' kcal' : nf(-reste) + ' kcal au-dessus du repère') + '</small></button>'
    + '<button class="tuile" data-a="go" data-tab="taches"><span>' + ic('list-checks') + 'Tâches</span><b class="num">' + (rt.auj.length ? tf + ' sur ' + rt.auj.length + (tf > 1 ? ' faites' : ' faite') : 'Rien de prévu') + '</b><small>' + esc(afaire.length ? afaire[0].t : rt.auj.length ? 'Tout est barré' : 'Ajoute ta première tâche') + '</small></button>'
    + '<button class="tuile large" data-a="go" data-tab="chansons"><span>' + ic('music') + 'Mes chansons</span><b class="num">' + pl(sc.faites, 'séance', 'séances') + ' sur ' + sc.prevues + '</b><small>' + (sc.n > 1 ? sc.n + ' semaines de suite' : 'Cette semaine') + '</small></button></div></section>';

  /* À suivre : le prochain repas prévu */
  const pj = planJour(d), meals = (day && day.meals) || {};
  const hh = new Date().getHours() + new Date().getMinutes() / 60, rang = hh < 10.5 ? 0 : hh < 15 ? 1 : hh < 18.5 ? 2 : 3, er = etatDuJour(d);
  const prochain = er ? er.prochain : SLOTS.slice(rang).concat(SLOTS.slice(0, rang)).find(s => !(meals[s] && meals[s].length));          // avec des horaires : le repas du moment ; sans : celui de la tranche de la journée
  const eq = er && prochain ? er.slots[prochain] : null, toutNote = SLOTS.every(s => (meals[s] && meals[s].length) || !pj.slots[s]);
  h += '<section class="sec"><div class="sec-h"><h2>À suivre</h2><button class="link" data-a="go" data-tab="repas" data-sub="journal">Ouvrir le journal</button></div>' + decaleNote(er) + '<div class="rows">';
  if (prochain && pj.slots[prochain]) {
    const sl = pj.slots[prochain];
    h += '<div class="plan"><button class="plan-n" data-a="recette" data-j="' + jourKey(d) + '" data-s="' + prochain + '" data-d="' + d + '"><span class="sub">' + SLOTS_L[prochain] + ' prévu' + (sl.aj ? ', portions adaptées' : '') + (versionTexte(sl.sans, sl.tous) ? ', ' + esc(versionTexte(sl.sans, sl.tous)) : '') + '</span><span class="row-t">' + esc(sl.meal.n) + '</span><span class="sub num">' + nf(Math.round(sl.tot.k)) + ' kcal, ' + sl.meal.t + ' min</span>' + quandLigne(eq) + '</button><button class="btn sm" data-a="mange" data-d="' + d + '" data-s="' + prochain + '">Mangé</button></div>'
      + '<div class="plan"><div class="row-m"><span class="sub">Tu as mangé autre chose ? ' + (aiImg() ? 'Photo, étiquette ou calories.' : 'Note-le en quelques secondes.') + '</span></div><button class="btn sm line" data-a="ajout" data-d="' + d + '" data-s="' + prochain + '">' + ic(aiImg() ? 'camera' : 'pencil', 's') + 'Noter autre chose</button></div>'
      + (eq && eq.etat === 'retard' && !eq.din ? '<div class="plan"><div class="row-m"><span class="sub">Tu ne le prendras pas ? Les repas suivants gardent leurs horaires.</span></div><button class="btn sm line" data-a="sauter" data-d="' + d + '" data-s="' + prochain + '">Sauter</button></div>' : '');
  } else h += '<div class="row"><div class="row-m"><span class="row-t">' + (toutNote ? 'Les quatre repas du jour sont notés' : 'Plus de repas à venir aujourd’hui') + '</span><span class="sub">Ajoute un extra depuis le journal si besoin.</span></div></div>';
  h += '</div></section>';

  if (afaire.length) h += '<section class="sec"><div class="sec-h"><h2>À faire aujourd’hui</h2><button class="link" data-a="go" data-tab="taches">Tout voir</button></div>' + afaire.slice(0, 3).map(t => tacheHtml(t)).join('') + '</section>';
  return h + rappelsAvis();
};

/* ---------- Cette semaine : d'où viennent les applaudissements ---------- */
function ligneSemaine(label, val, sur, txt, pts) {
  return '<div class="mrow"><div class="mrow-h"><span>' + label + '</span><span class="num">' + txt + '<b class="gain">+' + pts + '</b></span></div><span class="meter" style="--v:' + (sur ? clamp(val / sur * 100, 0, 100) : 0).toFixed(1) + '" role="img" aria-label="' + label + ' : ' + txt + '"><i></i></span></div>';
}
function semaineHtml() {
  const s = TOUR.semaine, suivi = S.profile.but !== 'aucun';
  return '<div class="mlist">' + ligneSemaine('Repas notés', s.j, 7, pl(s.j, 'jour', 'jours') + ' sur 7', Math.min(7, s.j) * 6) + ligneSemaine('Une tâche barrée', s.t, 7, pl(s.t, 'jour', 'jours') + ' sur 7', Math.min(7, s.t) * 2)
    + ligneSemaine('Cible d’eau atteinte', s.e, 7, pl(s.e, 'jour', 'jours') + ' sur 7', Math.min(7, s.e) * 2) + ligneSemaine('Séances de création', s.c, SEANCES_CREA, Math.min(s.c, SEANCES_CREA) + ' sur ' + SEANCES_CREA, Math.min(SEANCES_CREA, s.c) * 10)
    + (suivi ? ligneSemaine('Pesée de la semaine', s.p, 1, s.p ? 'faite' : 'à faire', s.p ? 10 : 0) : ligneSemaine('Cinq jours de repas notés', Math.min(s.j, 5), 5, s.p ? 'c’est fait' : 'encore ' + pl(5 - Math.min(5, s.j), 'jour', 'jours'), s.p ? 10 : 0)) + '</div>';
}
const REGLES = () => '<p style="max-width:62ch">Chaque semaine rapporte jusqu’à 100 applaudissements : 6 par jour où tu notes au moins deux repas, 2 par jour où tu barres une tâche, 2 par jour où tu bois assez, 10 par séance de création (deux au plus), et 10 pour '
  + (S.profile.but !== 'aucun' ? 'ta pesée de la semaine.' : 'cinq jours de repas notés.') + '</p><p style="margin-top:8px;max-width:62ch">Ils récompensent ta régularité, jamais la balance : un écart noté compte autant qu’un repas du plan, et manger moins ne rapporte rien. Chaque applaudissement te donne aussi une étoile pour ta garde-robe.</p>';
ACTIONS.semaine = () => openSheet('semaine');
SHEETS.semaine = () => ({ t: 'Cette semaine', h: '<p style="padding:8px 0 4px"><b class="big num">' + TOUR.semaine.pts + '</b> applaudissements sur 100</p>' + semaineHtml() + '<h3 style="margin-top:22px">Comment ça marche</h3><div style="margin-top:6px">' + REGLES() + '</div>', f: '<button class="btn" data-a="close">Fermer</button>' });

/* =====================================================================
   Moi : la tournée, la garde-robe, le suivi
   ===================================================================== */
VIEWS.moi = () => seg('moi', [['tournee', 'Tournée'], ['garde', 'Garde-robe'], ['suivi', 'Suivi']]) + ({ tournee: vTournee, garde: vGarde, suivi: vSuivi }[UI.moi] || vTournee)();
ACTIONS.garde = () => { UI.moi = 'garde'; go('moi'); };

const DE_METAL = { argent: 'd’argent', or: 'd’or', platine: 'de platine', diamant: 'de diamant' };
function vTournee() {
  const t = TOUR, v = ambiance()[2];
  let h = '<p class="sub num" style="margin-top:10px">' + nf(t.total) + ' ' + (t.total > 1 ? 'applaudissements' : 'applaudissement') + ' · salle ' + (t.idx + 1) + ' sur ' + SALLES.length + '</p><div class="salles">';
  for (let i = SALLES.length - 1; i >= 0; i--) {
    const s = SALLES[i], etat = i === t.idx ? 'ici' : i < t.idx ? 'jouee' : 'loin';
    const txt = etat === 'ici' ? 'Tu chantes ici' : etat === 'jouee' ? 'Salle jouée' : i === t.idx + 1 ? 'Prochaine salle, dans ' + nf(s[2] - t.total) + ' applaudissements' : 'À ' + nf(s[2]) + ' applaudissements';
    h += '<button class="salle ' + etat + '" data-a="salle" data-i="' + i + '"><img src="' + IMG + 'decor-' + v + '-' + s[0] + '-fond.webp" alt="" loading="lazy"><span class="row-m"><span class="row-t">' + esc(s[1]) + '</span><span class="sub num">' + txt + '</span></span>' + (etat === 'loin' ? ic('lock', 's') : etat === 'ici' ? ic('mic', 's') : ic('check', 's')) + '</button>';
  }
  h += '</div><section class="sec"><div class="sec-h"><h2>Cette semaine</h2><span class="sub num">' + t.semaine.pts + ' sur 100</span></div>' + semaineHtml() + '</section>';
  h += '<section class="sec"><div class="sec-h"><h2>Mes disques</h2></div><div class="disques">' + disques(S, TODAY, t).map(d => '<div class="disque m-' + d.metal + (d.gagne ? ' gagne' : '') + '"><i aria-hidden="true"></i><span class="row-m"><span class="row-t">' + esc(d.nom) + '</span><span class="sub">' + esc(d.txt) + '</span>'
    + '<small>' + (d.gagne ? 'Disque ' + DE_METAL[d.metal] + ', gagné le ' + fmtJ(d.date, { day: 'numeric', month: 'long' }) : 'Disque ' + DE_METAL[d.metal] + ' à gagner') + '</small></span></div>').join('') + '</div></section>';
  return h + '<section class="sec"><div class="sec-h"><h2>Comment ça marche</h2></div>' + REGLES() + '</section>';
}
ACTIONS.salle = el => openSheet('salle', { i: +el.dataset.i });
SHEETS.salle = sh => {
  const s = SALLES[sh.i] || SALLES[0], t = TOUR, loin = sh.i > t.idx;
  return { t: s[1], h: '<div class="passage">' + sceneHtml(s[0], { vide: loin, voile: loin }) + '<p class="passage-p num" style="margin-top:14px">' + (sh.i === t.idx ? 'C’est ta salle du moment.' : loin ? 'Encore ' + nf(s[2] - t.total) + ' applaudissements, et cette scène est à toi.' : 'Tu as déjà joué ici. Elle fait partie de ton histoire.') + '</p></div>', f: '<button class="btn" data-a="close">Fermer</button>' };
};

/* ---------- Garde-robe ---------- */
function vGarde() {
  const sc = S.scene, t = tenue(sc), fam = GARDE[UI.garde] ? UI.garde : 'haut', solde = TOUR.etoiles;
  let h = '<div class="loge"><span class="av">' + avatarHtml(t) + '</span><span class="pastille num">' + ETOILE + nf(solde) + ' ' + (solde > 1 ? 'étoiles' : 'étoile') + '</span></div>';
  h += '<div class="chips" style="margin-top:14px" role="group" aria-label="Famille de vêtements">' + Object.keys(GARDE).map(k => '<button class="chip" data-a="sub" data-k="garde" data-v="' + k + '" aria-pressed="' + (fam === k) + '">' + GARDE_L[k][0] + '</button>').join('') + '</div><div class="pieces">';
  for (const x of GARDE[fam]) {
    const mien = aMoi(sc, fam, x[0]), mis = t[fam] === x[0], cher = !mien && x[3] > solde;
    h += '<button class="piece' + (mis ? ' mis' : '') + (cher ? ' cher' : '') + '" data-a="piece" data-f="' + fam + '" data-id="' + x[0] + '" aria-pressed="' + mis + '" aria-label="' + esc(x[1]) + (mis ? ', porté' : mien ? ', à toi' : ', ' + x[3] + ' étoiles') + '"><i style="background:' + x[2] + '"></i><b>' + esc(x[1]) + '</b><small class="num">' + (mis ? 'Porté' : mien ? 'À toi' : ETOILE + x[3]) + '</small></button>';
  }
  return h + '</div><p class="hint" style="margin-top:14px;max-width:62ch">Chaque applaudissement gagné te donne aussi une étoile. Les étoiles se dépensent ici, sans jamais faire reculer ta tournée.</p>';
}
ACTIONS.piece = el => {
  const fam = el.dataset.f, id = el.dataset.id, x = pieceDe(fam, id); if (!x) return;
  if (aMoi(S.scene, fam, id)) { mutate('scene', s => { s.p = Object.assign({}, s.p); s.p[fam] = id; }); return; }
  if (x[3] > TOUR.etoiles) return toast('Encore ' + pl(x[3] - TOUR.etoiles, 'étoile', 'étoiles') + ' pour cette pièce.');
  openSheet('piece', { f: fam, id });
};
SHEETS.piece = sh => {
  const x = pieceDe(sh.f, sh.id), t = Object.assign(tenue(S.scene), { [sh.f]: sh.id });
  return { t: x[1], h: '<div class="loge essai"><span class="av">' + avatarHtml(t) + '</span></div><p style="margin-top:14px;max-width:62ch" class="num">Cette pièce coûte ' + x[3] + ' étoiles. Il t’en restera ' + nf(TOUR.etoiles - x[3]) + '. Elle sera à toi pour toujours.</p>',
    f: '<button class="btn line" data-a="close">Plus tard</button><button class="btn" data-a="piece-ok">La prendre</button>' };
};
ACTIONS['piece-ok'] = () => {
  const fam = SHEET.f, id = SHEET.id, x = pieceDe(fam, id); if (!x || aMoi(S.scene, fam, id) || x[3] > TOUR.etoiles) return closeSheet();
  closeSheet(true);
  if (mutate('scene', s => { s.a = Object.assign({}, s.a); s.a[fam + ':' + id] = x[3]; s.p = Object.assign({}, s.p); s.p[fam] = id; })) toast('C’est à toi : ' + x[1].toLowerCase());
};

/* ---------- Suivi : le poids si elle le veut, le tour de taille si elle le veut ---------- */
function vSuivi() {
  const p = S.profile;
  if (p.but === 'aucun') return '<section class="carte" style="margin-top:16px"><h3>Pas de balance ici</h3><p style="margin-top:6px;max-width:62ch">Tu as choisi de ne pas parler de poids. Tes menus suivent ' + (TG.repere ? 'le repère courant des étiquettes, 2 000 kcal par jour' : 'un repère de maintien')
    + ', et ta tournée avance avec tes repas notés, tes tâches, ton eau et tes séances de création.</p><div class="acts"><button class="btn line" data-a="suivre">Suivre mon poids</button></div></section>';
  const pts = dansPlage(serie(S.body, 'p')), ta = serie(S.body, 't'), tp = dansPlage(ta), obj = p.obj || {}, lw = latestWeight(S.body), tr = tendance(serie(S.body, 'p'), TODAY, 21);
  let h = '<div class="chips" style="margin-top:14px" role="group" aria-label="Période affichée">' + [['1m', '1 mois'], ['3m', '3 mois'], ['tout', 'Tout']].map(o => '<button class="chip" data-a="sub" data-k="plage" data-v="' + o[0] + '" aria-pressed="' + (UI.plage === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
  h += '<section class="sec" style="margin-top:14px"><div class="sec-h"><h2>Poids</h2><span class="sub num">' + nf(lw.v, 1) + ' kg le ' + fmtJ(lw.d) + '</span></div>' + (pts.length > 1 ? '<div class="chart" data-chart="poids"></div>' : '<p class="empty">La courbe se dessine à partir de la deuxième pesée. Une fois par semaine suffit, le matin, dans les mêmes conditions.</p>') + '<div class="acts"><button class="btn" data-a="mesure">Noter une pesée</button></div></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Mon objectif</h2><button class="link" data-a="objectifs">' + (obj.poids ? 'Modifier' : 'Viser un poids') + '</button></div>';
  if (p.but === 'perdre' && obj.poids) {
    h += '<div class="rows"><div class="kv"><span>Poids visé</span><b class="num">' + nf(obj.poids, 1) + ' kg</b></div>' + (obj.date ? '<div class="kv"><span>Pour le</span><b class="num">' + fmtJ(obj.date, { day: 'numeric', month: 'long', year: 'numeric' }) + '</b></div>' : '')
      + '<div class="kv"><span>Tendance</span><b class="num">' + (tr ? sgn(tr.semaine, 1) + ' kg par semaine' : 'lisible dès 4 pesées') + '</b></div></div>';
    if (TG.plan && !TG.plan.atteint && !TG.plan.passe) h += '<p class="hint num" style="max-width:62ch">Ton plan demande ' + nf(TG.plan.parSemaine, 2) + ' kg par semaine' + (TG.plan.limite ? ', mais l’appli plafonne à ' + nf(TG.parSemaine, 2) + ' kg pour rester dans un rythme sûr' + (TG.plan.arrivee ? ' : arrivée vers le ' + fmtJ(TG.plan.arrivee, { day: 'numeric', month: 'long', year: 'numeric' }) : '') : '') + '.</p>';
    else if (lw.v <= obj.poids + 0.2) h += '<p class="hint" style="max-width:62ch">Tu y es. Ton repère de calories est repassé au maintien.</p>';
  } else h += '<p class="sub" style="max-width:62ch">' + (p.but === 'perdre' ? 'Pas de poids visé : l’appli garde un rythme doux, sans date.' : 'Tu as choisi de rester stable : ton repère de calories est au maintien.') + '</p>';
  h += '<p class="hint num" style="margin-top:8px;max-width:62ch">' + ciblesTxt(TG) + '</p></section>';
  h += '<section class="sec"><div class="sec-h"><h2>Tour de taille</h2>' + (ta.length ? '<span class="sub num">' + nf(ta[ta.length - 1].v, 1) + ' cm le ' + fmtJ(ta[ta.length - 1].d) + '</span>' : '') + '</div>';
  if (!ta.length) h += '<p class="sub" style="max-width:62ch">Facultatif. Il se note avec la pesée, au niveau du nombril, debout, sans serrer le mètre.</p>';
  else h += (obj.taille ? '<div class="tape" data-tape="taille"></div>' : '') + (tp.length > 1 ? '<div class="chart" data-chart="taille"></div>' : '<p class="hint">La courbe se dessine à partir de la deuxième mesure.</p>');
  h += '</section>';
  const ms = mesures(S.body).reverse().slice(0, 12);
  h += '<section class="sec"><div class="sec-h"><h2>Mesures notées</h2></div><div class="rows">' + ms.map(m => '<button class="row" data-a="mesure" data-d="' + esc(m.d) + '"><span class="row-m"><span class="row-t">' + cap(fmtJ(m.d, { weekday: 'short', day: 'numeric', month: 'long' })) + '</span></span><span class="row-v num">' + (m.p != null ? nf(m.p, 1) + ' kg' : '') + (m.p != null && m.t != null ? ', ' : '') + (m.t != null ? nf(m.t, 1) + ' cm' : '') + '</span>' + ic('chevron-right') + '</button>').join('') + '</div></section>';
  return h + '<p class="hint" style="margin-top:22px;max-width:62ch">La balance ne change rien à ta tournée. Si tu préfères ne plus la voir, choisis « Je ne veux pas parler de poids » dans les réglages.</p>';
}
/* Commencer (ou reprendre) le suivi du poids depuis le suivi ou les réglages. */
ACTIONS.suivre = el => openSheet('suivre', { but: (el && el.dataset.but) || 'stable' });
SHEETS.suivre = sh => {
  const p = S.profile, lw = latestWeight(S.body);
  return { t: 'Suivre mon poids', h: '<form data-f="suivre" id="f-suivre">' + butsHtml('but', sh.but, true) + mesuresHtml(sh.but, p, lw ? fv(lw.v) : '') + '</form>', f: '<button class="btn line" data-a="close">Annuler</button><button class="btn" form="f-suivre">Enregistrer</button>' };
};
FORMS.suivre = f => {
  const but = f.but.value === 'perdre' ? 'perdre' : 'stable', v = lireMesures(f, but); if (!v) return;
  closeSheet(true);
  mutate('body', b => { b.m = b.m || {}; b.m[TODAY] = Object.assign({}, b.m[TODAY], { p: v.poids }); }, { quiet: true });
  if (mutate('profile', p => { p.but = but; p.naissance = Math.round(v.naissance); p.taille = Math.round(v.taille); p.activite = v.activite; p.obj = Object.assign({}, p.obj, { poids: v.obj || null }); if (!v.obj) { delete p.obj.date; delete p.obj.de; if (p.rythme === 'date') p.rythme = 'doux'; } if (!p.depart) p.depart = TODAY; })) toast('C’est noté');
};

/* =====================================================================
   Réglages
   ===================================================================== */
ACTIONS.reglages = () => openSheet('reglages');
const ciblesTxt = T => (!T ? '' : T.repere ? 'Repère actuel : 2 000 kcal par jour, celui des étiquettes.' : 'Repère actuel : ' + nf(T.repos) + ' kcal par jour' + (T.def > 0 ? ', soit environ ' + nf(T.parSemaine, 1) + ' kg par semaine.' : ', au maintien.') + (T.bas ? ' Ton IMC est déjà bas : l’appli ne propose pas de déficit.' : ''));
SHEETS.reglages = sh => {
  const p = S.profile, T = TG, suivi = p.but !== 'aucun';
  let h = '<h3 style="margin-top:14px">Ambiance</h3><p class="hint" style="margin:4px 0 10px">Les couleurs de l’appli et de tes décors.</p>' + choixAmbiance();
  h += '<h3 style="margin-top:22px">Profil</h3>' + fld('r-prenom', 'Nom affiché', p.prenom || '', { c: 'reg' });
  if (suivi && p.taille) h += '<div class="grid2">' + fld('r-naissance', 'Année de naissance', p.naissance, { mode: 'numeric', c: 'reg' }) + fld('r-taille', 'Taille (cm)', p.taille, { mode: 'numeric', c: 'reg' }) + '</div>';
  h += '<h3 style="margin-top:22px">Côté poids</h3>' + sel('r-but', 'Mon choix', p.but || 'stable', BUTS.map(b => [b[0], b[1]]), 'but');
  if (p.but === 'perdre') h += sel('r-rythme', 'Rythme', RYTHMES[p.rythme] ? p.rythme : 'doux', Object.keys(RYTHMES).filter(k => k !== 'maintien' && (k !== 'date' || (p.obj && p.obj.date))).map(k => [k, RYTHMES[k][1] + (RYTHMES[k][0] ? ' (−' + Math.round(RYTHMES[k][0] * 100) + ' %)' : '')]), 'reg');
  if (suivi && p.taille) h += sel('r-activite', 'Au quotidien', p.activite || 'debout', Object.keys(ACTIVITES).map(k => [k, ACTIVITES[k][1]]), 'reg');
  h += '<p class="hint" id="r-cibles">' + ciblesTxt(T) + '</p>';
  h += '<h3 style="margin-top:22px">Eau</h3>' + fld('r-eau', 'Eau par jour (L)', fv((p.eau || 2000) / 1000), { mode: 'decimal', c: 'reg', hint: 'Un verre compte pour 25 cl : 2 litres font 8 verres.' });
  h += reglagesHeures(p);
  if (AUTONOME) h += reglagesRappels(sh) + reglagesAssistant();
  const exp = LS.get('tz1:export');
  h += '<h3 style="margin-top:22px">Tes données</h3><p class="hint" style="margin-top:4px;max-width:62ch">Tout ce que tu notes est gardé sur cet appareil uniquement, jamais en ligne. Exporte une sauvegarde de temps en temps : si tu changes de téléphone ou vides les données du navigateur, elle seule permet de tout retrouver.'
    + (exp ? ' Dernier export le ' + new Date(exp).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '.' : '') + '</p>'
    + '<div class="acts"><button class="btn line" data-a="export">Exporter mes données</button><button class="btn line" data-a="importer">Importer</button></div>';
  if (AUTONOME && !estInstallee()) h += '<h3 style="margin-top:22px">Installer Tizi Ana</h3>' + (INSTALL ? '<div class="acts"><button class="btn line" data-a="installer">Installer sur l’écran d’accueil</button></div>' : '<p class="hint" style="margin-top:4px">Dans Chrome, ouvre le menu ⋮ puis « Ajouter à l’écran d’accueil ». Tizi Ana s’ouvre ensuite comme une appli, même sans réseau.</p>');
  h += '<p class="hint" style="margin-top:22px">Tizi Ana, version du ' + VERSION + '.</p>';
  return { t: 'Réglages', h };
};
/* Changer d'avis côté poids : vers « perdre » ou « stable », il faut une taille et une pesée ; vers « aucun », plus rien n'est demandé. */
CHANGES.but = el => {
  const v = el.value, p = S.profile;
  if (v !== 'aucun' && (!p.taille || !latestWeight(S.body))) { el.value = p.but || 'aucun'; return openSheet('suivre', { but: v }); }
  if (mutate('profile', q => { q.but = v; if (v !== 'perdre' && q.rythme === 'date') q.rythme = 'doux'; }, { quiet: true })) { TG = computeTargets(S.profile, S.body, TODAY); renderSheet(); scheduleRender(); }
};

/* =====================================================================
   INTERFACE (3/4, seconde partie) : ses tâches et ses chansons (titres, rendez-vous création, carnet d'idées, mélodies fredonnées).
   ===================================================================== */

/* ---------- Tâches ---------- */
const lesTaches = () => (S.taches && S.taches.l) || [];
/* Une tâche : sa case, son texte, puis la pastille de son domaine (à sa couleur) et le moment prévu.
   o.sansDom : sans la pastille, quand la liste est déjà rangée par domaine ; o.quand : le moment à afficher faute de précision. */
function tacheHtml(t, o) {
  o = o && typeof o === 'object' && !Array.isArray(o) ? o : {};
  const f = tacheFaite(t, TODAY), dom = DOMAINE_L[t.dom] ? t.dom : 'perso', quand = quandTache(t, TODAY) || o.quand || '';
  const meta = (o.sansDom ? '' : '<span class="dom">' + DOMAINE_L[dom] + '</span>') + (quand ? '<span>' + esc(quand) + '</span>' : '');
  return '<div class="tache d-' + dom + (f ? ' fait' : '') + '"><button class="coche" data-a="tache-coche" data-id="' + esc(t.id) + '" aria-pressed="' + f + '" aria-label="' + (f ? 'Faite, toucher pour annuler : ' : 'Barrer : ') + esc(t.t) + '">' + (f ? ic('check', 's') : '') + '</button>'
    + '<button class="txt" data-a="tache" data-id="' + esc(t.id) + '" aria-label="Modifier : ' + esc(t.t) + ' (' + DOMAINE_L[dom] + ')"><b>' + esc(t.t) + '</b>' + (meta ? '<small>' + meta + '</small>' : '') + '</button></div>';
}
VIEWS.taches = () => {
  const L = lesTaches(), parDom = (S.taches && S.taches.vue) === 'domaine', dom = !parDom && DOMAINE_L[UI.domaine] ? UI.domaine : '', r = rangerTaches(dom ? L.filter(t => t.dom === dom) : L, TODAY), fa = r.auj.filter(t => tacheFaite(t, TODAY)).length;
  let h = '<p class="sub num" style="margin-top:4px">' + cap(fmtLong(TODAY)) + (r.auj.length ? ' · ' + fa + ' sur ' + r.auj.length + (fa > 1 ? ' faites' : ' faite') : '') + '</p>';
  if (!L.length) return h + '<section class="carte" style="margin-top:16px"><h3>Ta liste est vide</h3><p style="margin-top:6px;max-width:62ch">Note ce que tu veux faire : une répétition, un appel pour Sensioria, une idée de chanson à creuser. Tu barres d’un geste quand c’est fait, et chaque jour où tu barres une tâche fait avancer ta tournée.</p>'
    + '<div class="acts"><button class="btn" data-a="tache-nouv">' + ic('plus', 's') + 'Ma première tâche</button>' + boutonDicter() + '</div></section>';
  h += '<div class="seg" role="group" aria-label="Rangement des tâches">' + [['moment', 'Par moment'], ['domaine', 'Par domaine']].map(o => '<button data-a="taches-vue" data-v="' + o[0] + '" aria-pressed="' + ((parDom ? 'domaine' : 'moment') === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
  if (parDom) {          // rangées par domaine : un bloc par domaine, à sa couleur ; dans chaque bloc, d'abord ce qui est pour aujourd'hui
    const reste = r.auj.map(t => [t, 'aujourd’hui']).concat(r.sem.map(t => [t, 'cette semaine']), r.tard.map(t => [t, 'plus tard']));
    for (const d of DOMAINES) {
      const a = reste.filter(x => (DOMAINE_L[x[0].dom] ? x[0].dom : 'perso') === d[0]); if (!a.length) continue;
      const af = a.filter(x => !tacheFaite(x[0], TODAY)).length;
      h += '<section class="sec" style="margin-top:20px"><div class="sec-h"><h2><i class="pt d-' + d[0] + '"></i>' + d[1] + '</h2><span class="sub num">' + (af ? af + ' à faire' : 'Tout est fait') + '</span></div>' + a.map(x => tacheHtml(x[0], { sansDom: true, quand: x[1] })).join('') + '</section>';
    }
    if (!reste.length) h += '<p class="sub" style="margin-top:20px">Rien à faire pour l’instant.</p>';
  } else {
    h += '<div class="chips" style="margin-top:12px" role="group" aria-label="Domaine">' + [['', 'Tout']].concat(DOMAINES).map(o => '<button class="chip' + (o[0] ? ' d-' + o[0] : '') + '" data-a="sub" data-k="domaine" data-v="' + o[0] + '" aria-pressed="' + (dom === o[0]) + '">' + (o[0] ? '<i class="pt"></i>' : '') + o[1] + '</button>').join('') + '</div>';
    const bloc = (titre, a, vide) => (a.length || vide ? '<section class="sec" style="margin-top:20px"><div class="sec-h"><h2>' + titre + '</h2></div>' + (a.length ? a.map(t => tacheHtml(t)).join('') : '<p class="sub">' + vide + '</p>') + '</section>' : '');
    h += bloc('Aujourd’hui', r.auj, dom ? 'Rien pour aujourd’hui dans ce domaine.' : 'Rien de prévu aujourd’hui.') + bloc('Cette semaine', r.sem, '') + bloc('Plus tard', r.tard, '');
  }
  h += '<div class="acts"><button class="btn" data-a="tache-nouv">' + ic('plus', 's') + 'Nouvelle tâche</button>' + boutonDicter() + '</div>';
  if (r.faites.length) h += '<details class="tbl" style="margin-top:22px"><summary>Déjà faites (' + r.faites.length + ')</summary>' + r.faites.slice(0, 40).map(t => tacheHtml(t)).join('') + '<div class="acts"><button class="btn quiet sm" data-a="taches-vider">Effacer les tâches faites</button></div></details>';
  return h;
};
/* Le rangement choisi (par moment ou par domaine) est gardé avec ses tâches : elle le retrouve à chaque ouverture. */
ACTIONS['taches-vue'] = el => { const v = el.dataset.v === 'domaine' ? 'domaine' : 'moment'; if (((S.taches && S.taches.vue) === 'domaine' ? 'domaine' : 'moment') === v) return; mutate('taches', x => { if (v === 'domaine') x.vue = 'domaine'; else delete x.vue; }); };
ACTIONS['tache-coche'] = el => {
  const id = el.dataset.id, t = lesTaches().find(x => x.id === id); if (!t) return;
  const etait = tacheFaite(t, TODAY), quand = t.f, deja = (S.days[TODAY] && S.days[TODAY].tf) || 0;
  if (!mutate('taches', x => { const y = x.l.find(z => z.id === id); if (!y) return; if (etait) delete y.f; else y.f = TODAY; }, { quiet: true })) return;
  if (!etait) { mutate('days/' + TODAY, day => { day.tf = (day.tf || 0) + 1; }); toast(deja ? 'Barrée' : 'Barrée. Ta journée compte pour la tournée'); }
  else if (quand === TODAY) mutate('days/' + TODAY, day => { day.tf = Math.max(0, (day.tf || 0) - 1); if (!day.tf) delete day.tf; });
  else scheduleRender();
};
/* Dictée : là où le navigateur sait transcrire la voix (Chrome sur Android), un micro remplit le champ à sa place.
   La transcription est faite par le service vocal du navigateur, pas par l'appli, qui n'enregistre rien. Sur Android elle n'a pas lieu
   sur le téléphone : la voix passe par le service vocal de Google le temps d'être transcrite, et il faut du réseau ; l'appli le dit sous le champ.
   Le jour où le téléphone saura transcrire sur place, la dictée s'y fera (processLocally). Sans ce service, aucun micro ne s'affiche. */
const Dictee = window.SpeechRecognition || window.webkitSpeechRecognition || null, LANGUE_DICTEE = 'fr-BE';
let DICTEE = null, DICTEE_SUR_PLACE = false;
if (Dictee && Dictee.available) { try { Dictee.available({ langs: [LANGUE_DICTEE], processLocally: true }).then(v => { DICTEE_SUR_PLACE = v === 'available'; }, () => {}); } catch (e) { /* rien */ } }
const dicteeAvis = () => 'Touche le micro pour dicter.' + (DICTEE_SUR_PLACE ? '' : ' Ta voix est transcrite par le service vocal de Google.');
const avecMicro = (champ, id) => !Dictee ? champ : champ.replace(/(<input[^>]*>)/, '<div class="avec-micro">$1<button type="button" class="micro" data-a="dicter" data-champ="' + id + '" aria-pressed="false" aria-label="Dicter">' + ic('mic') + '</button></div>')
  .replace(/<\/div>$/, '<span class="hint" id="dictee-msg" role="status">' + dicteeAvis() + '</span></div>');
const boutonDicter = () => (Dictee ? '<button class="btn line" data-a="tache-dicter" aria-label="Dicter une tâche">' + ic('mic', 's') + 'Dicter</button>' : '');
ACTIONS.dicter = el => {
  if (DICTEE) { try { DICTEE.stop(); } catch (e) { /* rien */ } return; }          // un second appui arrête l'écoute
  if (Dictee && $('#' + el.dataset.champ)) ecouter(el.dataset.champ, LANGUE_DICTEE);
};
function ecouter(id, langue) {
  const dire = t => { const m = $('#dictee-msg'); if (m) m.textContent = t; }, bouton = () => document.querySelector('.micro[data-champ="' + id + '"]'), champ = $('#' + id);
  if (!champ) return;
  let r; try { r = new Dictee(); } catch (e) { return dire('La dictée n’est pas disponible ici. Tu peux taper ta tâche.'); }
  const avant = champ.value.trim(); let recu = false, erreur = null, repli = false;
  r.lang = langue; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
  if (DICTEE_SUR_PLACE) { try { r.processLocally = true; } catch (e) { /* rien */ } }
  r.onstart = () => { const b = bouton(); if (b) { b.setAttribute('aria-pressed', 'true'); b.setAttribute('aria-label', 'Arrêter la dictée'); } dire('Je t’écoute… Touche le micro pour arrêter.'); };
  r.onresult = e => {
    let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
    t = t.replace(/\s+/g, ' ').trim(); if (!t) return;
    const c = $('#' + id); if (c) { c.value = (avant ? avant + ' ' + t : t.charAt(0).toUpperCase() + t.slice(1)).slice(0, 140); recu = true; }
  };
  r.onerror = e => {
    const k = e && e.error;
    if (k === 'language-not-supported' && langue !== 'fr-FR') { repli = true; return; }          // le français de Belgique n'est pas connu de ce téléphone : on reprend en français de France
    erreur = k === 'aborted' ? '' : k === 'not-allowed' || k === 'service-not-allowed' ? 'Le micro n’est pas autorisé pour Tizi Ana. Autorise-le dans les réglages du téléphone, ou tape ta tâche.'
      : k === 'network' ? 'La dictée a besoin d’une connexion. Tu peux taper ta tâche.' : k === 'no-speech' ? 'Je n’ai rien entendu. Touche le micro pour réessayer.'
      : k === 'audio-capture' ? 'Le micro n’est pas disponible. Tu peux taper ta tâche.' : 'La dictée n’a pas marché cette fois. Tu peux taper ta tâche.';
  };
  r.onend = () => {
    if (DICTEE === r) DICTEE = null;
    if (repli && SHEET && $('#' + id)) return ecouter(id, 'fr-FR');
    const b = bouton(); if (b) { b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Dicter'); }
    dire(erreur || (recu ? 'C’est noté. Corrige si besoin, puis valide.' : dicteeAvis()));
  };
  try { r.start(); DICTEE = r; } catch (e) { dire('La dictée n’a pas pu démarrer. Tu peux taper ta tâche.'); }
}
/* « Dicter » sur l'écran des tâches : ouvre une nouvelle tâche et écoute tout de suite. */
ACTIONS['tache-dicter'] = () => { if (lesTaches().length >= MAX_TACHES) return toast('Ta liste est pleine : efface des tâches faites pour en ajouter.'); openSheet('tache', {}); const b = document.querySelector('.micro[data-champ="t"]'); if (b) ACTIONS.dicter(b); };
ACTIONS['tache-nouv'] = () => { if (lesTaches().length >= MAX_TACHES) return toast('Ta liste est pleine : efface des tâches faites pour en ajouter.'); openSheet('tache', {}); };
ACTIONS.tache = el => openSheet('tache', { id: el.dataset.id });
SHEETS.tache = sh => {
  const t = sh.id ? lesTaches().find(x => x.id === sh.id) : null, dim = addDays(mondayOf(TODAY), 6);
  if (sh.id && !t) return { t: 'Tâche', h: '<p class="empty">Cette tâche n’existe plus.</p>' };
  const quand = !t ? 'auj' : t.q === 'libre' ? 'libre' : t.q === 'sem' ? 'sem' : t.d <= TODAY ? 'auj' : t.d === addDays(TODAY, 1) ? 'demain' : 'date';
  return { t: t ? 'Modifier la tâche' : 'Nouvelle tâche', h: '<form data-f="tache" id="f-tache">' + avecMicro(fld('t', 'Ce que tu veux faire', t ? t.t : '', { ph: 'Répétition, appel, courses…' }), 't')
    + sel('dom', 'Domaine', t ? t.dom : (DOMAINE_L[UI.domaine] ? UI.domaine : 'perso'), DOMAINES)
    + '<div class="grid2">' + sel('q', 'Pour quand', quand, [['auj', 'Aujourd’hui'], ['demain', 'Demain'], ['sem', 'Cette semaine'], ['date', 'Un jour précis'], ['libre', 'Un jour, sans date']], 'tache-q')
    + '<div id="t-date"' + (quand === 'date' ? '' : ' hidden') + '>' + fld('d', 'Le', t && quand === 'date' ? t.d : addDays(TODAY, 2), { type: 'date', min: TODAY, max: addDays(TODAY, 730) }) + '</div></div>'
    + sel('rep', 'Elle revient', (t && t.rep) || '', [['', 'Non, une seule fois'], ['j', 'Chaque jour'], ['s', 'Chaque semaine']])
    + '<p class="hint" style="max-width:62ch">Une tâche qui revient se rebarre chaque jour ou chaque semaine. Une tâche non faite reste simplement dans ta liste, jusqu’à dimanche ' + fmtJ(dim, { day: 'numeric', month: 'long' }) + ' et au-delà.</p></form>',
    f: (t ? '<button class="btn line" data-a="tache-suppr">Supprimer</button>' : '') + '<button class="btn" form="f-tache">' + (t ? 'Enregistrer' : 'Ajouter') + '</button>' };
};
CHANGES['tache-q'] = el => { const d = $('#t-date'); if (d) d.hidden = el.value !== 'date'; };
FORMS.tache = f => {
  const txt = f.t.value.trim().slice(0, 140); if (!txt) return toast('Écris ce que tu veux faire.');
  const q0 = f.q.value, rep = f.rep.value === 'j' || f.rep.value === 's' ? f.rep.value : '', id = SHEET.id, date = f.d.value;
  if (q0 === 'date' && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < TODAY)) return toast('Choisis une date à venir.');
  const quand = q0 === 'auj' ? { q: 'jour', d: TODAY } : q0 === 'demain' ? { q: 'jour', d: addDays(TODAY, 1) } : q0 === 'sem' ? { q: 'sem', d: mondayOf(TODAY) } : q0 === 'date' ? { q: 'jour', d: date } : { q: 'libre' };
  const dom = DOMAINE_L[f.dom.value] ? f.dom.value : 'perso';
  closeSheet(true);
  if (mutate('taches', x => {
    x.l = x.l || [];
    let t = id ? x.l.find(z => z.id === id) : null;
    if (!t) { t = { id: newId(), c: TODAY }; x.l.push(t); }
    const garde = id && q0 === 'auj' && t.q === 'jour' && t.d <= TODAY;          // « aujourd'hui » sur une tâche plus ancienne : elle garde son jour d'origine
    t.t = txt; t.dom = dom; t.q = quand.q; if (!garde) { if (quand.d) t.d = quand.d; else delete t.d; }
    if (rep) t.rep = rep; else delete t.rep;
  })) toast(id ? 'Tâche modifiée' : 'Tâche ajoutée');
};
ACTIONS['tache-suppr'] = () => { const id = SHEET.id; closeSheet(true); if (mutate('taches', x => { x.l = (x.l || []).filter(z => z.id !== id); })) toast('Tâche supprimée'); };
ACTIONS['taches-vider'] = () => confirmer('Effacer les tâches faites ?', 'Les tâches déjà barrées les jours précédents quittent ta liste. Tes applaudissements restent.', 'Effacer', () => { mutate('taches', x => { x.l = (x.l || []).filter(z => z.rep || !z.f || z.f === TODAY); }); });

/* ---------- Chansons ---------- */
const lesTitres = () => (S.chansons && S.chansons.l) || [];
const lesIdees = () => (S.chansons && S.chansons.idees) || [];
const DISQUE = '<svg class="vinyle" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22"/><circle cx="24" cy="24" r="15" class="s"/><circle cx="24" cy="24" r="10.5" class="s"/><circle cx="24" cy="24" r="6" class="c"/><circle cx="24" cy="24" r="1.6" class="t"/></svg>';
const pasHtml = c => '<span class="pas" aria-hidden="true">' + ETAPES.map((_, i) => '<i' + (c.e && c.e[i] ? ' class="ok"' : '') + '></i>').join('') + '</span>';
VIEWS.chansons = () => {
  const L = lesTitres(), finies = L.filter(chansonFinie).length, sc = SERIES.crea, auj = (S.days[TODAY] && S.days[TODAY].sc) || 0, idees = lesIdees();
  const faites = L.reduce((n, c) => n + etapesFaites(c), 0), pct = clamp(faites / (ALBUM * ETAPES.length) * 100, 0, 100);
  let h = '<p class="sub" style="margin-top:4px">Tes propres titres, une étape à la fois</p>';
  h += '<section class="carte album" style="margin-top:14px"><div class="scene-t"><div><h3>Mon premier album</h3><p class="sub num">' + (L.length ? pl(L.length, 'titre', 'titres') + ', ' + (finies ? pl(finies, 'terminé', 'terminés') : 'aucun terminé pour l’instant') : 'Il commence par une idée') + '</p></div>' + DISQUE + '</div>'
    + '<span class="meter" style="--v:' + pct.toFixed(1) + '" role="img" aria-label="' + finies + ' titres terminés sur ' + ALBUM + '"><i></i></span><p class="hint">' + ETAPES.join(' · ') + '</p></section>';

  h += '<section class="sec"><div class="sec-h"><h2>Mes titres</h2><button class="link" data-a="titre-nouv">Nouveau titre</button></div>';
  if (!L.length) h += '<p class="sub" style="max-width:62ch">Donne un nom, même provisoire, à ta première chanson. Tu avanceras étape par étape, à ton rythme.</p>';
  else h += L.map(c => { const n = etapesFaites(c), pr = prochaineEtape(c); return '<button class="titre' + (pr == null ? ' fini' : '') + '" data-a="titre" data-id="' + esc(c.id) + '"><span class="row-m"><span class="row-t">' + esc(c.t) + '</span><span class="sub num">' + (pr == null ? 'Terminée' : n + ' sur ' + ETAPES.length + ' · prochaine étape : ' + ETAPES[pr].toLowerCase()) + '</span>' + pasHtml(c) + '</span>' + ic('chevron-right') + '</button>'; }).join('');
  h += '</section>';

  /* Rendez-vous création : deux séances de vingt minutes par semaine */
  const r = MIN ? Math.max(0, Math.ceil((MIN.fin - Date.now()) / 1000)) : 0;
  h += '<section class="sec"><div class="sec-h"><h2>Rendez-vous création</h2></div><div class="carte"><div class="scene-t"><div><h3 class="num">' + pl(sc.faites, 'séance', 'séances') + ' sur ' + sc.prevues + ' cette semaine</h3><p class="sub num">'
    + (sc.auj ? (sc.n > 1 ? sc.n + ' semaines de suite. Belle régularité' : 'Tes deux rendez-vous sont tenus') : sc.n ? 'Série de ' + pl(sc.n, 'semaine', 'semaines') + ' en jeu' : 'Deux fois ' + MINUTES_CREA + ' minutes, rien que pour tes chansons') + '</p></div>' + ic('timer') + '</div>';
  if (MIN) h += '<p class="minuteur num" id="minuteur" role="timer" aria-live="off">' + Math.floor(r / 60) + ' min ' + String(r % 60).padStart(2, '0') + '</p><div class="acts"><button class="btn line" data-a="minuteur-stop">Arrêter le minuteur</button><button class="btn" data-a="seance">J’ai fini</button></div>';
  else h += '<div class="acts"><button class="btn line" data-a="minuteur">' + ic('play', 's') + 'Lancer ' + MINUTES_CREA + ' minutes</button><button class="btn" data-a="seance">Séance faite</button></div>';
  h += (auj ? '<p class="hint num" style="margin-top:10px">' + pl(auj, 'séance notée', 'séances notées') + ' aujourd’hui. <button class="link" data-a="seance-annuler" style="padding:0">Annuler la dernière</button></p>' : '') + '</div></section>';

  /* Carnet d'idées */
  h += '<section class="sec"><div class="sec-h"><h2>Carnet d’idées</h2></div><div class="acts" style="margin-top:0"><button class="btn line" data-a="idee-nouv">' + ic('lightbulb', 's') + 'Noter une idée</button><button class="btn line" data-a="melodie">' + ic('mic', 's') + 'Fredonner</button></div>';
  if (!idees.length) h += '<p class="sub" style="margin-top:12px;max-width:62ch">Une phrase entendue, un bout de refrain, un air qui te trotte dans la tête : garde-les ici avant qu’ils s’envolent.</p>';
  else h += '<div class="rows" style="margin-top:8px">' + idees.slice().sort((a, b) => (b.d || '').localeCompare(a.d || '')).slice(0, 60).map(i => '<div class="idee">' + (i.a ? '<button class="ibtn jouer" data-a="melodie-jouer" data-id="' + esc(i.id) + '" aria-label="Écouter la mélodie">' + ic(JOUE === i.id ? 'square' : 'play') + '</button>' : '<span class="ibtn" aria-hidden="true">' + ic('lightbulb') + '</span>')
    + '<button class="plan-n" data-a="idee" data-id="' + esc(i.id) + '"><span class="row-t">' + esc(i.t || 'Mélodie fredonnée') + '</span><span class="sub num">' + cap(fmtJ(i.d, { day: 'numeric', month: 'long' })) + (i.a ? ' · mélodie de ' + (i.s || 0) + ' s' : '') + '</span></button></div>').join('') + '</div>';
  return h + '</section>';
};

/* Titres */
ACTIONS['titre-nouv'] = () => { if (lesTitres().length >= MAX_TITRES) return toast('Ton carnet de titres est plein.'); openSheet('titre', {}); };
ACTIONS.titre = el => openSheet('titre', { id: el.dataset.id });
SHEETS.titre = sh => {
  const c = sh.id ? lesTitres().find(x => x.id === sh.id) : null;
  if (sh.id && !c) return { t: 'Titre', h: '<p class="empty">Ce titre n’existe plus.</p>' };
  return { t: c ? 'Ma chanson' : 'Nouveau titre', h: '<form data-f="titre" id="f-titre">' + fld('t', 'Titre', c ? c.t : '', { ph: 'Un titre, même provisoire' })
    + '<span class="flabel" style="display:block;margin-top:14px;font-weight:600;font-size:14px">Où en es-tu ?</span>' + ETAPES.map((e, i) => '<label class="check"><input type="checkbox" name="e' + i + '"' + (c && c.e && c.e[i] ? ' checked' : '') + '><span><b>' + e + '</b><br><small class="sub">' + ETAPES_AIDE[i] + '</small></span></label>').join('')
    + '<div class="f"><label for="n">Paroles, notes, accords</label><textarea class="in" id="n" name="n" rows="6" style="min-height:140px">' + esc(c ? c.n || '' : '') + '</textarea></div></form>',
    f: (c ? '<button class="btn line" data-a="titre-suppr">Supprimer</button>' : '') + '<button class="btn" form="f-titre">Enregistrer</button>' };
};
FORMS.titre = f => {
  const t = f.t.value.trim().slice(0, 80); if (!t) return toast('Donne un titre, même provisoire.');
  const e = ETAPES.map((_, i) => (f['e' + i].checked ? 1 : 0)), n = f.n.value.slice(0, 6000), id = SHEET.id, avant = id ? lesTitres().find(x => x.id === id) : null, finie = e.every(Boolean), etaitFinie = !!avant && chansonFinie(avant);
  closeSheet(true);
  if (mutate('chansons', x => { x.l = x.l || []; let c = id ? x.l.find(z => z.id === id) : null; if (!c) { c = { id: newId(), c: TODAY }; x.l.push(c); } c.t = t; c.e = e; c.n = n; })) toast(finie && !etaitFinie ? 'Chanson terminée. Bravo' : id ? 'Chanson enregistrée' : 'Titre ajouté');
};
ACTIONS['titre-suppr'] = () => { const id = SHEET.id; confirmer('Supprimer ce titre ?', 'Le titre, ses étapes et ses notes seront effacés.', 'Supprimer', () => { mutate('chansons', x => { x.l = (x.l || []).filter(z => z.id !== id); }); }); };

/* Rendez-vous création : la séance se note à la main, ou toute seule à la fin du minuteur. */
let MIN = LS.get('tz1:minuteur'), minT = 0;
function noterSeance(auto) {
  if (!S.profile) return;
  if (mutate('days/' + TODAY, day => { day.sc = Math.min(9, (day.sc || 0) + 1); })) toast(auto ? MINUTES_CREA + ' minutes de création : séance notée' : 'Séance de création notée');
  if (auto) { try { if (navigator.vibrate) navigator.vibrate([120, 80, 120]); } catch (e) { /* pas de vibreur */ } }
}
function minuteurTic() {
  if (!MIN || !MIN.fin) { MIN = null; clearInterval(minT); minT = 0; return; }
  const r = Math.ceil((MIN.fin - Date.now()) / 1000), el = $('#minuteur');
  if (r <= 0) {
    const vieux = Date.now() - MIN.fin > 12 * 3600e3;          // minuteur oublié depuis longtemps : il s'efface sans rien noter
    MIN = null; LS.set('tz1:minuteur', null); clearInterval(minT); minT = 0;
    if (!vieux) noterSeance(true); else scheduleRender();
    return;
  }
  if (el) el.textContent = Math.floor(r / 60) + ' min ' + String(r % 60).padStart(2, '0');
}
function reprendreMinuteur() { if (MIN && !minT) { minT = setInterval(minuteurTic, 1000); minuteurTic(); } }
ACTIONS.minuteur = () => { MIN = { fin: Date.now() + MINUTES_CREA * 60000 }; LS.set('tz1:minuteur', MIN); reprendreMinuteur(); render(); };
ACTIONS['minuteur-stop'] = () => { MIN = null; LS.set('tz1:minuteur', null); clearInterval(minT); minT = 0; render(); };
ACTIONS.seance = () => { if (MIN) { MIN = null; LS.set('tz1:minuteur', null); clearInterval(minT); minT = 0; } noterSeance(false); };
ACTIONS['seance-annuler'] = () => { mutate('days/' + TODAY, day => { day.sc = Math.max(0, (day.sc || 0) - 1); if (!day.sc) delete day.sc; }); };

/* Carnet d'idées : du texte */
ACTIONS['idee-nouv'] = () => { if (lesIdees().length >= MAX_IDEES) return toast('Ton carnet est plein : fais un peu de tri.'); openSheet('idee', {}); };
ACTIONS.idee = el => openSheet('idee', { id: el.dataset.id });
SHEETS.idee = sh => {
  const i = sh.id ? lesIdees().find(x => x.id === sh.id) : null;
  if (sh.id && !i) return { t: 'Idée', h: '<p class="empty">Cette idée n’existe plus.</p>' };
  return { t: i ? (i.a ? 'Ma mélodie' : 'Mon idée') : 'Nouvelle idée', h: '<form data-f="idee" id="f-idee"><div class="f"><label for="t">' + (i && i.a ? 'Un mot pour la retrouver' : 'Ton idée') + '</label><textarea class="in" id="t" name="t" rows="4">' + esc(i ? i.t || '' : '') + '</textarea></div></form>'
    + (i && i.a ? '<p class="hint">Mélodie de ' + (i.s || 0) + ' secondes, gardée sur ce téléphone.</p>' : ''),
    f: (i ? '<button class="btn line" data-a="idee-suppr">Supprimer</button>' : '') + '<button class="btn" form="f-idee">Enregistrer</button>' };
};
FORMS.idee = f => {
  const t = f.t.value.trim().slice(0, 600), id = SHEET.id, i0 = id ? lesIdees().find(x => x.id === id) : null;
  if (!t && !(i0 && i0.a)) return toast('Écris ton idée.');
  closeSheet(true);
  if (mutate('chansons', x => { x.idees = x.idees || []; let i = id ? x.idees.find(z => z.id === id) : null; if (!i) { i = { id: newId(), d: TODAY }; x.idees.push(i); } i.t = t; })) toast(id ? 'Idée enregistrée' : 'Idée notée');
};
ACTIONS['idee-suppr'] = () => { const id = SHEET.id, i = lesIdees().find(x => x.id === id); confirmer('Supprimer ?', i && i.a ? 'La mélodie sera effacée de ce téléphone.' : 'Cette idée sera effacée.', 'Supprimer', () => { if (i && i.a) MELODIES.oter(id); mutate('chansons', x => { x.idees = (x.idees || []).filter(z => z.id !== id); }); }); };

/* ---------- Mélodies fredonnées ----------
   Le son est rangé dans le navigateur de cet appareil (IndexedDB) : jamais envoyé, ni dans la sauvegarde exportée, ni ailleurs.
   Si ce stockage ou le micro ne sont pas disponibles, l'appli le dit simplement. */
const MELODIES = {
  db: null,
  ouvrir() {
    return new Promise(ok => {
      if (this.db) return ok(true);
      try { const r = indexedDB.open('tizi-ana', 1); r.onupgradeneeded = () => { r.result.createObjectStore('melodies'); }; r.onsuccess = () => { this.db = r.result; ok(true); }; r.onerror = () => ok(false); r.onblocked = () => ok(false); }
      catch (e) { ok(false); }
    });
  },
  async op(mode, f) { if (!(await this.ouvrir())) return null; return new Promise(ok => { try { const tx = this.db.transaction('melodies', mode), rq = f(tx.objectStore('melodies')); tx.oncomplete = () => ok(rq.result === undefined ? true : rq.result); tx.onerror = () => ok(null); tx.onabort = () => ok(null); } catch (e) { ok(null); } }); },
  mettre(id, blob) { return this.op('readwrite', s => s.put(blob, id)); },
  lire(id) { return this.op('readonly', s => s.get(id)); },
  oter(id) { return this.op('readwrite', s => s.delete(id)); },
};
const MAX_MELODIE = 90;
let ENREG = null, JOUE = null, lecteur = null;
function arreterMicro() { if (!ENREG) return; clearInterval(ENREG.t); try { if (ENREG.rec && ENREG.rec.state !== 'inactive') ENREG.rec.stop(); } catch (e) { /* déjà arrêté */ } try { ENREG.flux.getTracks().forEach(p => p.stop()); } catch (e) { /* rien */ } ENREG = null; }
ACTIONS.melodie = () => { if (lesIdees().length >= MAX_IDEES) return toast('Ton carnet est plein : fais un peu de tri.'); openSheet('melodie', { etat: 'pret' }); };
SHEETS.melodie = sh => {
  const possible = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  let h, f = '';
  if (!possible || sh.etat === 'refus') h = '<p style="padding:12px 0;max-width:62ch">' + (!possible ? 'Le micro n’est pas disponible ici. Sur ton téléphone, l’appli te demandera l’autorisation de l’utiliser.' : AUTONOME ? 'Le micro n’est pas accessible. Autorise-le pour cette appli dans les réglages du téléphone, puis réessaie.' : 'Le micro n’est pas encore autorisé dans cet aperçu. Si une autorisation vient de t’être demandée, accepte-la puis réessaie ; sur le téléphone, l’appli demandera simplement la permission.') + '</p>';
  else if (sh.etat === 'pret') { h = '<p style="padding:12px 0;max-width:62ch">Fredonne ton air pendant qu’il est là. L’enregistrement reste sur ce téléphone et s’arrête tout seul au bout de ' + MAX_MELODIE + ' secondes.</p>'; f = '<button class="btn" data-a="melodie-go">' + ic('mic', 's') + 'Enregistrer</button>'; }
  else if (sh.etat === 'cours') { h = '<div class="enreg"><i aria-hidden="true"></i><p class="minuteur num" id="enreg-t" role="timer" aria-live="off">0 s</p><p class="sub">Enregistrement en cours…</p></div>'; f = '<button class="btn" data-a="melodie-stop">' + ic('square', 's') + 'Arrêter</button>'; }
  else { h = '<audio controls src="' + esc(sh.url) + '" style="width:100%;margin:14px 0 4px"></audio><form data-f="melodie" id="f-melodie">' + fld('t', 'Un mot pour la retrouver (facultatif)', sh.nom || '', { ph: 'Refrain, couplet, idée du matin…' }) + '</form>'; f = '<button class="btn line" data-a="melodie-refaire">Recommencer</button><button class="btn" form="f-melodie">Garder</button>'; }
  return { t: 'Fredonner une mélodie', h, f };
};
ACTIONS['melodie-go'] = async () => {
  const sh = SHEET; if (!sh || sh.name !== 'melodie' || ENREG) return;
  let flux;
  try { flux = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { if (SHEET === sh) { sh.etat = 'refus'; renderSheet(); } return; }
  if (SHEET !== sh) { flux.getTracks().forEach(p => p.stop()); return; }
  try {
    const rec = new MediaRecorder(flux), morceaux = [], t0 = Date.now();
    rec.ondataavailable = e => { if (e.data && e.data.size) morceaux.push(e.data); };
    rec.onstop = () => {
      const duree = Math.max(1, Math.round((Date.now() - t0) / 1000)), blob = new Blob(morceaux, { type: rec.mimeType || 'audio/webm' });
      try { flux.getTracks().forEach(p => p.stop()); } catch (e) { /* rien */ }
      if (ENREG && ENREG.rec === rec) { clearInterval(ENREG.t); ENREG = null; }
      if (SHEET !== sh || !blob.size) return;
      sh.etat = 'fini'; sh.blob = blob; sh.duree = duree; sh.url = URL.createObjectURL(blob); renderSheet();
    };
    ENREG = { rec, flux, t: setInterval(() => { const s = Math.round((Date.now() - t0) / 1000), el = $('#enreg-t'); if (el) el.textContent = s + ' s'; if (s >= MAX_MELODIE) arreterMicro(); }, 500) };
    rec.start(); sh.etat = 'cours'; renderSheet();
  } catch (e) { flux.getTracks().forEach(p => p.stop()); ENREG = null; sh.etat = 'refus'; renderSheet(); }
};
ACTIONS['melodie-stop'] = () => { if (ENREG && ENREG.rec && ENREG.rec.state !== 'inactive') ENREG.rec.stop(); };
ACTIONS['melodie-refaire'] = () => { const sh = SHEET; if (sh.url) { try { URL.revokeObjectURL(sh.url); } catch (e) { /* rien */ } } sh.url = null; sh.blob = null; sh.etat = 'pret'; renderSheet(); };
FORMS.melodie = async f => {
  const sh = SHEET; if (!sh || !sh.blob) return;
  const id = newId(), nom = f.t.value.trim().slice(0, 600), duree = sh.duree || 0;
  if (!(await MELODIES.mettre(id, sh.blob))) return toast('Ce téléphone refuse de garder l’enregistrement (stockage bloqué ou plein).');
  closeSheet(true);
  if (mutate('chansons', x => { x.idees = x.idees || []; x.idees.push({ id, t: nom, d: TODAY, a: 1, s: duree }); })) toast('Mélodie gardée dans ton carnet');
};
ACTIONS['melodie-jouer'] = async el => {
  const id = el.dataset.id;
  if (lecteur) { try { lecteur.pause(); URL.revokeObjectURL(lecteur.src); } catch (e) { /* rien */ } lecteur = null; }
  if (JOUE === id) { JOUE = null; return render(); }
  const blob = await MELODIES.lire(id);
  if (!blob || blob === true) return toast('Cette mélodie n’est plus sur ce téléphone.');
  const a = new Audio(URL.createObjectURL(blob)); lecteur = a; JOUE = id;
  a.onended = a.onerror = () => { if (lecteur === a) { try { URL.revokeObjectURL(a.src); } catch (e) { /* rien */ } lecteur = null; JOUE = null; scheduleRender(); } };
  try { await a.play(); } catch (e) { a.onerror(); return toast('Lecture impossible sur cet appareil.'); }
  render();
};

/* =====================================================================
   INTERFACE (4/4) : suivi du poids, sauvegarde, rappels, démarrage. Repris de Rang S, sans le sport, les bilans ni le coach.
   ===================================================================== */
/* ---------- Suivi du poids et du tour de taille (l'écran est dans ui-elle.js) ---------- */
function dansPlage(a) { const n = UI.plage === '1m' ? 31 : UI.plage === '3m' ? 92 : 1e6, t = dayNum(TODAY) - n; return a.filter(x => dayNum(x.d) >= t); }
const jx = a => a.map(x => ({ x: dayNum(x.d), y: x.v }));
/* Ligne du plan daté, aux dates données (et bornée au plan). */
function lignePlan(dates) {
  const plan = TG && TG.plan; if (!plan || plan.passe || plan.atteint) return null;
  const xs = [...new Set(dates.filter(d => d >= plan.de.d && d <= plan.fin))].sort();
  return xs.length > 1 ? { name: 'Plan', dash: true, pts: xs.map(d => ({ x: dayNum(d), y: +poidsPlan(plan, d).toFixed(2) })) } : null;
}
CHARTS.poids = el => {
  const all = serie(S.body, 'p'), pts = dansPlage(all), obj = (S.profile.obj || {}).poids, dates = new Set(pts.map(p => p.d));
  const series = pts.length >= 8 ? [{ name: 'Moyenne sur 7 jours', color: 'var(--s1)', pts: jx(lissage(all).filter(x => dates.has(x.d))) }, { name: 'Pesées', line: false, pts: jx(pts) }] : [{ name: 'Poids', color: 'var(--s1)', pts: jx(pts) }];
  const lp = lignePlan(pts.map(p => p.d)); if (lp) series.push(lp);
  lineChart(el, { series, refs: obj ? [{ y: obj, label: 'Objectif ' + nf(obj, 1) + ' kg' }] : [], unit: 'kg', area: pts.length < 8, label: 'Évolution du poids' });
};
CHARTS.taille = el => { const obj = (S.profile.obj || {}).taille; lineChart(el, { series: [{ name: 'Tour de taille', color: 'var(--s1)', pts: jx(dansPlage(serie(S.body, 't'))) }], refs: obj ? [{ y: obj, label: 'Objectif ' + nf(obj, 1) + ' cm' }] : [], unit: 'cm', area: true, h: 180, label: 'Évolution du tour de taille' }); };

/* Mesure rapide : poids et tour de taille */
ACTIONS.mesure = el => openSheet('mesure', { d: (el && el.dataset.d) || TODAY });
SHEETS.mesure = s => {
  const m = (S.body && S.body.m && S.body.m[s.d]) || {};
  return { t: 'Noter une mesure', h: '<form data-f="mesure" id="f-mesure">' + fld('date', 'Date', s.d, { type: 'date', max: TODAY, c: 'mesure-date' }) + '<div class="grid2">' + fld('poids', 'Poids (kg)', fv(m.p), { mode: 'decimal' }) + fld('tour', 'Tour de taille (cm)', fv(m.t), { mode: 'decimal', ph: 'facultatif' }) + '</div>'
    + '<p class="hint" style="max-width:62ch">Toujours dans les mêmes conditions : le matin à jeun, après les toilettes. Le tour de taille se prend au niveau du nombril, en fin d’expiration.</p></form>',
    f: (m.p != null || m.t != null ? '<button class="btn line" data-a="mesure-suppr">Supprimer</button>' : '') + '<button class="btn" form="f-mesure">Enregistrer</button>' };
};
CHANGES['mesure-date'] = el => { if (!el.value || el.value > TODAY) return; SHEET.d = el.value; const f = el.form, m = (S.body && S.body.m && S.body.m[el.value]) || {}; if (!f.poids.value && !f.tour.value) { f.poids.value = fv(m.p); f.tour.value = fv(m.t); } };
FORMS.mesure = f => {
  const d = f.date.value, p = num(f.poids.value), t = num(f.tour.value);
  if (!d || d > TODAY) return toast('Choisis une date passée ou aujourd’hui.');
  if (p == null && t == null) return toast('Indique au moins une valeur.');
  if (p != null && (p < 30 || p > 300)) return toast('Ce poids ne semble pas correct.');
  if (t != null && (t < 40 || t > 200)) return toast('Ce tour de taille ne semble pas correct.');
  closeSheet(true);
  if (mutate('body', b => { b.m = b.m || {}; const m = {}; if (p != null) m.p = p; if (t != null) m.t = t; b.m[d] = m; })) toast('Mesure enregistrée');
};
ACTIONS['mesure-suppr'] = () => { const d = SHEET.d; if (serie(S.body, 'p').length <= 1 && S.body.m[d] && S.body.m[d].p != null) return toast('Garde au moins une pesée : elle sert au calcul de tes repères.'); closeSheet(true); mutate('body', b => { delete b.m[d]; }); };

ACTIONS.objectifs = () => openSheet('objectifs');
/* Point de départ d'un plan daté : gardé tant que le poids visé et la date ne changent pas, sinon repris à aujourd'hui. */
function departPlan(poids, date) {
  const o = S.profile.obj || {}; if (o.de && o.poids === poids && o.date === date) return o.de;
  const li = lissage(serie(S.body, 'p')), cur = li[li.length - 1];
  return cur ? { d: TODAY, v: +cur.v.toFixed(1) } : null;
}
function apercuPlan(v) {
  const poids = num(v.poids), date = v.date;
  if (!poids || !date) return '<p class="hint">Avec un poids et une date, l’appli calcule le rythme et le repère de calories qui vont avec. La date est facultative.</p>';
  const de = departPlan(poids, date), prof = Object.assign(clone(S.profile), { but: 'perdre', rythme: 'date', obj: { poids, date, de } }), T = computeTargets(prof, S.body, TODAY), plan = T && T.plan;
  if (!plan) return '<p class="hint">Choisis une date à plus de deux semaines d’ici.</p>';
  if (plan.atteint) return '<p class="hint">Ce poids est déjà atteint : ton repère restera au maintien.</p>';
  let t = nf(plan.kg, 1) + ' kg en ' + Math.round(plan.jours / 7) + ' semaines, soit ' + nf(plan.parSemaine, 2) + ' kg par semaine. ';
  if (plan.limite) t += 'C’est plus rapide que ce que l’appli accepte pour rester dans un rythme sûr : elle plafonne à ' + nf(T.parSemaine, 2) + ' kg par semaine' + (plan.arrivee ? ', ce qui mène vers le ' + fmtJ(plan.arrivee, { day: 'numeric', month: 'long', year: 'numeric' }) : '') + '. ';
  return '<p class="hint num">' + t + (v.auto ? 'Repère : ' + nf(T.repos) + ' kcal par jour.' : 'Coche la case ci-dessous pour que ton repère de calories suive ce plan.') + '</p>';
}
SHEETS.objectifs = s => {
  const o = S.profile.obj || {};
  if (!s.val) s.val = { poids: fv(o.poids), date: o.date || '', auto: S.profile.rythme === 'date' || !o.date, taille: fv(o.taille) };
  const v = s.val;
  return { t: 'Mon objectif', h: '<form data-f="objectifs" id="f-obj"><div class="grid2">' + fld('poids', 'Poids visé (kg)', v.poids, { mode: 'decimal', i: 'obj' }) + fld('date', 'Pour le (facultatif)', v.date, { type: 'date', min: o.date && o.date < addDays(TODAY, 14) ? o.date : addDays(TODAY, 14), max: addDays(TODAY, 1095), c: 'obj' }) + '</div><div id="obj-plan">' + apercuPlan(v) + '</div>'
    + '<label class="check"><input type="checkbox" id="auto" name="auto" data-c="obj"' + (v.auto ? ' checked' : '') + '><span>Calculer mon repère de calories d’après cette date</span></label>'
    + fld('taille', 'Tour de taille visé (cm, facultatif)', v.taille, { mode: 'decimal', i: 'obj' }) + '</form>'
    + '<p class="hint" style="max-width:62ch">Laisse une case vide pour ne pas suivre cet objectif. L’appli ne dépasse jamais 1 % de ton poids par semaine ni 25 % de déficit, quelle que soit la date. Tes applaudissements ne dépendent pas de la balance.</p>', f: '<button class="btn" form="f-obj">Enregistrer</button>' };
};
/* La saisie met à jour l'aperçu sur place, sans redessiner la feuille. */
function majApercuPlan(el) { const f = el.form, v = SHEET.val; Object.assign(v, { poids: f.poids.value, date: f.date.value, auto: f.auto.checked, taille: f.taille.value }); $('#obj-plan').innerHTML = apercuPlan(v); }
INPUTS.obj = majApercuPlan; CHANGES.obj = majApercuPlan;
FORMS.objectifs = f => {
  const o = { poids: num(f.poids.value), taille: num(f.taille.value) }, h = S.profile.taille / 100, date = f.date.value, auto = f.auto.checked;
  if (o.poids != null && (o.poids < 35 || o.poids > 300)) return toast('Ce poids visé ne semble pas correct.');
  if (o.poids != null && o.poids / (h * h) < 18.5) return toast('Ce poids correspond à un IMC sous 18,5. Choisis un objectif plus haut, ou parles-en à un médecin.');
  if (o.taille != null && (o.taille < 50 || o.taille > 200)) return toast('Ce tour de taille ne semble pas correct.');
  if (date && date !== (S.profile.obj || {}).date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < addDays(TODAY, 14) || date > addDays(TODAY, 1095))) return toast('Choisis une date entre deux semaines et trois ans d’ici.');
  if (date && o.poids != null) { o.date = date; const de = departPlan(o.poids, date); if (de) o.de = de; }
  const suit = auto && !!o.date;
  closeSheet(true);
  if (mutate('profile', p => { p.obj = o; if (o.poids != null && p.but !== 'perdre') p.but = 'perdre'; if (suit) p.rythme = 'date'; else if (p.rythme === 'date') p.rythme = 'doux'; })) toast(suit ? 'Objectif enregistré, repère recalculé' : 'Objectif enregistré');
};

/* ---------- Réglages (la feuille est dans ui-elle.js) ---------- */
/* Horaires des repas : heure habituelle et heure à ne pas dépasser, coucher, délai entre deux repas. */
const limiteTxt = H => 'Dîner conseillé avant ' + hTexte(H.din.fin) + ', soit deux heures et demie avant ton coucher. Après un repas pris tard, les suivants se décalent sans dépasser cette heure. Un repas en retard se note quand même : ces horaires sont des repères.';
function reglagesHeures(p) {
  const H = heuresDe(p), t = (id, label, v) => fld(id, label, hhmm(v), { type: 'time', c: 'reg' });
  let h = '<h3 style="margin-top:18px">Horaires des repas</h3><label class="check"><input type="checkbox" id="r-hon" data-c="reg"' + (H.on ? ' checked' : '') + '><span>Suivre des horaires de repas</span></label>';
  for (const s of SLOTS.slice(0, -1)) h += '<div class="grid2">' + t('r-h-' + s, SLOTS_L[s], H[s].h) + t('r-f-' + s, 'Au plus tard', H[s].fin) + '</div>';
  h += '<div class="grid2">' + t('r-h-din', SLOTS_L.din, H.din.h) + t('r-coucher', 'Coucher', H.coucher) + '</div>'
    + sel('r-ecart', 'Délai entre deux repas', H.ecart, ECARTS.map(m => [m, dureeTexte(m).replace(/\u00a0/g, ' ')]), 'reg') + '<p class="hint" id="r-limite">' + esc(limiteTxt(H)) + '</p>';
  return h;
}

/* Assistant sur le téléphone : la clé API personnelle */
const nomModele = n => { const m = (LS.get('tz1:modeles') || {})[n]; return m && m.nom ? m.nom : API.secours[n][1]; };
function reglagesAssistant() {
  const cle = Cle.get(), msg = (SHEET && SHEET.iaMsg) || '';
  let h = '<h3 style="margin-top:22px">Photo d’un repas (facultatif)</h3>';
  if (cle) {
    h += '<p class="hint" style="margin-top:4px">Clé enregistrée sur ce téléphone : <code class="k">' + esc(cle.slice(0, 10)) + '…' + esc(cle.slice(-4)) + '</code></p>'
      + sel('r-ia', 'Modèle utilisé', niveauIA(), [['precis', 'Précis : ' + nomModele('precis')], ['eco', 'Économique : ' + nomModele('eco')]], 'ia')
      + '<p class="hint" id="r-ia-msg" role="status">' + esc(msg) + '</p><div class="acts"><button class="btn line sm" data-a="cle-test">Tester la clé</button><button class="btn quiet sm" data-a="cle-suppr">Retirer la clé</button></div>';
  } else {
    h += '<p class="hint" style="margin-top:4px;max-width:62ch">Pour estimer un repas d’après une photo, l’appli appelle Claude avec une clé API personnelle. Sans clé, tout le reste fonctionne : tu notes tes repas à la main.</p>'
      + '<form data-f="cle" class="ask" style="margin-top:10px"><input class="in" type="password" name="cle" id="r-cle" placeholder="sk-ant-…" aria-label="Clé API Claude" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn">Enregistrer</button></form><p class="hint" id="r-ia-msg" role="status" style="margin-top:8px">' + esc(msg) + '</p>';
  }
  return h + '<p class="hint" style="max-width:62ch">La clé se crée sur <a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noopener noreferrer">platform.claude.com</a>, rubrique API keys. Elle reste sur ce téléphone : elle n’est envoyée qu’à Anthropic, avec tes photos de repas, sans passer par un autre serveur. L’usage est facturé à part, de l’ordre d’un à deux centimes par photo.</p>';
}
FORMS.cle = async f => {
  const v = f.cle.value.trim(), sh = SHEET, dire = t => { if (SHEET !== sh) return; sh.iaMsg = t; const m = $('#r-ia-msg'); if (m) m.textContent = t; };
  if (!/^sk-ant-[A-Za-z0-9_-]{20,}$/.test(v)) return dire('Cette clé ne ressemble pas à une clé API Claude : elle commence par sk-ant-.');
  dire('Vérification de la clé…');
  try { const m = await listerModeles(v); if (!Cle.set(v)) return dire('Ce téléphone refuse d’enregistrer la clé (stockage bloqué).'); LS.set('tz1:modeles', m); }
  catch (e) { return dire(aiErr(e)); }
  await initAI(); if (SHEET === sh) { sh.iaMsg = 'Clé enregistrée. La photo d’un repas est active.'; renderSheet(); } scheduleRender();
};
ACTIONS['cle-test'] = async () => {
  const sh = SHEET, dire = t => { if (SHEET !== sh) return; sh.iaMsg = t; const m = $('#r-ia-msg'); if (m) m.textContent = t; };
  dire('Vérification de la clé…');
  try { const m = await majModeles(true); dire('Clé valide. Modèles disponibles : ' + [m.precis, m.eco].filter(Boolean).map(x => x.nom).join(', ') + '.'); }
  catch (e) { dire(aiErr(e)); }
};
ACTIONS['cle-suppr'] = () => confirmer('Retirer la clé API ?', 'La clé sera effacée de ce téléphone. La photo d’un repas s’arrête, le reste continue de fonctionner.', 'Retirer', () => { Cle.set(''); try { localStorage.removeItem('tz1:modeles'); } catch (e) { /* rien */ } initAI(); toast('Clé retirée'); });
CHANGES.ia = el => { LS.set('tz1:ia', { niveau: el.value === 'eco' ? 'eco' : 'precis' }); };
let INSTALL = null;
const estInstallee = () => !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
ACTIONS.installer = async () => { if (!INSTALL) return; const e = INSTALL; INSTALL = null; try { await e.prompt(); } catch (err) { /* refusé */ } if (SHEET && SHEET.name === 'reglages') renderSheet(); };
CHANGES.reg = el => {
  const id = el.id, v = el.value; let relire = false, heures = false;
  const ok = mutate('profile', p => {
    if (id === 'r-prenom') p.prenom = v.trim().slice(0, 30);
    else if (id === 'r-naissance') { const n = num(v), an = new Date().getFullYear(); if (n && n >= an - 100 && n <= an - 14) p.naissance = Math.round(n); relire = true; }
    else if (id === 'r-taille') { const n = num(v); if (n && n >= 120 && n <= 230) p.taille = Math.round(n); relire = true; }
    else if (id === 'r-rythme') { p.rythme = v; relire = true; }
    else if (id === 'r-activite') { p.activite = v; relire = true; }
    else if (id === 'r-famille') { const n = num(v); if (n && n >= 1 && n <= 10) p.famille = Math.round(n); }
    else if (id === 'r-eau') { const n = num(v); if (n && n >= 1 && n <= 6) p.eau = Math.round(n * 1000 / 250) * 250; }
    else if (id === 'r-hon' || id === 'r-ecart' || id === 'r-coucher' || id.startsWith('r-h-') || id.startsWith('r-f-')) {
      const b = heuresBrutes(p), m = minDe(v), s = id.slice(4); heures = true;
      if (id === 'r-hon') b.on = el.checked;
      else if (id === 'r-ecart') b.ecart = +v;
      else if (m != null) { if (id === 'r-coucher') b.coucher = m; else if (id.startsWith('r-h-')) b.h[s] = m; else b.fin[s] = m; }
      p.heures = b; p.heures = heuresBrutes(p);                                           // remis d'aplomb : un « au plus tard » reste après l'heure habituelle
    }
  }, { quiet: true });
  if (ok && heures) {                                                                     // les champs reprennent les valeurs retenues, sans redessiner toute la feuille
    const H = heuresDe(S.profile), poser = (i, m) => { const c = $('#' + i); if (c) c.value = hhmm(m); };
    for (const s of SLOTS) { poser('r-h-' + s, H[s].h); if (s !== 'din') poser('r-f-' + s, H[s].fin); }
    if (minDe(v) == null && el.type === 'time') el.value = hhmm(id === 'r-coucher' ? H.coucher : id.startsWith('r-h-') ? H[id.slice(4)].h : H[id.slice(4)].fin);
    const l = $('#r-limite'); if (l) l.textContent = limiteTxt(H); scheduleRender();
  }
  if (ok && relire) { TG = computeTargets(S.profile, S.body, TODAY); const c = $('#r-cibles'); if (c) c.textContent = ciblesTxt(TG); }
};
ACTIONS.export = async () => {
  const data = { application: 'Tizi Ana', exporte_le: new Date().toISOString(), profil: S.profile, corps: S.body, menus: S.plan, mes_aliments: S.foods, journal: S.days, tournee: S.rang, taches: S.taches, chansons: S.chansons, scene: S.scene };
  const txt = JSON.stringify(data, null, 1);
  if (AUTONOME) {
    try { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.href = u; a.download = 'tizi-ana-' + TODAY + '.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 5000); LS.set('tz1:export', Date.now()); toast('Sauvegarde enregistrée dans tes téléchargements'); }
    catch (e) { openSheet('texte', { t: 'Mes données', txt }); }
    return;
  }
  let dl = null; try { dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; } catch (e) { dl = null; }
  if (!dl) return openSheet('texte', { t: 'Mes données', txt });
  try { await dl.save({ filename: 'tizi-ana-' + TODAY + '.json', data: txt }); toast('Export enregistré'); }
  catch (e) { const c = e && e.code; if (c === 'declined') return; if (c === 'rate_limited') return toast('Un enregistrement est déjà en cours.'); openSheet('texte', { t: 'Mes données', txt }); }
};

/* ---------- Importer une sauvegarde (données gardées sur l'appareil uniquement) ----------
   Le fichier est relu champ par champ : seuls les champs connus, aux formats attendus, sont repris. */
const ISO = /^\d{4}-\d{2}-\d{2}$/, IDOK = /^[A-Za-z0-9-]{1,40}$/;
const nb = (x, lo, hi) => { const v = typeof x === 'number' ? x : typeof x === 'string' ? num(x) : null; return v != null && isFinite(v) && v >= lo && v <= hi ? v : null; };
const tx = (x, n) => (typeof x === 'string' ? x.slice(0, n) : '');
const idOk = x => (typeof x === 'string' && IDOK.test(x) ? x : newId());
function nettoyerImport(r) {
  if (!r || typeof r !== 'object' || !r.profil || typeof r.profil !== 'object') throw new Error('format');
  const p0 = r.profil, an = new Date().getFullYear(), taille = nb(p0.taille, 120, 230), naissance = nb(p0.naissance, an - 100, an - 14);
  const but = p0.but === 'perdre' || p0.but === 'aucun' ? p0.but : 'stable';
  if (but !== 'aucun' && (!taille || !naissance)) throw new Error('profil');
  const o0 = (p0.obj && typeof p0.obj === 'object' ? p0.obj : {}), obj = { poids: nb(o0.poids, 35, 300), taille: nb(o0.taille, 50, 200) };
  if (ISO.test(o0.date || '')) obj.date = o0.date;
  if (o0.de && ISO.test(o0.de.d || '') && nb(o0.de.v, 30, 300)) obj.de = { d: o0.de.d, v: nb(o0.de.v, 30, 300) };
  const profile = {
    v: 1, prenom: tx(p0.prenom, 30), sexe: p0.sexe === 'h' ? 'h' : 'f', but, activite: ACTIVITES[p0.activite] ? p0.activite : 'assis',
    rythme: RYTHMES[p0.rythme] && (p0.rythme !== 'date' || obj.date) ? p0.rythme : 'doux', adj: 0, obj, eau: nb(p0.eau, 1000, 6000) || 2000,
    famille: Math.round(nb(p0.famille, 1, 10) || 1), depart: ISO.test(p0.depart || '') ? p0.depart : TODAY, amb: AMBIANCES.some(a => a[0] === p0.amb) ? p0.amb : 'b',
  };
  if (taille) profile.taille = Math.round(taille); if (naissance) profile.naissance = Math.round(naissance);
  if (p0.heures && typeof p0.heures === 'object') profile.heures = heuresBrutes({ heures: p0.heures });          // horaires des repas, remis d'aplomb
  if (ISO.test(p0.pause || '')) profile.pause = p0.pause;

  const body = { v: 1, m: {}, b: {} }, c0 = (r.corps && typeof r.corps === 'object' ? r.corps : {});
  for (const d of Object.keys(c0.m || {})) { if (!ISO.test(d) || !c0.m[d]) continue; const m = {}, p = nb(c0.m[d].p, 30, 300), t = nb(c0.m[d].t, 40, 200); if (p != null) m.p = p; if (t != null) m.t = t; if (p != null || t != null) body.m[d] = m; }

  const aDe = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
  const alims = a => (Array.isArray(a) ? a : []).filter(f => aDe(F, f)).slice(0, 30);                       // aliments connus, pour les ingrédients retirés
  const item = it => {
    if (!it || typeof it !== 'object') return null; const k = nb(it.k, 0, 5000); if (k == null) return null;
    const o = { id: idOk(it.id), n: tx(it.n, 120) || 'Aliment', k: Math.round(k), p: nb(it.p, 0, 500) || 0, g: nb(it.g, 0, 1000) || 0, l: nb(it.l, 0, 500) || 0, x: nb(it.x, 0.1, 10) || 1 };
    if (aDe(MEAL, it.mid)) o.mid = it.mid;
    const hr = typeof it.h === 'number' ? nb(it.h, 0, 1439) : null; if (hr != null) { o.h = Math.round(hr); if (it.tard === true) o.tard = true; }          // heure du repas, en minutes depuis minuit ; pris après son heure limite
    const ing = (Array.isArray(it.ing) ? it.ing : []).slice(0, 40).map(v => (Array.isArray(v) ? (aDe(F, v[0]) && nb(v[1], 0, 5000) ? (v[2] ? [v[0], nb(v[1], 0, 5000), 1] : [v[0], nb(v[1], 0, 5000)]) : null) : plusPropre([v])[0] || null)).filter(Boolean);
    if (ing.length) { o.ing = ing; const sans = alims(it.sans).filter(f => ing.some(v => Array.isArray(v) && !v[2] && v[0] === f)); if (sans.length && sans.length < ing.filter(v => Array.isArray(v) && !v[2]).length) o.sans = sans; }
    return o;
  };
  const days = {}, j0 = (r.journal && typeof r.journal === 'object' ? r.journal : {});
  for (const d of Object.keys(j0).slice(0, 5000)) {
    const j = j0[d]; if (!ISO.test(d) || !j || typeof j !== 'object') continue;
    const day = { date: d, meals: {} };
    for (const s of SLOTS.concat(['extra'])) { const a = (Array.isArray(j.meals && j.meals[s]) ? j.meals[s] : []).slice(0, 40).map(item).filter(Boolean); if (a.length) day.meals[s] = a; }
    const eau = nb(j.eau, 0, 10000), ec = nb(j.ec, 1000, 8000); if (eau) day.eau = eau; if (eau && ec) day.ec = Math.round(ec);
    const tf = nb(j.tf, 1, 99), sc = nb(j.sc, 1, 9); if (tf) day.tf = Math.round(tf); if (sc) day.sc = Math.round(sc);          // tâches barrées et séances de création de ce jour-là
    if (j.saute && typeof j.saute === 'object') { const sa = {}; for (const s of SLOTS) if (j.saute[s] && !day.meals[s]) sa[s] = true; if (Object.keys(sa).length) day.saute = sa; }          // repas sautés
    if (j.sans && typeof j.sans === 'object') { const sa = {}; for (const s of SLOTS) { const v = j.sans[s]; if (v && typeof v === 'object' && aDe(MEAL, v.id) && Array.isArray(v.f)) { sa[s] = { id: v.id, f: alims(v.f) }; const pl = plusPropre(v.plus); if (pl.length) sa[s].plus = pl; } } if (Object.keys(sa).length) day.sans = sa; }     // ingrédients retirés ce jour-là
    days[d] = day;
  }

  const plan = { v: 1 }, m0 = (r.menus && typeof r.menus === 'object' ? r.menus : {});
  if (m0.sem && typeof m0.sem === 'object') { const sem = {}; for (const j of JOURS) { const dj = m0.sem[j]; if (!dj || typeof dj !== 'object') continue; const o = {}; for (const c of SLOTS) if (aDe(MEAL, dj[c])) o[c] = dj[c]; if (Object.keys(o).length) sem[j] = o; } if (Object.keys(sem).length) plan.sem = sem; }
  if (m0.sans && typeof m0.sans === 'object') { const sa = {}; for (const id of Object.keys(m0.sans).slice(0, 200)) if (aDe(MEAL, id)) { const f = alims(m0.sans[id]); if (f.length) sa[id] = f; } if (Object.keys(sa).length) plan.sans = sa; }          // ta version des plats
  if (m0.plus && typeof m0.plus === 'object') { const pp = {}; for (const id of Object.keys(m0.plus).slice(0, 200)) if (aDe(MEAL, id)) { const pl = plusPropre(m0.plus[id]); if (pl.length) pp[id] = pl; } if (Object.keys(pp).length) plan.plus = pp; }             // ce que tu ajoutes à tes plats
  if (m0.shop && typeof m0.shop === 'object') {
    plan.shop = { ck: {}, extra: [] };
    for (const k of Object.keys(m0.shop.ck || {}).slice(0, 400)) if (k.length <= 60 && !/^(__proto__|constructor|prototype)$/.test(k) && m0.shop.ck[k]) plan.shop.ck[k] = true;
    for (const e of (Array.isArray(m0.shop.extra) ? m0.shop.extra : []).slice(0, 100)) if (e && tx(e.n, 60)) plan.shop.extra.push({ id: idOk(e.id), n: tx(e.n, 60), ck: !!e.ck });
  }
  const foods = { v: 1, list: (Array.isArray(r.mes_aliments && r.mes_aliments.list) ? r.mes_aliments.list : []).slice(0, MAX_MES).map(r0 => { const it = item(r0); if (!it) return null; const o = { id: it.id, n: it.n, k: it.k, p: it.p, g: it.g, l: it.l }, u = tx(r0.u, 30).trim(); if (u) o.u = u; return o; }).filter(Boolean) };

  const rang = { v: 1, w: {} }, t0 = (r.tournee && typeof r.tournee === 'object' ? r.tournee : {}), w0 = (t0.w && typeof t0.w === 'object' ? t0.w : {});
  for (const k of Object.keys(w0).slice(0, 2000)) if (ISO.test(k) && Array.isArray(w0[k])) rang.w[k] = w0[k].slice(0, 5).map(x => Math.round(nb(x, 0, 9) || 0));
  const e0 = t0.e; if (e0 && typeof e0 === 'object') rang.e = { d: ISO.test(e0.d || '') ? e0.d : null, n: Math.round(nb(e0.n, 0, 100000) || 0), m: Math.round(nb(e0.m, 0, 100000) || 0) };          // registre de la série d'eau

  const dateOu = x => (ISO.test(x || '') ? x : null);
  const taches = { v: 1, l: (Array.isArray(r.taches && r.taches.l) ? r.taches.l : []).slice(0, MAX_TACHES).map(t => {
    if (!t || !tx(t.t, 140).trim()) return null;
    const o = { id: idOk(t.id), t: tx(t.t, 140).trim(), dom: DOMAINE_L[t.dom] ? t.dom : 'perso', q: t.q === 'jour' || t.q === 'sem' ? t.q : 'libre', c: dateOu(t.c) || TODAY };
    if (o.q !== 'libre') { o.d = dateOu(t.d) || TODAY; } if (t.rep === 'j' || t.rep === 's') o.rep = t.rep; if (dateOu(t.f)) o.f = t.f;
    return o;
  }).filter(Boolean) };
  if (r.taches && r.taches.vue === 'domaine') taches.vue = 'domaine';          // son rangement préféré
  const c1 = (r.chansons && typeof r.chansons === 'object' ? r.chansons : {});
  const chansons = { v: 1,
    l: (Array.isArray(c1.l) ? c1.l : []).slice(0, MAX_TITRES).map(c => (c && tx(c.t, 80).trim() ? { id: idOk(c.id), t: tx(c.t, 80).trim(), e: ETAPES.map((_, i) => (Array.isArray(c.e) && c.e[i] ? 1 : 0)), n: tx(c.n, 6000), c: dateOu(c.c) || TODAY } : null)).filter(Boolean),
    idees: (Array.isArray(c1.idees) ? c1.idees : []).slice(0, MAX_IDEES).map(i => { if (!i || (!tx(i.t, 600).trim() && !i.a)) return null; const o = { id: idOk(i.id), t: tx(i.t, 600).trim(), d: dateOu(i.d) || TODAY }; if (i.a) { o.a = 1; o.s = Math.round(nb(i.s, 0, 600) || 0); } return o; }).filter(Boolean) };
  const s1 = (r.scene && typeof r.scene === 'object' ? r.scene : {}), scene = { v: 1, a: {}, p: {}, d: {} };
  for (const fam of Object.keys(GARDE)) {
    for (const x of GARDE[fam]) { const k = fam + ':' + x[0], v = nb(s1.a && s1.a[k], 0, 5000); if (v != null && x[3] > 0) scene.a[k] = Math.round(v); }
    if (s1.p && pieceDe(fam, s1.p[fam])) scene.p[fam] = s1.p[fam];
  }
  if (s1.d && typeof s1.d === 'object') for (const k of Object.keys(s1.d).slice(0, 40)) if (/^[a-z0-9]{1,12}$/.test(k) && dateOu(s1.d[k])) scene.d[k] = s1.d[k];
  return { profile, body, plan, foods, rang, taches, chansons, scene, days };
}

ACTIONS.importer = () => openSheet('importer', {});
SHEETS.importer = s => {
  if (s.data) {
    const d = s.data, np = Object.keys(d.body.m).filter(k => d.body.m[k].p != null).length, nj = Object.keys(d.days).length;
    return { t: 'Vérifie avant d’importer', back: 'import-retour', h: '<div class="rows" style="margin-top:8px"><div class="kv"><span>Carnet</span><b>' + esc(d.profile.prenom || 'sans prénom') + '</b></div><div class="kv"><span>Jours de journal</span><b class="num">' + nj + '</b></div>'
      + '<div class="kv"><span>Tâches</span><b class="num">' + d.taches.l.length + '</b></div><div class="kv"><span>Chansons</span><b class="num">' + d.chansons.l.length + '</b></div><div class="kv"><span>Idées du carnet</span><b class="num">' + d.chansons.idees.length + '</b></div>'
      + (np ? '<div class="kv"><span>Pesées</span><b class="num">' + np + '</b></div>' : '') + '</div>'
      + '<p class="hint" style="margin-top:12px;max-width:62ch">Les mélodies fredonnées ne sont pas dans la sauvegarde : elles restent sur le téléphone où elles ont été enregistrées.</p>'
      + (S.profile ? '<p style="margin-top:12px;max-width:62ch">' + pill('warn', 'Cette sauvegarde remplacera les données de cet appareil') + '</p><p class="hint" style="margin-top:6px">Exporte d’abord tes données actuelles si tu veux les garder.</p>' : ''),
      f: '<button class="btn line" data-a="close">Annuler</button><button class="btn" data-a="import-ok">Importer</button>' };
  }
  return { t: 'Importer une sauvegarde', h: '<p style="padding:10px 0;max-width:62ch">Choisis le fichier exporté depuis les réglages de l’appli (« Exporter mes données »).</p>' + (s.msg ? '<p class="empty">' + esc(s.msg) + '</p>' : '')
    + '<label class="btn wide filebtn">Choisir le fichier<input type="file" accept=".json,application/json,text/plain" id="import-f" data-c="import-f"></label>'
    + '<div class="f" style="margin-top:20px"><label for="import-t">Ou colle ici le texte de la sauvegarde</label><textarea class="in" id="import-t" name="import-t" data-i="import-t" spellcheck="false">' + esc(s.txt || '') + '</textarea></div>', f: '<button class="btn line" data-a="import-lire">Lire ce texte</button>' };
};

function lireImport(txt) {
  const sh = SHEET; if (!sh || sh.name !== 'importer') return;
  try { if (!txt || txt.length > 8e6) throw new Error('taille'); sh.data = nettoyerImport(JSON.parse(txt)); sh.msg = ''; }
  catch (e) { sh.data = null; sh.msg = 'Ce fichier n’est pas une sauvegarde de Tizi Ana, ou il est abîmé.'; }
  renderSheet();
}
INPUTS['import-t'] = el => { SHEET.txt = el.value; };
CHANGES['import-f'] = async el => { const f = el.files && el.files[0]; el.value = ''; if (!f) return; const sh = SHEET; let t = ''; try { t = f.size > 8e6 ? '' : await f.text(); } catch (e) { t = ''; } if (SHEET === sh) lireImport(t); };
ACTIONS['import-lire'] = () => lireImport((SHEET.txt || '').trim());
ACTIONS['import-retour'] = () => { SHEET.data = null; renderSheet(); };
ACTIONS['import-ok'] = () => {
  const d = SHEET && SHEET.data; if (!d || Sync.mode !== 'local') return;
  for (const k of TOP) S[k] = d[k] || null;
  S.days = d.days;
  closeSheet(true); saveMirror();
  TG = computeTargets(S.profile, S.body, TODAY); if (TG) LS.set('tz1:sallevue:' + Sync.key, tourEtat(S, TODAY, TG.eau).idx);     // pas d'annonce de salle pour des applaudissements déjà gagnés
  LS.set('tz1:serievu:' + Sync.key, null);          // ni d'annonce de série pour des jours déjà comptés
  UI.tab = 'accueil'; UI.top = true; render(); toast('Sauvegarde importée');
};

/* ---------- Événements et démarrage ---------- */
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el || el.disabled) return; const fn = ACTIONS[el.dataset.a]; if (fn) fn(el, e); });
document.addEventListener('change', e => { const el = e.target.closest('[data-c]'); if (el && CHANGES[el.dataset.c]) CHANGES[el.dataset.c](el, e); });
document.addEventListener('input', e => { const el = e.target.closest('[data-i]'); if (el && INPUTS[el.dataset.i]) INPUTS[el.dataset.i](el, e); });
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target; if (f.dataset.f && FORMS[f.dataset.f]) FORMS[f.dataset.f](f); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && SHEET) closeSheet(); });
document.addEventListener('visibilitychange', () => { doigt = false; if (!document.hidden && (isoOf(new Date()) !== TODAY || heureVue())) scheduleRender(); });
document.addEventListener('pointerdown', () => { doigt = true; }, true);
for (const ev of ['pointerup', 'pointercancel']) document.addEventListener(ev, () => { doigt = false; }, true);
$('#scroll').addEventListener('scroll', () => { defile = Date.now(); }, { passive: true });
setInterval(heureTic, 60000);

/* ---------- Rappels (appli installée) ----------
   Une appli web fermée ne peut pas sonner seule : un envoi programmé sur GitHub la réveille aux heures prévues, sans rien lui dire.
   C'est le téléphone qui choisit le message (voir sw.js), d'après l'état noté ici à chaque affichage : eau bue, cible d'eau, séances de création de la semaine.
   Le code d'abonnement (adresse de réveil de ce téléphone et clé d'envoi) ne quitte l'appareil que par le presse-papiers, pour être collé dans GitHub. */
const b64uOctets = s => Uint8Array.from(atob(String(s).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const RAPPELS = {
  t: 0,
  adr: n => 'https://tizi-ana.invalid/' + n + '.json',
  possible() { return AUTONOME && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && 'caches' in window && !!(window.crypto && crypto.subtle); },
  conf() { const c = LS.get('tz1:rappels'); return c && c.k && c.k.d && c.k.x && c.k.y ? c : null; },
  actif() { const c = this.conf(); return !!(c && c.e) && this.possible() && Notification.permission === 'granted'; },
  async lire(n) { try { const r = await (await caches.open('etat-tizi-ana')).match(this.adr(n)); return r ? await r.json() : null; } catch (e) { return null; } },
  async ecrire(n, v) { try { const c = await caches.open('etat-tizi-ana'); if (v == null) await c.delete(this.adr(n)); else await c.put(this.adr(n), new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } })); return true; } catch (e) { return false; } },
  /* Ce que le téléphone doit savoir pour choisir son message quand l'appli est fermée. */
  etat() {
    const cibles = {}; for (let i = 0; i < 10; i++) { const d = addDays(TODAY, i); cibles[d] = (S.days[d] && S.days[d].ec) || cibleEau(d); }
    const e = SERIES.eau, s = SERIES.crea;
    return { v: 1, maj: Date.now(), jour: TODAY, bu: e.bu, cibles, base: TG.eau, eau: { n: e.n, auj: e.auj }, sem: mondayOf(TODAY), faites: s.faites, prevues: s.prevues, crea: { n: s.n, auj: s.auj } };
  },
  noter() { clearTimeout(this.t); if (this.actif()) this.t = setTimeout(() => { if (!(SERIES && TG && S.profile)) return; this.ecrire('etat', this.etat()); this.ranger(); }, 500); },
  /* Une notification devenue fausse ne reste pas affichée : celle de l'eau quand la cible est atteinte, celle de la création quand les deux séances sont faites. */
  async ranger() { try { const reg = await navigator.serviceWorker.ready; for (const [tag, fini] of [['eau', SERIES.eau.auj], ['crea', SERIES.crea.auj]]) if (fini) for (const n of await reg.getNotifications({ tag })) n.close(); } catch (e) { /* rien à ranger */ } },
  /* Verres déclarés depuis une notification (« J'ai bu un verre ») : ajoutés au journal dès que l'appli est ouverte. */
  async reprendre() {
    if (!this.possible() || !S.profile || !TG || !canWrite()) return;
    const v = await this.lire('verres'); if (!v) return;
    let n = 0;
    for (const d of Object.keys(v)) {
      const k = Math.min(40, Math.round(+v[d]) || 0); if (!ISO.test(d) || k < 1) continue;
      if (mutate('days/' + d, day => { day.eau = Math.min(10000, (day.eau || 0) + k * 250); day.ec = day.ec || cibleEau(d); })) n += k;
    }
    await this.ecrire('verres', null);
    if (n) toast(pl(n, 'verre ajouté', 'verres ajoutés') + ' depuis tes notifications');
  },
  code() { const c = this.conf(); return c && c.e ? btoa(JSON.stringify({ v: 1, e: c.e, k: c.k })) : ''; },
  /* Au démarrage : l'abonnement existe-t-il toujours ? S'il a changé, le code à coller dans GitHub aussi. */
  async verifier() {
    const c = this.conf(); if (!c || !c.e || !this.possible()) return;
    try {
      const abo = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
      if (abo && abo.endpoint === c.e) return;
      c.e = abo ? abo.endpoint : null; c.change = Date.now(); LS.set('tz1:rappels', c);
      scheduleRender();                                                // l'accueil le signale, tant que ce n'est pas réglé
    } catch (e) { /* vérification impossible pour l'instant */ }
  },
};
function reglagesRappels(sh) {
  let h = '<h3 style="margin-top:22px">Rappels sur ce téléphone</h3>';
  if (!RAPPELS.possible()) return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Les rappels demandent l’appli installée sur un téléphone Android et ouverte depuis son icône.</p>';
  const c = RAPPELS.conf(), msg = sh.rpMsg || '';
  if (Notification.permission === 'denied') return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Les notifications de Tizi Ana sont bloquées sur ce téléphone. Autorise-les dans les réglages du téléphone (Applications, Tizi Ana, Notifications), puis reviens ici.</p>';
  if (!RAPPELS.actif()) return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Tizi Ana peut te prévenir quand il te reste de l’eau à boire, le soir quand ta série du jour est en jeu, et le vendredi s’il te manque une séance de création.' + (c && c.change ? ' L’abonnement de ce téléphone a expiré : réactive les rappels, puis fais recopier le nouveau code.' : '') + '</p>'
    + '<p class="hint" id="r-rp-msg" role="status">' + esc(msg) + '</p><div class="acts"><button class="btn line" data-a="rappels-on">' + ic('bell', 's') + 'Activer les rappels</button></div>';
  if (sh.rpRecu === undefined) { sh.rpRecu = null; RAPPELS.lire('recu').then(r => { if (SHEET === sh) { sh.rpRecu = (r && r.t) || 0; if (sh.rpRecu) renderSheet(); } }); }
  const recu = sh.rpRecu ? new Date(sh.rpRecu) : null;
  return h + '<p class="hint" style="margin-top:4px;max-width:62ch">Ce téléphone accepte les notifications de Tizi Ana. ' + (recu ? 'Dernier rappel reçu le ' + fmtJ(isoOf(recu), { weekday: 'long', day: 'numeric', month: 'long' }) + ' à ' + String(recu.getHours()).padStart(2, '0') + ' h ' + String(recu.getMinutes()).padStart(2, '0') + '.' : 'Aucun rappel reçu pour l’instant.') + '</p>'
    + '<div class="acts"><button class="btn line sm" data-a="rappels-essai" data-q="eau">Essayer : eau</button><button class="btn line sm" data-a="rappels-essai" data-q="serie">Essayer : série</button><button class="btn line sm" data-a="rappels-essai" data-q="crea">Essayer : création</button></div>'
    + '<p class="hint" style="margin-top:14px;max-width:62ch">Pour que les rappels arrivent quand l’appli est fermée, ce code doit être collé une fois dans l’espace en ligne de l’appli, par la personne qui l’a installée.' + (c.change ? ' <b>Le code a changé</b> : il faut le recopier.' : '') + ' Il ne sert qu’à réveiller cette appli. Garde-le pour toi.</p>'
    + '<p class="hint" id="r-rp-msg" role="status">' + esc(msg) + '</p><div class="acts"><button class="btn sm" data-a="rappels-code">Copier le code</button><button class="btn quiet sm" data-a="rappels-off">Désactiver les rappels</button></div>';
}
const direRappels = m => { if (SHEET && SHEET.name === 'reglages') { SHEET.rpMsg = m; renderSheet(); } };
ACTIONS['rappels-on'] = async () => {
  if (!RAPPELS.possible()) return;
  try {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return direRappels(perm === 'denied' ? '' : 'Autorisation non donnée : touche « Autoriser » quand le téléphone le demande.');
    direRappels('Activation en cours…');
    const reg = await navigator.serviceWorker.ready;
    let c = RAPPELS.conf();
    if (!c) { const paire = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']), j = await crypto.subtle.exportKey('jwk', paire.privateKey); c = { k: { d: j.d, x: j.x, y: j.y } }; }
    const pub = Uint8Array.from([4, ...b64uOctets(c.k.x), ...b64uOctets(c.k.y)]);
    let abo = await reg.pushManager.getSubscription();
    const meme = abo && abo.options && abo.options.applicationServerKey && String(new Uint8Array(abo.options.applicationServerKey)) === String(pub);
    if (abo && !meme) { await abo.unsubscribe(); abo = null; }
    if (!abo) abo = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: pub });
    c.e = abo.endpoint; c.t = Date.now(); delete c.change; LS.set('tz1:rappels', c);
    RAPPELS.noter(); scheduleRender(); direRappels('Rappels activés sur ce téléphone. Il reste à copier le code ci-dessous.');
  } catch (e) { direRappels('Activation impossible pour l’instant. Vérifie ta connexion, puis réessaie.'); }
};
ACTIONS['rappels-essai'] = async el => {
  try {
    if (SERIES && TG) await RAPPELS.ecrire('etat', RAPPELS.etat());
    const reg = await navigator.serviceWorker.ready; reg.active.postMessage({ rappels: 'essai', quoi: el.dataset.q === 'eau' ? true : el.dataset.q });
    const q = el.dataset.q, s = SERIES || {};
    direRappels(q === 'crea' && s.crea && s.crea.auj ? 'Tes deux séances de création sont faites : pas de rappel à montrer.' : q === 'serie' && s.eau && (s.eau.auj || !s.eau.n) ? (s.eau.auj ? 'Ta cible d’eau est atteinte : le rappel de série ne partirait pas ce soir.' : 'Pas de série en cours : c’est le rappel d’eau habituel qui s’affiche.') : 'Notification envoyée : regarde en haut de ton écran.');
  } catch (e) { direRappels('Essai impossible pour l’instant.'); }
};
ACTIONS['rappels-code'] = async () => {
  const code = RAPPELS.code(); if (!code) return;
  try { await navigator.clipboard.writeText(code); const c = RAPPELS.conf(); if (c.change) { delete c.change; LS.set('tz1:rappels', c); scheduleRender(); } direRappels('Code copié. Il se colle dans le secret RAPPELS de l’espace en ligne de l’appli.'); }
  catch (e) { openSheet('texte', { t: 'Code des rappels', txt: code }); }
};
ACTIONS['rappels-off'] = () => confirmer('Désactiver les rappels ?', 'Ce téléphone ne recevra plus de notification de Tizi Ana. Tes séries continuent dans l’appli.', 'Désactiver', async () => {
  try { const abo = await (await navigator.serviceWorker.ready).pushManager.getSubscription(); if (abo) await abo.unsubscribe(); } catch (e) { /* déjà désabonné */ }
  try { localStorage.removeItem('tz1:rappels'); } catch (e) { /* rien */ }
  for (const n of ['etat', 'envois', 'recu']) await RAPPELS.ecrire(n, null);
  toast('Rappels désactivés'); if (SHEET && SHEET.name === 'reglages') renderSheet();
});

function start(saved) {
  $('#gear').innerHTML = ic('settings');
  $('#tabs').innerHTML = TABS.map(t => '<button data-a="go" data-tab="' + t[0] + '">' + ic(t[2]) + '<span>' + t[1] + '</span></button>').join('');
  if (saved && saved.ui) for (const k of Object.keys(UI)) if (saved.ui[k] !== undefined) UI[k] = saved.ui[k];
  const h = location.hash.replace('#', ''); if (TABS.some(t => t[0] === h)) UI.tab = h;
  appliquerAmbiance(); render(); initSync(); initAI();
  MELODIES.ouvrir(); reprendreMinuteur();
  if (AUTONOME) demarrerAppli();
}
/* Appli installée : fonctionnement hors ligne, stockage durable, proposition d'installation. */
function demarrerAppli() {
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); INSTALL = e; if (SHEET && SHEET.name === 'reglages') renderSheet(); });
  window.addEventListener('appinstalled', () => { INSTALL = null; toast('Tizi Ana est installée sur ton écran d’accueil'); });
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) { /* non géré */ }
  if (!('serviceWorker' in navigator) || !(location.protocol === 'https:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) return;
  const avait = !!navigator.serviceWorker.controller; let fait = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!avait || fait) return; fait = true;                           // une nouvelle version vient de s'activer
    if (!SHEET && !typing() && !ENREG) location.reload(); else toast('Nouvelle version prête : elle s’affichera à la prochaine ouverture.');
  });
  navigator.serviceWorker.register('sw.js').catch(() => { /* hors ligne ou navigation privée : l'appli marche quand même */ });
  navigator.serviceWorker.ready.then(r => { setTimeout(() => { if (r.active) r.active.postMessage({ images: true }); }, 4000); }).catch(() => { /* pas de fonctionnement hors ligne ici */ });          // décors et tenues gardés pour le hors-ligne
  // rappels : verres déclarés depuis une notification, ouverture sur la bonne rubrique, abonnement toujours valable
  navigator.serviceWorker.addEventListener('message', e => { const d = e.data || {}; if (d.rappels === 'verres') RAPPELS.reprendre(); else if (d.rappels === 'ouvrir' && !SHEET) go(d.tag === 'crea' ? 'chansons' : 'accueil'); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) RAPPELS.reprendre(); });
  setTimeout(() => { RAPPELS.reprendre(); RAPPELS.verifier(); }, 900);
}
if (window.claude && window.claude.hot && window.claude.hot.snapshot) window.claude.hot.snapshot(() => ({ ui: { tab: UI.tab, repas: UI.repas, moi: UI.moi, jour: UI.jour, menuJour: UI.menuJour, plage: UI.plage } }));
if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start); else start((window.claude && window.claude.hot && window.claude.hot.data) || {});
