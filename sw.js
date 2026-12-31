/* Jaris: guarda la aplicación entera en el dispositivo para que funcione sin conexión.
   montar_aplicacion.py pone aquí la versión y la lista de archivos cada vez que se monta.
   Cuando cambia la versión, el navegador baja la edición nueva sola y avisa en la página.
   Los audios descargados van en otra caché aparte, «audios-jaris», que esto no borra (parte 3c). */
'use strict';
const VERSION = '007ceb923949';
const CACHE = 'jaris-' + VERSION;
const ARCHIVOS = [
"./",
"./app.css",
"./app.js",
"./aprender.js",
"./audios.js",
"./buscar.js",
"./buzon.js",
"./calendario-datos.js",
"./calendario.js",
"./cancionero.js",
"./contenido/audios.json",
"./contenido/cancionero.json",
"./contenido/ch001.html",
"./contenido/ch002.html",
"./contenido/ch003.html",
"./contenido/ch004.html",
"./contenido/ch005.html",
"./contenido/ch006.html",
"./contenido/ch007.html",
"./contenido/ch008.html",
"./contenido/ch009.html",
"./contenido/ch010.html",
"./contenido/ch011.html",
"./contenido/ch012.html",
"./contenido/ch013.html",
"./contenido/ch014.html",
"./contenido/ch015.html",
"./contenido/ch016.html",
"./contenido/ch017.html",
"./contenido/ch018.html",
"./contenido/ch019.html",
"./contenido/ch020.html",
"./contenido/ch021.html",
"./contenido/ch022.html",
"./contenido/ch023.html",
"./contenido/ch024.html",
"./contenido/ch025.html",
"./contenido/ch026.html",
"./contenido/ch027.html",
"./contenido/ch028.html",
"./contenido/ch029.html",
"./contenido/ch030.html",
"./contenido/ch031.html",
"./contenido/ch032.html",
"./contenido/ch033.html",
"./contenido/ch034.html",
"./contenido/ch035.html",
"./contenido/ch036.html",
"./contenido/ch037.html",
"./contenido/ch038.html",
"./contenido/ch039.html",
"./contenido/ch040.html",
"./contenido/ch041.html",
"./contenido/ch042.html",
"./contenido/ch043.html",
"./contenido/ch044.html",
"./contenido/ch045.html",
"./contenido/ch046.html",
"./contenido/ch047.html",
"./contenido/ch048.html",
"./contenido/ch049.html",
"./contenido/ch050.html",
"./contenido/ch051.html",
"./contenido/ch052.html",
"./contenido/ch053.html",
"./contenido/ch054.html",
"./contenido/ch055.html",
"./contenido/ch056.html",
"./contenido/ch057.html",
"./contenido/ch058.html",
"./contenido/ch059.html",
"./contenido/ch060.html",
"./contenido/ch061.html",
"./contenido/ch062.html",
"./contenido/ch063.html",
"./contenido/descargas.json",
"./contenido/diario.json",
"./contenido/lecturas.json",
"./contenido/libro.json",
"./contenido/oraculo.json",
"./contenido/partituras.json",
"./contenido/que-hacer.json",
"./despertar.js",
"./diario.js",
"./favoritos.js",
"./iconos/icono-180.png",
"./iconos/icono-192.png",
"./iconos/icono-32.png",
"./iconos/icono-512.png",
"./img/file0.jpg",
"./img/file1.jpg",
"./img/file10.jpg",
"./img/file100.jpg",
"./img/file101.jpg",
"./img/file102.jpg",
"./img/file103.jpg",
"./img/file104.jpg",
"./img/file105.jpg",
"./img/file106.jpg",
"./img/file107.jpg",
"./img/file108.jpg",
"./img/file109.jpg",
"./img/file11.jpg",
"./img/file110.jpg",
"./img/file111.jpg",
"./img/file112.jpg",
"./img/file113.jpg",
"./img/file114.jpg",
"./img/file115.jpg",
"./img/file116.jpg",
"./img/file117.jpg",
"./img/file118.jpg",
"./img/file119.jpg",
"./img/file12.jpg",
"./img/file120.jpg",
"./img/file121.jpg",
"./img/file122.jpg",
"./img/file123.jpg",
"./img/file124.jpg",
"./img/file125.jpg",
"./img/file126.jpg",
"./img/file127.jpg",
"./img/file128.jpg",
"./img/file129.jpg",
"./img/file13.jpg",
"./img/file130.jpg",
"./img/file131.jpg",
"./img/file132.jpg",
"./img/file133.jpg",
"./img/file134.jpg",
"./img/file135.jpg",
"./img/file136.jpg",
"./img/file137.jpg",
"./img/file138.jpg",
"./img/file139.jpg",
"./img/file14.jpg",
"./img/file140.jpg",
"./img/file141.jpg",
"./img/file142.jpg",
"./img/file143.jpg",
"./img/file144.jpg",
"./img/file145.jpg",
"./img/file146.jpg",
"./img/file147.jpg",
"./img/file148.jpg",
"./img/file149.jpg",
"./img/file15.jpg",
"./img/file150.jpg",
"./img/file151.jpg",
"./img/file152.jpg",
"./img/file153.jpg",
"./img/file154.jpg",
"./img/file155.jpg",
"./img/file156.jpg",
"./img/file157.jpg",
"./img/file158.jpg",
"./img/file159.jpg",
"./img/file16.jpg",
"./img/file160.jpg",
"./img/file161.jpg",
"./img/file162.jpg",
"./img/file163.jpg",
"./img/file164.jpg",
"./img/file165.jpg",
"./img/file166.jpg",
"./img/file167.jpg",
"./img/file168.jpg",
"./img/file169.jpg",
"./img/file17.jpg",
"./img/file170.jpg",
"./img/file171.jpg",
"./img/file172.jpg",
"./img/file173.jpg",
"./img/file174.jpg",
"./img/file175.jpg",
"./img/file176.jpg",
"./img/file177.jpg",
"./img/file178.jpg",
"./img/file179.jpg",
"./img/file18.jpg",
"./img/file19.jpg",
"./img/file2.jpg",
"./img/file20.jpg",
"./img/file21.jpg",
"./img/file22.jpg",
"./img/file23.jpg",
"./img/file24.jpg",
"./img/file25.jpg",
"./img/file26.jpg",
"./img/file27.jpg",
"./img/file28.jpg",
"./img/file29.jpg",
"./img/file3.jpg",
"./img/file30.jpg",
"./img/file31.jpg",
"./img/file32.jpg",
"./img/file33.jpg",
"./img/file34.jpg",
"./img/file35.jpg",
"./img/file36.jpg",
"./img/file37.jpg",
"./img/file38.jpg",
"./img/file39.jpg",
"./img/file4.jpg",
"./img/file40.jpg",
"./img/file41.jpg",
"./img/file42.jpg",
"./img/file43.jpg",
"./img/file44.jpg",
"./img/file45.jpg",
"./img/file46.jpg",
"./img/file47.jpg",
"./img/file48.jpg",
"./img/file49.jpg",
"./img/file5.jpg",
"./img/file50.jpg",
"./img/file51.jpg",
"./img/file52.jpg",
"./img/file53.jpg",
"./img/file54.jpg",
"./img/file55.jpg",
"./img/file56.jpg",
"./img/file57.jpg",
"./img/file58.jpg",
"./img/file59.jpg",
"./img/file6.jpg",
"./img/file60.jpg",
"./img/file61.jpg",
"./img/file62.jpg",
"./img/file63.jpg",
"./img/file64.jpg",
"./img/file65.jpg",
"./img/file66.jpg",
"./img/file67.jpg",
"./img/file68.jpg",
"./img/file69.jpg",
"./img/file7.jpg",
"./img/file70.jpg",
"./img/file71.jpg",
"./img/file72.jpg",
"./img/file73.jpg",
"./img/file74.jpg",
"./img/file75.jpg",
"./img/file76.jpg",
"./img/file77.jpg",
"./img/file78.jpg",
"./img/file79.jpg",
"./img/file8.jpg",
"./img/file80.jpg",
"./img/file81.jpg",
"./img/file82.jpg",
"./img/file83.jpg",
"./img/file84.jpg",
"./img/file85.jpg",
"./img/file86.jpg",
"./img/file87.jpg",
"./img/file88.jpg",
"./img/file89.jpg",
"./img/file9.jpg",
"./img/file90.jpg",
"./img/file91.jpg",
"./img/file92.jpg",
"./img/file93.jpg",
"./img/file94.jpg",
"./img/file95.jpg",
"./img/file96.jpg",
"./img/file97.jpg",
"./img/file98.jpg",
"./img/file99.jpg",
"./img/fondo-movil.jpg",
"./img/fondo.jpg",
"./img/oraculo-apolo.jpg",
"./img/oraculo-pitia.jpg",
"./img/presentacion.jpg",
"./index.html",
"./manifest.webmanifest",
"./maximas.js",
"./necesito.js",
"./noche.js",
"./oraculo.js",
"./presentacion.js",
"./sugerencias.js"
];
const HUELLAS = {
"./app.css": "89eff24024d0c17a",
"./app.js": "6fbfd2669bfef50e",
"./aprender.js": "d2868baccd598ff7",
"./audios.js": "4cecd74823137009",
"./buscar.js": "63abdb33e09a2628",
"./buzon.js": "754d02c7ca3440c0",
"./calendario-datos.js": "8f380e2f16005987",
"./calendario.js": "8388226785078c65",
"./cancionero.js": "55dec4eae6d789b0",
"./contenido/audios.json": "e86da583ba048683",
"./contenido/cancionero.json": "f40526d8234d3d73",
"./contenido/ch001.html": "86839e27cb6c0fbe",
"./contenido/ch002.html": "eeb00e60b209a3df",
"./contenido/ch003.html": "eb034da8d651bc56",
"./contenido/ch004.html": "71e56bc74d45cbfb",
"./contenido/ch005.html": "d963e5f6b27c9307",
"./contenido/ch006.html": "f8add30a87165d5b",
"./contenido/ch007.html": "324d0a945685a3d4",
"./contenido/ch008.html": "ae38cadea53e6989",
"./contenido/ch009.html": "b8d8e031cba402f5",
"./contenido/ch010.html": "8d3a800b5fb2d893",
"./contenido/ch011.html": "b965260ef0d13b98",
"./contenido/ch012.html": "1d035f4b75a918cf",
"./contenido/ch013.html": "53a5fd49c44aa200",
"./contenido/ch014.html": "b8b80ae1b4dca93f",
"./contenido/ch015.html": "e0e1149eb561ba67",
"./contenido/ch016.html": "39cc1355b74c2994",
"./contenido/ch017.html": "21fe915b13344960",
"./contenido/ch018.html": "064b39caf5579fb2",
"./contenido/ch019.html": "0367b05b4c13ba67",
"./contenido/ch020.html": "6c103ba1f40725b2",
"./contenido/ch021.html": "5f96bcac993dec7a",
"./contenido/ch022.html": "e6dd0403c050d352",
"./contenido/ch023.html": "22f27e55a7087289",
"./contenido/ch024.html": "8fb341f7ee8c0376",
"./contenido/ch025.html": "40c52d2934b39b67",
"./contenido/ch026.html": "75dee2b35efbaecb",
"./contenido/ch027.html": "4353e70c2dabfd6f",
"./contenido/ch028.html": "34e1101115dd74af",
"./contenido/ch029.html": "0779ea82eef0ea9b",
"./contenido/ch030.html": "b2d85c1ced4221ab",
"./contenido/ch031.html": "be66a106e8bf43ee",
"./contenido/ch032.html": "c57529d5d1b62913",
"./contenido/ch033.html": "fe09dcaaa8dc3cb8",
"./contenido/ch034.html": "9248febae78fc306",
"./contenido/ch035.html": "71083499e858b1af",
"./contenido/ch036.html": "da657aac5cd4091e",
"./contenido/ch037.html": "47edf858a7d22f62",
"./contenido/ch038.html": "06249f1d73b5c60a",
"./contenido/ch039.html": "5dbbdfa180dfb0b1",
"./contenido/ch040.html": "eb918137722f6325",
"./contenido/ch041.html": "e61a1a25d1e1159d",
"./contenido/ch042.html": "ce180b0eaf08fbb7",
"./contenido/ch043.html": "a782d7faa59ca459",
"./contenido/ch044.html": "d44da727bff3a42b",
"./contenido/ch045.html": "ed9212ced7d4cd28",
"./contenido/ch046.html": "b798117fa8a0cca8",
"./contenido/ch047.html": "e93057959e9dbce2",
"./contenido/ch048.html": "5ecb8506de8b60b4",
"./contenido/ch049.html": "e8927146fef5c15b",
"./contenido/ch050.html": "7800519ca3b2efdc",
"./contenido/ch051.html": "1c6a7c1ef03a2b30",
"./contenido/ch052.html": "e308967b449badcc",
"./contenido/ch053.html": "00fc7c7da42d9384",
"./contenido/ch054.html": "4150232a15ef7ec1",
"./contenido/ch055.html": "49c88beb70767080",
"./contenido/ch056.html": "ab8a306cb874673d",
"./contenido/ch057.html": "e54b83b54d58c619",
"./contenido/ch058.html": "5bde63db07329747",
"./contenido/ch059.html": "935d7e17bff5ddf5",
"./contenido/ch060.html": "e48790a3bacf2e94",
"./contenido/ch061.html": "9cc7c2a89e5df9a2",
"./contenido/ch062.html": "24d3ae86313ba75c",
"./contenido/ch063.html": "6d2c23d121aa5d7f",
"./contenido/descargas.json": "0b8778c25906b077",
"./contenido/diario.json": "93072f4b8cfd1023",
"./contenido/lecturas.json": "c0417a627ddd7ab1",
"./contenido/libro.json": "a7914eff93caed0a",
"./contenido/oraculo.json": "a89caf9a90517e3d",
"./contenido/partituras.json": "6124a1be386e9760",
"./contenido/que-hacer.json": "bc4faf2a17ab01af",
"./despertar.js": "e6df53f4332940f4",
"./diario.js": "2a0e4d1d168fdc25",
"./favoritos.js": "57c4cb82adea7f15",
"./iconos/icono-180.png": "ecf8f819a16cec35",
"./iconos/icono-192.png": "28c5efa7c299d3ee",
"./iconos/icono-32.png": "3b65cce9c180fc73",
"./iconos/icono-512.png": "0f1341b30325a2d5",
"./img/file0.jpg": "3d160ab75833efc3",
"./img/file1.jpg": "9ceb997062c8cead",
"./img/file10.jpg": "818ada2622222b4f",
"./img/file100.jpg": "6c4fae31251cd531",
"./img/file101.jpg": "e14c6dd786b5cde6",
"./img/file102.jpg": "74124867c48d429f",
"./img/file103.jpg": "1c91d334bf6f1f70",
"./img/file104.jpg": "9d77ce942572b9d1",
"./img/file105.jpg": "8a09ba41c72133dd",
"./img/file106.jpg": "87e1ec902a0903f3",
"./img/file107.jpg": "5f37bbbd307f55db",
"./img/file108.jpg": "b789b68649625cab",
"./img/file109.jpg": "1310c117c69218b6",
"./img/file11.jpg": "cd6398211ea665f7",
"./img/file110.jpg": "7893879f2cbf44da",
"./img/file111.jpg": "090dfe07a3eea86e",
"./img/file112.jpg": "f28dd10d5fab9fd7",
"./img/file113.jpg": "6d0d6bad3393a45f",
"./img/file114.jpg": "7373c9465e3e1712",
"./img/file115.jpg": "83c42b207a6577b8",
"./img/file116.jpg": "2e29bc58fd6b4b53",
"./img/file117.jpg": "6bcdcf3542e674c5",
"./img/file118.jpg": "5d95bbc976b40b66",
"./img/file119.jpg": "c955a40948958680",
"./img/file12.jpg": "94f616980d1a71b7",
"./img/file120.jpg": "1f617e9e7484952c",
"./img/file121.jpg": "f9ef42dd33b32d04",
"./img/file122.jpg": "c3fafddd1c83a5e9",
"./img/file123.jpg": "8c38c275faabfad3",
"./img/file124.jpg": "81fca46265cda9c6",
"./img/file125.jpg": "dce7fb6b39a5e367",
"./img/file126.jpg": "5ea64ad070960951",
"./img/file127.jpg": "050af6a70758620e",
"./img/file128.jpg": "b4d0bb924ae39ecf",
"./img/file129.jpg": "210f2cf6463c894b",
"./img/file13.jpg": "f8093b41afd0e0e4",
"./img/file130.jpg": "a4cd6f7f4c6007a1",
"./img/file131.jpg": "27c772aad96a81ee",
"./img/file132.jpg": "d1f883139ff608df",
"./img/file133.jpg": "ef5c3842d738eaa4",
"./img/file134.jpg": "19a4f93a283c842b",
"./img/file135.jpg": "c62d5ea569ad4aff",
"./img/file136.jpg": "ec3912d13e973316",
"./img/file137.jpg": "db3cd8c584a9e7cb",
"./img/file138.jpg": "8af3e27cffd5b963",
"./img/file139.jpg": "7dca709c119a86da",
"./img/file14.jpg": "0a18387ec0c1bace",
"./img/file140.jpg": "72d5d58ccf433eee",
"./img/file141.jpg": "ab7795f347ba2bd5",
"./img/file142.jpg": "e6befb4ad27f3de0",
"./img/file143.jpg": "baffc5929d73980b",
"./img/file144.jpg": "be4519330f254342",
"./img/file145.jpg": "f763725d4e79ebe8",
"./img/file146.jpg": "40139c81c359a931",
"./img/file147.jpg": "f6d8ae9b4778d805",
"./img/file148.jpg": "bf2398c9f1401e5c",
"./img/file149.jpg": "55b36300e90cd80a",
"./img/file15.jpg": "4d4944edf628c2da",
"./img/file150.jpg": "7dbd2601d903ed43",
"./img/file151.jpg": "42e94b0e3afa5cd0",
"./img/file152.jpg": "cb2b1c09fff5205e",
"./img/file153.jpg": "56c8a5db7413756b",
"./img/file154.jpg": "0029ed2fd87098dc",
"./img/file155.jpg": "2bf50884bec4adaf",
"./img/file156.jpg": "141525f5eddb6305",
"./img/file157.jpg": "2f835e74555ce058",
"./img/file158.jpg": "36b0b0f48c1b4721",
"./img/file159.jpg": "963af13ba85df60f",
"./img/file16.jpg": "c02da824e7313490",
"./img/file160.jpg": "f3b69057eea254b2",
"./img/file161.jpg": "2289ad2360b28fe8",
"./img/file162.jpg": "06e78654d0e61bfc",
"./img/file163.jpg": "165f095c8c23300e",
"./img/file164.jpg": "f24065781da4b6ed",
"./img/file165.jpg": "38910fb78f50ab6d",
"./img/file166.jpg": "4c97d649e2143dc7",
"./img/file167.jpg": "9bde572987575ee2",
"./img/file168.jpg": "6949647af18a24de",
"./img/file169.jpg": "835233e57b425132",
"./img/file17.jpg": "d9fcca17ef0a5e43",
"./img/file170.jpg": "76d1d0afeddc5425",
"./img/file171.jpg": "65f82ea3f0251476",
"./img/file172.jpg": "181e426cfbc1a6e2",
"./img/file173.jpg": "23449af96e85b42a",
"./img/file174.jpg": "289de3d2339440af",
"./img/file175.jpg": "a72346d64d721aa0",
"./img/file176.jpg": "ae4b6ae11a38fa46",
"./img/file177.jpg": "172c52777db29d78",
"./img/file178.jpg": "ed178f1a3785c251",
"./img/file179.jpg": "c98795c9cf7e95f3",
"./img/file18.jpg": "d5fa0f909934beaa",
"./img/file19.jpg": "58265f95835754f1",
"./img/file2.jpg": "7397325eade7765e",
"./img/file20.jpg": "8946f97770bf6b9e",
"./img/file21.jpg": "d2463699af125a5f",
"./img/file22.jpg": "0dc6cf7f543aa85c",
"./img/file23.jpg": "5107bbf3058de044",
"./img/file24.jpg": "d50d8f7c055591ce",
"./img/file25.jpg": "b15691aa656fe7c5",
"./img/file26.jpg": "410d1e0efe84f2a3",
"./img/file27.jpg": "be444b0450af627f",
"./img/file28.jpg": "67493850e00607a4",
"./img/file29.jpg": "1f7deb442c45b33a",
"./img/file3.jpg": "c0d791fe4efe2234",
"./img/file30.jpg": "39ec8d077dffe7f7",
"./img/file31.jpg": "6d4d04e7dae33acc",
"./img/file32.jpg": "be1cd7cfbbae4a23",
"./img/file33.jpg": "9d02d15683b16155",
"./img/file34.jpg": "d16575e70dae7f39",
"./img/file35.jpg": "d2aa46dd9a823d4b",
"./img/file36.jpg": "713ef60f8cb64d2a",
"./img/file37.jpg": "9a3e7b7786a85878",
"./img/file38.jpg": "08842e3f83721c50",
"./img/file39.jpg": "af02e0017d77459b",
"./img/file4.jpg": "0243a6e40a926b2e",
"./img/file40.jpg": "8a2ea44c70a0bb53",
"./img/file41.jpg": "0b7d9437e62761ae",
"./img/file42.jpg": "a93eddb998b9884a",
"./img/file43.jpg": "a9d1294d95406a67",
"./img/file44.jpg": "305831c7f8ad81c6",
"./img/file45.jpg": "36176bef0849c75e",
"./img/file46.jpg": "804208bcef20d0c4",
"./img/file47.jpg": "a74bccd351fb9dd7",
"./img/file48.jpg": "5cb845faaca9b7ad",
"./img/file49.jpg": "9315454bb3721a80",
"./img/file5.jpg": "63130a49a66b3a2f",
"./img/file50.jpg": "4e53478b22bdf2a9",
"./img/file51.jpg": "372ce3cb998334be",
"./img/file52.jpg": "ba7f5cfeb91f5574",
"./img/file53.jpg": "2aa8b6d31cea8465",
"./img/file54.jpg": "4f068eede81a380a",
"./img/file55.jpg": "7a1a70b23362187d",
"./img/file56.jpg": "32d933db2f95647d",
"./img/file57.jpg": "6bd6bd09167ccf58",
"./img/file58.jpg": "f53fae3a1723b75c",
"./img/file59.jpg": "8b41485bbcc11d3c",
"./img/file6.jpg": "7d830fef68932a3e",
"./img/file60.jpg": "e1f99c924a7bf90f",
"./img/file61.jpg": "d30f5c5c963bdd27",
"./img/file62.jpg": "fbd7f906b0961d4c",
"./img/file63.jpg": "7f26a032322a2566",
"./img/file64.jpg": "ec7498e7b14b8f0b",
"./img/file65.jpg": "b86dcf7065107eb6",
"./img/file66.jpg": "aabff2757f814ddf",
"./img/file67.jpg": "79fdd6446d916e9b",
"./img/file68.jpg": "a7701121a68875e3",
"./img/file69.jpg": "795cd96f56f75ff1",
"./img/file7.jpg": "cb6fda50f7d3459b",
"./img/file70.jpg": "fcc5e698441de2be",
"./img/file71.jpg": "512b8ca215c6922b",
"./img/file72.jpg": "a2c7887f7a874b2c",
"./img/file73.jpg": "1af36c4ae739e84f",
"./img/file74.jpg": "c9fbc7c5a38c19b3",
"./img/file75.jpg": "d08881085875f6da",
"./img/file76.jpg": "bb0ada44b2e744b2",
"./img/file77.jpg": "c5ad31a910402857",
"./img/file78.jpg": "4c6fd43d76022cde",
"./img/file79.jpg": "4e0e3a148aca6cf7",
"./img/file8.jpg": "95dce18d6b320658",
"./img/file80.jpg": "a1ea98486c32d3c9",
"./img/file81.jpg": "b096421179ade6a9",
"./img/file82.jpg": "3f609236616f3e09",
"./img/file83.jpg": "393f5c326a67389e",
"./img/file84.jpg": "fad98dbf24f7a04e",
"./img/file85.jpg": "a6e202dbfbaef6c8",
"./img/file86.jpg": "21d587211f29bd93",
"./img/file87.jpg": "b0296bcec4f14f28",
"./img/file88.jpg": "0d4e5c2514bf7404",
"./img/file89.jpg": "beae0a735e77be16",
"./img/file9.jpg": "1c7c6d274d9c0735",
"./img/file90.jpg": "fd2b672477e95cd7",
"./img/file91.jpg": "b0415ece80cd8d32",
"./img/file92.jpg": "682f5b1215bfe85f",
"./img/file93.jpg": "8ef87abed0a5f07c",
"./img/file94.jpg": "ebee0797f9f34b8d",
"./img/file95.jpg": "c0afc40b288e9cae",
"./img/file96.jpg": "fdace896ab28daef",
"./img/file97.jpg": "5717cd655453609b",
"./img/file98.jpg": "2f0e3be6733c07eb",
"./img/file99.jpg": "fa146416f1680036",
"./img/fondo-movil.jpg": "5287d46dea6c7d7a",
"./img/fondo.jpg": "8d39cf90e83e2b73",
"./img/oraculo-apolo.jpg": "915c0e20f1861912",
"./img/oraculo-pitia.jpg": "6fb0cd139d598f00",
"./img/presentacion.jpg": "65620f3a776dacf2",
"./index.html": "c6c3cd2b9a248fec",
"./manifest.webmanifest": "87243ca71a6ae20d",
"./maximas.js": "c6114a255ec99a38",
"./necesito.js": "5e76184cf064561b",
"./noche.js": "ee5bb18de18b5cd9",
"./oraculo.js": "4550ba690970e6c3",
"./presentacion.js": "17b6cb9a4cbabe72",
"./sugerencias.js": "9685d6939fdbb540",
"./": "c6c3cd2b9a248fec"
};

