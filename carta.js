const CARTA = {
  bebestibles: [
    { id: 'cafe', t: 'Café de especialidad', nota: 'Pide tu preparación en formato frío por $500 más.', lista: [
      ['Espresso', 2500], ['Americano', 2800], ['Macchiato', 2900], ['Cappuccino', 3500],
      ['Latte', 3700], ['Mochaccino', 4000], ['Affogato', 4500] ] },
    { id: 'filtrado', t: 'Café filtrado', nota: 'Consulta por la variedad de grano disponible.', lista: [
      ['Chemex, prensa francesa, Aeropress, V60 o sifón', 5000] ] },
    { id: 'alquimista', t: 'Preparaciones del alquimista', destacado: {
        n: 'Pociones del alquimista', p: 6500, fotos: ['elixir-metamorfo', 'elixir-vitalis'],
        relato: 'Como aprendiz del alquimista, eliges una de las dos recetas sagradas y la completas tú mismo, mezclando jugos y esencias en matraces y tubos de ensayo.',
        opciones: [
          ['Elixir Metamorfo', 'Su color se transforma ante tus ojos. Sirup de lavanda y romero, sirup de butterfly pea, zumo de limón, agua gasificada y hielo.'],
          ['Elixir Vitalis', 'Rojo profundo, para sentir el pulso de la vida. Espresso doble, sirup de hibisco, laurel y romero, mermelada de frutillas de la casa, zumo de limón, agua gasificada y hielo.'] ] },
      platos: [
        { n: 'Poción Felices por Siempre', p: 6200, f: 'felices-por-siempre', tmp: 'frio', r: 'Extra concentrada, para ti y tu verdadero amor: si uno de los dos la bebe, ambos se benefician.', i: 'Syrup de blue raspberry, limón, jengibre y menta.' },
        { n: 'Aliento de Dragón', p: 5500, f: 'aliento-dragon', tmp: 'frio', r: 'En las tabernas del reino solo se sirve frío, para que el poder del dragón no despierte antes de tiempo.', i: 'Café, jugo de naranja, granadina y tabasco.' },
        { n: 'Néctar Druida de la Bruma Esmeralda y la Luna Roja', p: 6000, f: 'nectar-druida', tmp: 'frio', r: 'El druida no quiso escribir nada por aquí.', i: 'Té matcha, leche y mermelada de frutillas de la casa.' },
        { n: 'Beso de Hada', p: 5300, f: 'beso-hada', tmp: 'cal', r: 'Dicen que un beso de hada despierta la primavera incluso en los inviernos más duros.', i: 'Infusión de hibisco, rosa mosqueta y lavanda, syrup de frutilla y leche.' },
        { n: 'Espejo de Galadriel', p: 5800, f: 'galadriel', tmp: 'cal', r: 'Como el espejo élfico, revela sus capas una a una.', i: 'Café, leche, coco, menta y leche condensada.' },
        { n: 'Sol Negro Vikingo', p: 5000, f: 'sol-negro', tmp: 'cal', r: 'El antiguo símbolo germánico del ocaso de los dioses y el Ragnarök.', i: 'Espresso doble, naranja, canela, clavo de olor y panela.' },
        { n: 'Tesoro de Odín', p: 5300, f: 'tesoro-odin', tmp: 'cal', r: 'El mayor tesoro de Odín no era el oro: era esta leche dorada que da fuerza y claridad.', i: 'Leche vegetal, cúrcuma, canela, jengibre, cardamomo, clavo de olor y pimienta negra.' },
        { n: 'Peste Negra', p: 5600, f: 'peste-negra', tmp: 'cal', r: 'Oscura y poderosa, se servía en tabernas y castillos para encender el ánimo en los días sombríos.', i: 'Espresso simple, cacao, syrup de vino navegado e infusión de saúco.' },
        { n: 'Yule Ancestral', p: 5500, f: 'yule', tmp: 'frio', r: 'Inspirada en Yule, la antigua fiesta del solsticio. Suave, especiada y ceremonial.', i: 'Espresso doble, leche, cardamomo y miel.' },
        { n: 'El Caldero del Leprechaun', p: 5800, f: 'caldero-leprechaun', tmp: 'cal', r: 'Donde termina el arcoíris aguarda un caldero rebosante de oro.', i: 'Chocolate caliente espeso con medallones de chocolate fundido y cacao, marshmallows y cinta ácida arcoíris.' } ] },
    { id: 'boticario', t: 'El boticario de la bruja', nota: 'Tres pociones de hierbas, $4.000 cada una. Elige la que tu cuerpo, corazón o alma necesite hoy.', platos: [
        { n: 'Mandrágora', p: 4000, f: 'mandragora', tmp: 'frio', nuevo: 1, r: 'Para enraizar el cuerpo y volver al centro.', i: 'Té negro, miel, jugo de naranja, canela y cardamomo.' },
        { n: 'Belladona', p: 4000, f: 'belladonna', tmp: 'frio', nuevo: 1, r: 'Para endulzar el corazón en los días que lo necesitan.', i: 'Té blanco, lavanda, butterfly pea, hibisco y frutillas.' },
        { n: 'Artemisa', p: 4000, f: 'artemisa', tmp: 'frio', nuevo: 1, r: 'Para despertar el alma y despejar la mente.', i: 'Té de jazmín, jengibre, menta, boldo, cedrón, panela y limón.' } ] },
    { id: 'te', t: 'Té e infusiones', lista: [
      ['Té o infusión', 2400, 'Variedades Twinings'],
      ['Té chai', 2500, 'Té negro, canela, cardamomo, clavo de olor, pimienta negra y jengibre. Preparación de la casa.'],
      ['Infusión del gnomo', 2500, 'Boldo, salvia, limón y jengibre.'],
      ['Chai latte', 3900], ['Matcha', 5000], ['Matcha latte', 5500] ] },
    { id: 'frias', t: 'Bebidas frías', platos: [
        { n: 'Frappuccino', p: 5200, f: 'frappuccino', tmp: 'frio', i: 'Tradicional, mocha o frappé de frutilla. Café, leche, hielo, vainilla y chantilly.' },
        { n: 'Kombucha Biloba', p: 5500, f: 'kombucha', tmp: 'frio', r: 'Brebaje vivo, fermentado con hierbas, raíces y hongos adaptógenos.', i: 'Momentum (mate, romero, mandarina, cordyceps), Zen (boldo, melena de león, lavanda, melisa) o Elixir (cúrcuma, jengibre, miel, reishi).' } ],
      lista: [
        ['Café helado', 5500, 'Café, leche, helado de vainilla y chantilly.'],
        ['Limonada', 4000, 'Tradicional o con jengibre.'],
        ['Jugo natural', 4000, 'Naranja, frutilla, arándano, naranja-zanahoria-cúrcuma o manzana-apio-chía.'],
        ['Agua', 2200, 'Con o sin gas.'],
        ['Bebida', 2200, 'Coca-Cola, Coca-Cola sin azúcar, Pap, Limón Soda o Kem.'] ] }
  ],
  dulces: [
    { id: 'tortas', t: 'Tortas y pasteles', platos: [
        { n: 'Pie de limón', p: 3900, f: 'pie-limon', i: 'Crema de limón con suave merengue suizo, sobre base crocante de mantequilla.' },
        { n: 'Tartaleta de frutos rojos', p: 3900, f: 'tartaleta-frutos-rojos', i: 'Rellena con pastelera y frutos del bosque.' },
        { n: 'Kuchen de manzana', p: 3500, f: 'kuchen-manzana', i: 'Trozos de manzana y canela sobre base crujiente de mantequilla, con migas dulces.' },
        { n: 'Cheesecake de frutilla', p: 4500, f: 'cheesecake-frutilla', i: 'Cremoso, con base de galleta y cobertura de frutillas.' },
        { n: 'Tartaleta Manjarate', p: 3900, f: 'tartaleta-manjarate', i: 'Rellena con manjar y ganache de chocolate, bañada en chocolate crocante y botones de manjar.' } ] },
    { id: 'galletas', t: 'Galletas y bollería', platos: [
        { n: 'Reino Fungi', p: 4000, f: 'reino-fungi', i: 'Dos galletas honguito rellenas de arándano y bañadas en chocolate blanco.' },
        { n: '¡Jengi!', p: 2000, f: 'jengi', i: 'Galleta de jengibre, canela y clavo de olor.' },
        { n: 'Galleta chips de chocolate', p: 1500, f: 'galleta-chips', i: 'Galleta artesanal con chips de chocolate.' },
        { n: 'Rollo de canela', p: 3200, f: 'rollo-canela', i: 'Masa hojaldrada con un sutil relleno dulce de canela.' },
        { n: 'Medialuna', p: 1500, f: 'medialuna', i: 'Medialuna dulce tradicional.' },
        { n: 'Medialuna chocolate Dubái', p: 2500, f: 'medialuna-dubai', i: 'Bañada en crema de chocolate y pistacho, con frutos secos.' },
        { n: 'Medialuna manjar', p: 2500, f: 'medialuna-manjar', i: 'Rellena con cremoso manjar.' },
        { n: 'Medialuna bañada en chocolate', p: 2100, f: 'medialuna-chocolate', i: 'Chocolate negro y frutos secos.' } ] },
    { id: 'croissant-dulce', t: 'Croissants dulces', platos: [
        { n: 'Banquete de Shrek', p: 5500, f: 'banquete-shrek', r: 'Indómito y valiente, para el gusto por lo intenso.', i: 'Croissant, Nutella, frutilla, salsa de chocolate y frutos secos.' },
        { n: 'Fiona', p: 5000, f: 'fiona', r: 'Dulce, fuerte y distinta, como los finales que no se parecen a los cuentos.', i: 'Croissant, mermelada de naranja, queso crema y mix de frutos secos.' },
        { n: 'Miel del Castillo', p: 5000, f: 'miel-castillo', r: 'Desde las torres más altas, una receta suave y noble.', i: 'Croissant, frutilla, crema chantilly, miel y azúcar flor.' } ] }
  ],
  salados: [
    { id: 'castillo', t: 'Especialidad del castillo', destacado: {
        n: 'Cajita Medieval Feliz', p: 10400, nuevo: 'Nueva receta', fotos: ['cajita-feliz'],
        relato: 'En un reino muy muy lejano, donde los ogros y los burros parlantes comen mejor que los príncipes. Porque el verdadero "y vivieron felices por siempre" se logra sin cebolla ni picante.',
        opciones: [['Incluye', 'Fajita de pollo apanado, lechuga, tomate, cebolla morada, tocino y mayonesa casera, más nachos con salsa de queso y un arma sorpresa.']] } },
    { id: 'sandwich', t: 'Sándwiches medievales', nota: 'Todos en pan ciabatta.', platos: [
        { n: 'Mushu Sando', p: 8900, f: 'mushu-sando', nuevo: 1, r: 'Un diminuto dragón guardián que cambió el destino de toda una dinastía.', i: 'Pollo teriyaki, mix de hojas, cebollín, gari (jengibre encurtido) y mayonesa teriyaki.' },
        { n: 'Casa Targaryen', p: 9500, f: 'casa-targaryen', r: 'Fuego, ambición y dragones dominando el cielo.', i: 'Carne desmechada, queso derretido, tocino y salsa de mostaza y miel.' },
        { n: 'Ragnar Lothbrok', p: 8900, f: 'ragnar', r: 'Honor vikingo y viajes sin retorno por mares desconocidos.', i: 'Salmón ahumado, queso crema, mix de lechuga, cebolla morada, alcaparras y mostaza.' },
        { n: 'Festín de Legolas', p: 8900, f: 'legolas', veg: 1, r: 'Así celebran los elfos del Bosque Negro: con lo que entrega la tierra.', i: 'Mix de lechuga, falafel, champiñones y pimentón salteados, tomate asado y pesto.' },
        { n: 'Botín de Robin Hood', p: 8900, f: 'robin-hood', r: 'Cerdo, cerveza, queso y frutos de los huertos ingleses: una cena para los héroes de Sherwood.', i: 'Pulpa de cerdo a la cerveza, salsa de manzana y tomillo, queso fundido y cebolla morada encurtida.' } ] },
    { id: 'huerto', t: 'Ofrendas del huerto', platos: [
        { n: 'Puertos de Catán', p: 8000, f: 'catan', r: 'Donde el comercio florece y una buena decisión inclina toda la partida.', i: 'Salmón ahumado, bolitas de queso crema, mix de lechuga, cebolla morada y alcaparras.' },
        { n: 'Jardines de Carcassonne', p: 7300, f: 'carcassonne', veg: 1, r: 'Los campos son los que más puntos entregan al final.', i: 'Champiñones salteados, mix de lechugas, pimentón, tomate y pesto.' },
        { n: 'Relatos de Dixit', p: 7500, f: 'dixit', r: 'Cada carta cuenta una historia distinta según quien la mire.', i: 'Mix de lechugas, tomate, zanahoria, queso crema y pollo.' } ] },
    { id: 'croissant-taberna', t: 'Croissants de taberna', platos: [
        { n: 'Espíritu de Mérida', p: 5500, f: 'merida', r: 'Con arco en mano, desafió tradiciones y eligió su propio destino.', i: 'Croissant, tocino y queso derretido.' },
        { n: 'Amor de Arwen', p: 5200, f: 'arwen', veg: 1, r: 'Elegante y cautivadora, como quien deja la eternidad por amor.', i: 'Croissant, queso crema, albahaca y tomate.' } ] },
    { id: 'huevos', t: 'Huevos de dragón', nota: 'Pailas acompañadas de pan de masa madre saborizado.', platos: [
        { n: 'Fosa de Berk', p: 6500, f: 'berk', veg: 1, r: 'En Berk los dragones se entrenan con constancia, empezando por un buen desayuno.', i: '4 huevos revueltos.' },
        { n: 'Tesoro de Smaug', p: 6800, f: 'smaug', veg: 1, r: 'Bajo la Montaña Solitaria duerme un dragón rodeado de oro.', i: '3 huevos revueltos, tomate y albahaca.' },
        { n: 'Pabellón Dothraki', p: 7700, f: 'dothraki', r: 'Para los encuentros rudos y sin adornos antes de la batalla.', i: '3 huevos revueltos, champiñones y tocino.' } ] }
  ]
};

// Primero lo más característico de la casa: las pociones con foto
CARTA.bebestibles = ['alquimista', 'boticario', 'cafe', 'filtrado', 'te', 'frias'].map(id => CARTA.bebestibles.find(s => s.id === id));
