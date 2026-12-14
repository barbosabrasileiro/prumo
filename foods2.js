/* Banco de alimentos 2 (v2.3). Valores por 100 g, aproximados (base TACO/TBCA e rótulos comuns); confira o rótulo do seu produto.
   Formato: nome|kcal|P|C|G|fibra|unidade|g da unidade|medidas|buscas. IDs 'y0…' (não alterar a ordem: favoritos e ajustes usam o ID). */
(()=>{const MX={R:'colher de sopa:25;colher de servir:60;concha pequena:70;concha média:110;concha grande:150;xícara:160;prato raso:220',B:'colher de sopa:20;colher de servir:55;concha pequena:70;concha média:100;concha grande:140;xícara:160;prato raso:250',M:'colher de sopa:25;colher de servir:70;concha pequena:80;concha média:120;concha grande:160;xícara:140;prato raso:250',F:'colher de sopa:20;colher de servir:40;concha pequena:30;concha média:50;concha grande:70;xícara:100;prato raso:150',L:'copo:200;xícara:180;garrafa:500',Q:'colher de sopa:30;colher de chá:10',P:'colher de sopa:30;colher de servir:60;concha média:100;xícara:200;prato raso:250',S:'concha média:140;concha grande:200;prato fundo:300;xícara:200',C:'colher de sopa:10;xícara:150'};
FOODS.push(...`Purê de batata|90|1.9|13.5|3.5|1.3|colher de servir|60|P|pure de batata pure
Purê de batata sem leite e sem manteiga|66|1.7|15|0.1|1.3|colher de servir|60|P|pure de batata light
Purê de batata-doce|90|1.3|19|1.3|2.2|colher de servir|60|P|pure de batata doce
Purê de mandioca|135|0.9|25|3.5|1.8|colher de servir|60|P|pure de aipim macaxeira
Purê de abóbora|45|1|9|0.9|1.6|colher de servir|60|P|pure de jerimum
Purê de mandioquinha|95|1|18|2.5|1.8|colher de servir|60|P|pure de batata baroa
Batata assada|93|2.3|21.5|0.1|2.2|unidade média|130||batata inglesa forno
Batata-doce assada|90|1.5|21|0.1|2.5|unidade média|150||batata doce forno
Batata rústica assada com azeite|130|2.4|20|4.5|2.5|porção|150||batata rustica
Batata palha|540|5.5|56|33|4|punhado|20||
Batata sauté|110|2|17|4|1.8|porção|100||batata salteada
Mandioca frita|285|1.4|38|14|2.5|porção|100||aipim frito macaxeira frita
Mandioquinha cozida|80|0.9|19|0.2|1.8|porção|100||batata baroa cozida
Cará cozido|118|2.3|28|0.1|2|porção|100||
Polenta cozida|65|1.5|14|0.5|1|fatia|80||angu
Polenta frita|195|2.5|25|9|1.5|unidade|50||
Nhoque de batata|140|3.4|28|1.3|1.5|prato|250||gnocchi
Nhoque ao molho de tomate|120|3|22|2.2|1.5|prato|250||gnocchi
Tapioca com queijo|250|8|36|8|0.2|unidade|90||
Tapioca com ovo|215|7.5|33|5.5|0.2|unidade|90||
Tapioca com coco|270|2|40|11|1.5|unidade|80||
Tapioca com frango e requeijão|215|10|30|6|0.3|unidade|120||
Crepioca|190|8|23|7|0.3|unidade|110||crepe tapioca ovo
Arroz branco refogado|155|2.8|28|3.3|1.6|||R|
Arroz parboilizado cozido|123|2.5|26.5|0.3|1.5|||R|
Arroz com brócolis|150|3|26|3.5|2|||R|
Arroz à grega|155|3|27|3.5|1.7|||R|arroz a grega
Arroz de forno|180|7|22|7|1|porção|150||
Risoto de frango|160|6.5|21|5|0.6|prato|250||risotto
Quinoa cozida|120|4.4|21|1.9|2.8|||C|
Quinoa em grãos (crua)|368|14|64|6|7|colher de sopa|12||
Cuscuz marroquino cozido|112|3.8|23|0.2|1.4|||C|
Macarrão instantâneo preparado|110|2.8|16|4.2|0.8|pacote preparado|350||miojo lamen
Espaguete ao alho e óleo|165|4.5|25|5|1.5|prato|250||macarrao alho oleo
Macarrão ao molho branco|180|5.5|22|8|1|prato|250||
Macarrão de arroz cozido|110|1.8|24|0.2|1|||M|
Lasanha de frango e queijo|150|9|13|7|0.8|pedaço|250||
Panqueca de carne|190|10|20|8|1|unidade|80||
Escondidinho de carne com purê|170|9|17|7|1.5|porção|200||
Feijão branco cozido|100|6.5|17.5|0.4|6.2|concha|100|B|
Feijão fradinho cozido|110|7|19|0.7|6.5|concha|100|B|
Feijão tropeiro|150|7|15|7|5|concha|120||
Tutu de feijão|140|5|15|6.5|5|concha|120||
Baião de dois|160|7|22|5|3.5|porção|150||
Ervilha cozida|80|5.4|14|0.4|5.5|colher de sopa|20||
Hummus|177|8|14|10|6|colher de sopa|25||homus pasta de grao de bico
Tofu|76|8|1.9|4.8|0.3|fatia|80||queijo de soja
Proteína de soja texturizada (seca)|330|50|32|1|17|colher de sopa|8||pts carne de soja
Proteína de soja texturizada hidratada|100|15|9|0.4|5|porção|100||pts
Farelo de aveia|246|17|66|7|15|colher de sopa|10||
Farinha de aveia|370|13|66|7|9|colher de sopa|10||
Muesli|360|10|66|6|8|colher de sopa|15||
Flocos de milho|370|7|84|0.8|2.5|xícara|30||corn flakes sucrilhos
Flocão de milho (seco)|360|7|79|1.5|5|colher de sopa|15||cuscuz
Farinha de mandioca|365|1.2|88|0.3|6.5|colher de sopa|12||
Farinha de trigo|360|9.8|75|1.4|2.3|colher de sopa|10||
Farinha de arroz|360|6|80|1|1|colher de sopa|10||
Farinha de amêndoas|575|21|20|50|10|colher de sopa|8||
Amido de milho|361|0.3|88|0|0|colher de sopa|8||maisena
Polvilho doce|351|0.4|87|0.2|0.5|colher de sopa|10||
Linhaça (semente)|495|14|43|32|33|colher de sopa|10||
Chia (semente)|486|17|42|31|34|colher de sopa|12||
Gergelim|584|21|23|50|12|colher de sopa|9||
Semente de girassol|584|21|20|51|9|colher de sopa|10||
Semente de abóbora|559|30|11|49|6|colher de sopa|10||
Coco ralado|450|6.5|23|42|9|colher de sopa|8||
Pistache|560|20|28|45|10|punhado|30||
Avelã|628|15|17|61|10|punhado|30||
Mix de castanhas|600|18|20|50|7|punhado|30||
Pão de cachorro-quente|270|8.5|50|3.8|2|unidade|50||pao hot dog
Pão sírio|275|9|56|1.2|2.2|unidade|60||pao pita
Pão de leite|310|8.5|54|6|2|unidade|50||
Pão de forma integral|250|9.5|47|3.5|6.5|fatia|25||
Torrada|390|11|72|6|4.5|unidade|8||
Croissant|406|8|45|21|2.5|unidade|60||
Broa de milho|320|6|65|3|3.5|unidade|40||
Bisnaguinha|300|8|55|4|2|unidade|25||
Wrap (tortilla de trigo)|310|8|52|7|3|unidade|45||tortilha
Pão de alho|360|8|40|18|2|unidade|60||
Misto quente|290|13|28|14|1.2|unidade|120||sanduiche misto
Sanduíche natural de frango|170|10|20|5|2|unidade|150||
Wrap de frango|200|12|22|7|2|unidade|180||
Cachorro-quente completo|230|9|22|12|1|unidade|180||hot dog
X-burguer|270|14|24|13|1|unidade|220||hamburguer lanche
Hambúrguer artesanal (sanduíche)|250|14|20|12|1|unidade|250||
Biscoito maisena|440|7|77|11|2|unidade|6||
Biscoito de polvilho|450|1|80|13|1|punhado|30||
Biscoito água e sal|430|10|68|13|2.5|unidade|6||
Bolacha de arroz|390|8|82|3|2|unidade|9||galete
Barra de proteína|380|30|35|13|5|unidade|45||
Pipoca de pipoqueira|390|12|78|4|13|xícara|8||
Pipoca de micro-ondas|470|9|57|23|10|xícara|8||
Bolo de chocolate|400|6|55|18|2|fatia|60||
Bolo de cenoura|380|5|55|16|1|fatia|60||
Bolo de fubá|360|6|55|13|1.5|fatia|60||
Brigadeiro|410|5|62|16|1|unidade|18||
Pudim de leite|190|5|28|7|0|fatia|100||
Mousse de chocolate|240|4|26|13|1|porção|100||
Gelatina pronta|62|1.5|14|0|0|pote|120||
Gelatina diet|10|1.7|0.5|0|0|pote|120||
Picolé de fruta|80|0.4|19|0.1|0.3|unidade|60||sorvete de fruta
Açaí na tigela com granola e banana|140|2|24|4|3.5|tigela|300||
Achocolatado em pó|375|4.5|88|2|5|colher de sopa|10||nescau toddy
Creme de avelã|540|6|58|31|3|colher de sopa|15||nutella
Leite de coco|190|2|3|20|0|colher de sopa|15||
Chocolate 50% cacau|540|6|55|32|4|quadradinho|10||
Chocolate meio amargo|515|5.5|58|30|4|quadradinho|10||
Cacau em pó 100%|230|20|58|14|33|colher de sopa|7||
Açúcar mascavo|368|0.3|94|0|0|colher de sopa|15||
Açúcar demerara|385|0|99|0|0|colher de chá|5||
Adoçante em pó (sachê)|380|0|95|0|0|sachê|0.8||
Xilitol|240|0|100|0|0|colher de chá|4||
Eritritol|20|0|100|0|0|colher de chá|4||
Melado|290|0|75|0|0|colher de sopa|20||
Tahine|595|17|21|54|9|colher de sopa|15||pasta de gergelim
Pasta de amêndoas|610|21|19|55|10|colher de sopa|15||
Guacamole|155|2|9|13|5|colher de sopa|25||
Requeijão light|170|10|4|12|0|colher de sopa|30|Q|
Queijo coalho grelhado|310|22|2|23|0|espeto|50||
Queijo provolone|350|26|2|27|0|fatia|20|Q|
Queijo cheddar|400|25|1.5|33|0|fatia|20||
Queijo muçarela de búfala|280|17|1|23|0|bola|25||
Salame|420|25|2|34|0|fatia|8||
Skyr|65|11|4|0.2|0|pote|140||iogurte islandes
Iogurte proteico|60|10|4|0.5|0|pote|170||
Iogurte com polpa de fruta|85|3|14|2|0|pote|170||
Leite sem lactose|60|3.1|4.7|3.2|0|copo|200|L|
Leite de amêndoas|17|0.6|0.6|1.1|0|copo|200|L|
Leite de soja|45|3.5|2.5|2|0.3|copo|200|L|
Leite de aveia|45|1|7|1.5|0.8|copo|200|L|
Leite em pó integral|497|26|39|27|0|colher de sopa|10||
Leite em pó desnatado|362|35|53|1|0|colher de sopa|10||
Whey protein isolado (pó)|370|88|2|1|0|dose|30||
Caseína (pó)|360|78|5|2|0|dose|30||
Albumina (pó)|380|80|5|0.5|0|colher de sopa|10||
Proteína vegetal em pó|380|75|8|7|2|dose|30||proteina de ervilha
Colágeno hidrolisado (pó)|360|90|0|0|0|colher de sopa|10||
Creatina (pó)|0|0|0|0|0|colher de chá|3||
Maltodextrina|380|0|95|0|0|colher de sopa|15||
Coxa de frango assada sem pele|165|26|0|6.5|0|unidade|80||
Coxa de frango assada com pele|215|26|0|12|0|unidade|90||
Asa de frango frita|290|24|3|20|0|unidade|35||
Filé de frango à parmegiana|210|20|10|10|0.5|filé|150||
Strogonoff de carne|160|13|5|10|0.4|concha|100||
Bife à milanesa|280|22|13|15|0.6|unidade|100||
Carne de panela|190|25|3|8|0.4|porção|100||carne cozida
Carne assada|210|30|0|9.5|0|fatia|60||
Maminha grelhada|215|29|0|10|0|porção|100||
Filé mignon grelhado|220|32|0|9|0|porção|100||
Lagarto cozido|190|32|0|6|0|porção|100||
Músculo cozido|190|31|0|6.5|0|porção|100||
Carne-seca cozida|250|35|0|12|0|porção|100||charque
Linguiça de porco grelhada|290|18|0.5|24|0|unidade|80||linguica toscana
Linguiça de frango|190|15|2|13|0|unidade|80||
Bisteca de porco grelhada|280|26|0|19|0|unidade|100||
Pernil assado|260|26|0|17|0|porção|100||
Costelinha de porco assada|330|22|0|27|0|porção|100||
Torresmo|550|27|0|48|0|porção|30||
Almôndega de carne|200|14|8|13|0.5|unidade|30||
Nuggets de frango|265|14|17|16|1|unidade|20||nugget
Kibe frito|260|14|22|13|2|unidade|60||quibe
Esfiha de carne|250|10|30|10|1.5|unidade|70||
Pastel de queijo frito|340|9|30|21|1|unidade|80||
Pastel de carne frito|330|9|30|20|1|unidade|80||
Empada de frango|330|8|30|20|1|unidade|50||
Pizza de calabresa|270|11|30|12|1.5|fatia|110||
Pizza de frango com catupiry|260|11|29|11|1.5|fatia|110||
Merluza assada|120|22|0|3|0|filé|120||pescada
Bacalhau cozido|130|29|0|1|0|porção|100||
Sardinha grelhada|180|25|0|9|0|unidade|60||
Sardinha em lata (molho de tomate)|150|16|2|8|0|lata|84||
Atum fresco grelhado|150|29|0|3|0|filé|120||
Peixe empanado frito|250|20|10|14|0.5|filé|100||
Moqueca de peixe|120|12|3|7|0.5|concha|150||
Kani kama (surimi)|95|7|15|0.5|0|unidade|15||
Camarão frito|230|20|8|13|0.3|porção|100||
Ovo de codorna|158|13|0.4|11|0|unidade|10||
Omelete de claras|60|10|1|1.5|0|omelete (3 claras)|100||
Sushi (uramaki)|145|5|25|2.5|0.5|unidade|30||
Sashimi de salmão|140|20|0|6|0|fatia|20||
Yakisoba|150|6|20|5|1.5|prato|300||
Espetinho de carne bovina|220|24|1|13|0|espeto|80||churrasco
Espetinho de frango|160|24|1|6|0|espeto|80||churrasco
Vinagrete|40|0.8|5|2|1|colher de sopa|20||
Banana-maçã|87|1.8|22|0.1|2|unidade|90||
Tangerina (mexerica)|38|0.8|9.6|0.1|1|unidade|130||mexerica poncan
Limão (suco)|22|0.4|7|0.1|0.1|colher de sopa|15||
Goiaba branca|52|0.9|12.4|0.5|6.3|unidade|170||
Caqui|71|0.6|19|0.1|6.5|unidade|170||
Figo|41|1|10.2|0.3|1.8|unidade|50||
Ameixa seca|240|2.2|64|0.4|7|unidade|8||
Damasco seco|240|3.4|63|0.5|7|unidade|8||
Tâmara|280|2.5|75|0.4|8|unidade|8||
Acerola|33|0.9|8|0.2|1.5|unidade|12||
Mirtilo|57|0.7|14.5|0.3|2.4|punhado|50||blueberry
Jaca|88|1.4|22|0.3|2.6|porção|100||
Mamão formosa|45|0.8|11.6|0.1|1.8|fatia|170||
Salada de frutas|50|0.6|12.5|0.2|1.2|taça|150||
Suco de abacaxi natural|45|0.5|11|0.1|0.2|copo|200|L|
Suco verde|30|1|6|0.2|1|copo|300|L|
Vitamina de banana com leite|90|3|16|2|1|copo|300|L|
Suco em pó diet preparado|4|0|0.8|0|0|copo|200|L|
Guaraná|40|0|10|0|0|lata|350|L|
Refrigerante zero (guaraná, limão)|0.4|0|0.1|0|0|lata|350|L|
Cappuccino (pó, preparado)|60|1.5|9|2|0|xícara|150|L|
Achocolatado pronto (leite com chocolate)|75|3|11|2.3|0|copo|200|L|
Chá mate|2|0|0.5|0|0|copo|200|L|
Destilado (vodka, whisky, cachaça)|230|0|0|0|0|dose|50||
Caipirinha|110|0.1|11|0|0|copo|200|L|
Espumante|80|0.2|3|0|0|taça|100||
Cerveja sem álcool|25|0.3|5.5|0|0|lata|350|L|
Agrião|17|2.7|2.3|0.2|2.1|xícara|30||
Acelga crua|21|1.4|4.6|0.2|1.1|xícara|30||
Couve crua|27|2.9|4.3|0.5|3.1|folha|20||
Repolho roxo|31|1.4|7|0.2|2.1|xícara|40||
Quiabo cozido|28|1.9|5.5|0.2|4.3|colher de sopa|20||
Berinjela cozida|19|0.7|4.5|0.2|2.5|porção|100||
Berinjela grelhada|40|1|5|2|2.5|porção|100||
Pimentão|21|1.1|4.9|0.2|2.2|unidade|120||
Palmito|24|2.2|4.4|0.4|1.8|unidade|40||
Aspargo cozido|22|2.4|3.7|0.2|1.8|porção|100||
Rabanete|14|1.4|3|0.1|1.6|unidade|15||
Salsão|16|0.7|3|0.2|1.6|talo|40||aipo
Alho|130|6|28|0.5|4.3|dente|3||
Azeitona|145|1|4|15|3|unidade|4||
Tomate cereja|20|0.9|3.9|0.2|1.2|unidade|15||
Extrato de tomate|61|2.4|12|0.5|2|colher de sopa|20||
Abóbora cabotiá cozida|48|1.4|10.8|0.7|2.2|porção|100||abobora japonesa
Legumes cozidos no vapor|35|2|6.5|0.3|2.5|porção|100||
Salada de maionese|150|2|12|10|1.5|colher de servir|60||
Salada de repolho e cenoura|40|1|7|1|2|porção|80||coleslaw
Tabule|120|2.5|14|6|3|colher de servir|60||
Sopa de legumes|40|1.5|7|0.8|1.2|concha|200|S|
Caldo verde|60|2.5|7|2.5|1.5|concha|200|S|
Canja de galinha|55|4.5|6|1.2|0.5|prato fundo|300|S|
Creme de abóbora|55|1|9|1.5|1.5|concha|200|S|
Sopa de feijão|70|3.5|10|1.5|3|concha|200|S|
Mingau de aveia|85|3.4|12|2.6|1|tigela|250||
Panqueca americana|230|6|33|8|1|unidade|60||
Pamonha|175|3|29|5.5|1.5|unidade|120||
Canjica|150|3|29|3|1|porção|150||
Óleo de coco|862|0|0|99.9|0|colher de sopa|13||
Mostarda|60|3.7|6|3.3|3|colher de sopa|15||
Molho barbecue|150|0.8|36|0.5|0.5|colher de sopa|15||
Molho de pimenta|12|0.6|2|0.2|1|colher de chá|5||
Vinagre|19|0|0.6|0|0|colher de sopa|15||
Molho pesto|430|5|5|43|2|colher de sopa|15||
Maionese light|120|0.5|8|10|0|colher de sopa|15||`.split('\n').map((l,i)=>{const a=l.split('|');return{id:'y'+i,n:a[0],k:+a[1],p:+a[2],c:+a[3],f:+a[4],b:+a[5],u:a[6]||'',ug:+a[7]||0,x:MX[a[8]]||'',y:0,al:a[9]||''}}));
const AL2={"Mandioca cozida": "aipim macaxeira", "Batata cozida": "batata inglesa", "Mamão papaia": "mamao papaya", "Tapioca (goma hidratada)": "beiju goma", "Cuscuz de milho cozido": "cuscuz", "Aveia em flocos": "aveia", "Iogurte natural integral": "iogurte", "Queijo parmesão ralado": "parmesao", "Chá sem açúcar": "cha mate verde", "Água de coco": "coco", "Abacate": "avocado", "Peito de peru": "blanquet", "Cottage": "queijo cottage", "Whey protein (pó)": "suplemento proteina", "Pasta de amendoim": "amendoim manteiga", "Frango desfiado cozido": "frango", "Linguiça calabresa": "linguica", "Maçã": "maca", "Pão de queijo": "pao de queijo mineiro", "Açaí (polpa sem açúcar)": "acai"};FOODS.forEach(f=>{if(AL2[f.n])f.al=(f.al||'')+' '+AL2[f.n]});})();