/* Sesión C12: antes se guardaba todo de golpe (cache.addAll): si UN archivo fallaba, la edición nueva
   entera no se instalaba y la aplicación se quedaba en la vieja sin decir nada. Ahora se guarda archivo a
   archivo, con reintentos. Solo los imprescindibles (la página, los estilos, los programas y libro.json)
   pueden parar la instalación; si falla otro (una ilustración, un capítulo), la edición nueva se instala
   igual y ese archivo se baja de internet la primera vez que haga falta. */
function imprescindible(a) {
  return a === './' || /^\.\/[^\/]+\.(html|css|js|webmanifest)$/.test(a) || a === './contenido/libro.json';
}
/* 31 dic 2026: antes, cada edición bajaba otra vez los casi 300 archivos (27 MB), aunque solo cambiara uno. En el móvil
   tardaba tanto que, si se cerraba Jaris, no terminaba y no avisaba. Ahora, lo que no ha cambiado (misma huella) se
   copia de la edición que ya está guardada, y solo se baja lo nuevo. */
async function copiarSiEsIgual(cache, a, anteriores) {
  try {
    if (!HUELLAS[a]) return false;
    for (const vieja of anteriores) {
      const r = await vieja.match(a);
      if (!r) continue;
      const resumen = await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer());
      const huella = Array.from(new Uint8Array(resumen)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
      if (huella.slice(0, 16) === HUELLAS[a]) { await cache.put(a, r); return true; }
    }
  } catch (e) { /* si no se puede copiar, se baja */ }
  return false;
}
async function guardarUno(cache, a) {
  for (let intento = 0; intento < 3; intento++) {
    try {
      const r = await fetch(new Request(a, { cache: 'reload' }));
      if (r.ok) { await cache.put(a, r); return true; }
    } catch (e) { /* se reintenta */ }
    await new Promise(function (listo) { setTimeout(listo, 800 * (intento + 1)); });
  }
  return false;
}
async function guardarEdicion() {
  const cache = await caches.open(CACHE);
  const pendientes = [];
  for (const a of ARCHIVOS) if (!(await cache.match(a))) pendientes.push(a);   // lo de un intento anterior ya está
  /* libro.json, el primero: así la página sabe enseguida si la edición trae novedades y puede avisar */
  pendientes.sort(function (x, y) { return (y === './contenido/libro.json') - (x === './contenido/libro.json'); });
  const anteriores = [];
  for (const nombre of await caches.keys()) if (nombre.indexOf('jaris-') === 0 && nombre !== CACHE) anteriores.push(await caches.open(nombre));
  const fallidos = [];
  let i = 0;
  async function trabajar() {   // de seis en seis: casi 300 descargas a la vez pueden fallar en el móvil
    while (i < pendientes.length) {
      const a = pendientes[i++];
      if (!(await copiarSiEsIgual(cache, a, anteriores)) && !(await guardarUno(cache, a))) fallidos.push(a);
    }
  }
  await Promise.all([trabajar(), trabajar(), trabajar(), trabajar(), trabajar(), trabajar()]);
  const graves = fallidos.filter(imprescindible);
  if (graves.length) throw new Error('No se han podido guardar: ' + graves.join(', '));
  return fallidos;
}

self.addEventListener('install', function (evento) {
  evento.waitUntil((async function () {
    const fallidos = await guardarEdicion();
    /* Una edición nueva NO se pone sola mientras Jaris está abierta (así no se mezclan las dos):
       espera a que la persona pulse «Abrir la edición nueva» (mensaje «activar»), o a que cierre
       Jaris y la vuelva a abrir. La primera vez que se instala se pone enseguida. */
    const ventanas = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
    ventanas.forEach(function (v) { v.postMessage({ tipo: 'guardada', version: VERSION, sinGuardar: fallidos.length }); });
  })());
});

self.addEventListener('message', function (evento) {
  if (evento.data && evento.data.tipo === 'activar') self.skipWaiting();
});

self.addEventListener('activate', function (evento) {
  evento.waitUntil((async function () {
    for (const nombre of await caches.keys()) {
      if (nombre.indexOf('jaris-') === 0 && nombre !== CACHE) await caches.delete(nombre);
    }
    await self.clients.claim();
  })());
});

async function porTrozos(respuesta, rango) {
  const datos = await respuesta.blob();
  const total = datos.size, tipo = respuesta.headers.get('Content-Type') || 'audio/mpeg';
  const m = rango && /bytes=(\d*)-(\d*)/.exec(rango);
  if (!m) return new Response(datos, { status: 200, headers: { 'Content-Type': tipo, 'Content-Length': String(total), 'Accept-Ranges': 'bytes' } });
  let ini, fin;
  if (m[1] === '') { ini = Math.max(0, total - Number(m[2])); fin = total - 1; }
  else { ini = Number(m[1]); fin = m[2] === '' ? total - 1 : Math.min(Number(m[2]), total - 1); }
  if (ini > fin || ini >= total) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
  return new Response(datos.slice(ini, fin + 1), { status: 206, headers: { 'Content-Type': tipo, 'Accept-Ranges': 'bytes',
    'Content-Range': 'bytes ' + ini + '-' + fin + '/' + total, 'Content-Length': String(fin - ini + 1) } });
}

self.addEventListener('fetch', function (evento) {
  if (evento.request.method !== 'GET') return;
  const url = new URL(evento.request.url);
  if (url.origin !== self.location.origin) return;
  /* Audios: si está descargado (caché «audios-jaris»), se sirve desde el dispositivo, por trozos
     («Range»), para que Safari lo reproduzca y se pueda avanzar; si no, por internet. */
  if (url.pathname.indexOf('/audios/') >= 0) {
    evento.respondWith((async function () {
      try {
        const cache = await caches.open('audios-jaris');
        const guardado = (await cache.match(url.href)) || (url.search ? null : await cache.match(evento.request, { ignoreSearch: true }));
        if (guardado) return await porTrozos(guardado, evento.request.headers.get('range'));
      } catch (e) { /* se prueba por internet */ }
      return fetch(evento.request);
    })());
    return;
  }
  evento.respondWith((async function () {
    const cache = await caches.open(CACHE);
    const guardado = await cache.match(evento.request, { ignoreSearch: true });
    if (guardado) return guardado;
    if (evento.request.mode === 'navigate') {
      const inicio = await cache.match('./');
      if (inicio) return inicio;
    }
    const respuesta = await fetch(evento.request);
    /* Sesión C12: un archivo de la edición que no se pudo guardar al instalarla se guarda ahora */
    const rel = './' + decodeURIComponent(url.pathname.slice(new URL(self.registration.scope).pathname.length));
    if (respuesta.ok && ARCHIVOS.indexOf(rel) >= 0) {
      try { await cache.put(rel, respuesta.clone()); } catch (e) { /* sin sitio: se leerá con internet */ }
    }
    return respuesta;
  })());
});
