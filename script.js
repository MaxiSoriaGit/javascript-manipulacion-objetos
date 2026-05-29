// 1. INYECCIÓN DE BOOTSTRAP DESDE EL SCRIPT
// Creamos el enlace de CSS de Bootstrap dinámicamente
const bootstrapLink = document.createElement('link');
bootstrapLink.rel = 'stylesheet';
bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css';
document.head.appendChild(bootstrapLink);

// 2. DATOS DE LOS PERSONAJES (Simulación de API según las fuentes) [2, 5]
let personajes = [
    {
        "id": 1,
        "name": "Goku",
        "ki": "60.000.000",
        "maxKi": "90 Septillion",
        "race": "Saiyan",
        "gender": "Male",
        "description": "El protagonista de la serie, conocido por su gran poder y personalidad amigable. Originalmente enviado a la Tierra como un infante volador con la misión de conquistarla. Sin embargo, el caer por un barranco le proporcionó un brutal golpe que si bien casi lo mata, este alteró su memoria y anuló todos los instintos violentos de su especie, lo que lo hizo crecer con un corazón puro y bondadoso, pero conservando todos los poderes de su raza. No obstante, en la nueva continuidad de Dragon Ball se establece que él fue enviado por sus padres a la Tierra con el objetivo de sobrevivir a toda costa a la destrucción de su planeta por parte de Freeza. Más tarde, Kakarot, ahora conocido como Son Goku, se convertiría en el príncipe consorte del monte Fry-pan y líder de los Guerreros Z, así como el mayor defensor de la Tierra y del Universo 7, logrando mantenerlos a salvo de la destrucción en innumerables ocasiones, a pesar de no considerarse a sí mismo como un héroe o salvador.",
        "image": "https://dragonball-api.com/characters/goku_normal.webp",
        "affiliation": "Z Fighter",
        "deletedAt": null
    },
    {
        "id": 2,
        "name": "Vegeta",
        "ki": "54.000.000",
        "maxKi": "19.84 Septillion",
        "race": "Saiyan",
        "gender": "Male",
        "description": "Príncipe de los Saiyans, inicialmente un villano, pero luego se une a los Z Fighters. A pesar de que a inicios de Dragon Ball Z, Vegeta cumple un papel antagónico, poco después decide rebelarse ante el Imperio de Freeza, volviéndose un aliado clave para los Guerreros Z. Con el paso del tiempo llegaría a cambiar su manera de ser, optando por permanecer y vivir en la Tierra para luchar a su lado contra las inminentes adversidades que superar. Junto con Piccolo, él es de los antiguos enemigos de Goku que ha evolucionando al pasar de ser un villano y antihéroe, a finalmente un héroe a lo largo del transcurso de la historia, convirtiéndose así en el deuteragonista de la serie.",
        "image": "https://dragonball-api.com/characters/vegeta_normal.webp",
        "affiliation": "Z Fighter",
        "deletedAt": null
    },
    {
        "id": 3,
        "name": "Piccolo",
        "ki": "2.000.000",
        "maxKi": "500.000.000",
        "race": "Namekian",
        "gender": "Male",
        "description": "Es un namekiano que surgió tras ser creado en los últimos momentos de vida de su padre, siendo su actual reencarnación. Aunque en un principio fue el archienemigo de Son Goku, con el paso del tiempo fue haciéndose menos malvado hasta finalmente convertirse en un ser bondadoso y miembro de los Guerreros Z. A través del tiempo, también comenzó a tomarle cariño a su discípulo Son Gohan, a quien veía como una especie de \"vástago\" y formando un lazo de amistad con este.",
        "image": "https://dragonball-api.com/characters/picolo_normal.webp",
        "affiliation": "Z Fighter",
        "deletedAt": null
    },
    {
        "id": 4,
        "name": "Bulma",
        "ki": "0",
        "maxKi": "0",
        "race": "Human",
        "gender": "Female",
        "description": "Bulma es la protagonista femenina de la serie manga Dragon Ball y sus adaptaciones al anime Dragon Ball, Dragon Ball Z, Dragon Ball Super y Dragon Ball GT. Es hija del Dr. Brief y su esposa Panchy, hermana menor de Tights y una gran amiga de Son Goku con quien inicia la búsqueda de las Esferas del Dragón. En Dragon Ball Z tuvo a Trunks, primogénito de quien sería su esposo Vegeta, a su hija Bra[3] y su hijo adulto del tiempo alterno Trunks del Futuro Alternativo.",
        "image": "https://dragonball-api.com/characters/bulma.webp",
        "affiliation": "Z Fighter",
        "deletedAt": null
    },
    {
        "id": 5,
        "name": "Freezer",
        "ki": "530.000",
        "maxKi": "52.71 Septillion",
        "race": "Frieza Race",
        "gender": "Male",
        "description": "Freezer es el tirano espacial y el principal antagonista de la saga de Freezer.",
        "image": "https://dragonball-api.com/characters/Freezer.webp",
        "affiliation": "Army of Frieza",
        "deletedAt": null
    },
    {
        "id": 6,
        "name": "Zarbon",
        "ki": "20.000",
        "maxKi": "30.000",
        "race": "Frieza Race",
        "gender": "Male",
        "description": "Zarbon es uno de los secuaces de Freezer y un luchador poderoso.",
        "image": "https://dragonball-api.com/characters/zarbon.webp",
        "affiliation": "Army of Frieza",
        "deletedAt": null
    },
    {
        "id": 7,
        "name": "Dodoria",
        "ki": "18.000",
        "maxKi": "20.000",
        "race": "Frieza Race",
        "gender": "Male",
        "description": "Dodoria es otro secuaz de Freezer conocido por su brutalidad.",
        "image": "https://dragonball-api.com/characters/dodoria.webp",
        "affiliation": "Army of Frieza",
        "deletedAt": null
    },
    {
        "id": 8,
        "name": "Ginyu",
        "ki": "9.000",
        "maxKi": "25.000",
        "race": "Frieza Race",
        "gender": "Male",
        "description": "Ginyu es el líder del la élite de mercenarios de mayor prestigio del Ejército de Freeza, la cual lleva el nombre de Fuerzas Especiales Ginew en su honor[9].",
        "image": "https://dragonball-api.com/characters/ginyu.webp",
        "affiliation": "Army of Frieza",
        "deletedAt": null
    },
    {
        "id": 9,
        "name": "Celula",
        "ki": "250.000.000",
        "maxKi": "5 Billion",
        "race": "Android",
        "gender": "Male",
        "description": "Cell conocido como Célula en España, es un bioandroide creado por la computadora del Dr. Gero, quien vino del futuro de la línea 3 con la intención de vengarse de Goku por haber acabado con el Ejército del Listón Rojo, y con ello el sueño de todo villano: dominar el mundo. Es el antagonista principal del Arco de los Androides y Cell.",
        "image": "https://dragonball-api.com/characters/celula.webp",
        "affiliation": "Freelancer",
        "deletedAt": null
    },
    {
        "id": 10,
        "name": "Gohan",
        "ki": "45.000.000",
        "maxKi": "40 septillion",
        "race": "Saiyan",
        "gender": "Male",
        "description": "Son Gohanda en su tiempo en España, o simplemente Gohan en Hispanoamérica, es uno de los personajes principales de los arcos argumentales de Dragon Ball Z, Dragon Ball Super y Dragon Ball GT. Es un mestizo entre saiyano y humano terrícola. Es el primer hijo de Son Goku y Chi-Chi, hermano mayor de Son Goten, esposo de Videl y padre de Pan.",
        "image": "https://dragonball-api.com/characters/gohan.webp",
        "affiliation": "Z Fighter",
        "deletedAt": null
    }
]



// 3. REFERENCIAS Y MAQUETACIÓN INICIAL [6]
const root = document.getElementById('root');
root.innerHTML = `
    <div class="container text-center mt-5">
        <h1>Personajes de Dragon Ball</h1>
        <button id="btn-cargar" class="btn btn-info border-dark my-3">Ver todos los personajes</button>
        <div id="row-container" class="row justify-content-center"></div>
    </div>
`;

const btnCargar = document.getElementById('btn-cargar');
const rowContainer = document.getElementById('row-container');

// 4. FUNCIÓN PARA RENDERIZAR LAS CARTAS [3, 7, 8]
const cargarPersonajes = (arreglo) => {
    rowContainer.innerHTML = ""; // Limpiamos el contenedor antes de cargar [9]
    
    arreglo.forEach(personaje => {
        // Usamos backticks para insertar HTML con clases de Bootstrap [10, 11]
        // Se agrega un 'data-id' para identificar al personaje en eventos [12, 13]
        rowContainer.innerHTML += `
            <div class="col-md-3 mb-4 card-col" data-id="${personaje.id}">
                <div class="card shadow-sm h-100">
                    <img src="${personaje.image}" class="card-img-top" alt="${personaje.name}" style="height: 250px; width: 100%; object-fit: contain; background-color: #f8f9fa;">
                    <div class="card-body">
                        <h5 class="card-title">${personaje.name}</h5>
                        <p class="card-text">Raza: ${personaje.race}</p>
                        <button class="btn btn-primary btn-ver-mas">Ver más</button>
                        <button class="btn btn-danger btn-eliminar">Eliminar</button>
                    </div>
                </div>
            </div>
        `;
    });
};

// 5. EVENTOS [4, 14]
// Evento para el botón principal
btnCargar.addEventListener('click', () => {
    cargarPersonajes(personajes);
});

// Delegación de eventos para los botones dentro de las cartas [4, 15]
rowContainer.addEventListener('click', (e) => {
    // Buscar el contenedor más cercano con el ID del personaje [13, 16]
    const colElement = e.target.closest('.card-col');
    if (!colElement) return;
    
    const id = parseInt(colElement.dataset.id); // Extraemos el ID [13, 17]

    // Lógica para ELIMINAR [18, 19]
    if (e.target.classList.contains('btn-eliminar')) {
        // Filtramos el arreglo para quitar el personaje [19]
        personajes = personajes.filter(p => p.id !== id);
        // Removemos el elemento del DOM [16, 20]
        colElement.remove();
        console.log("Personaje eliminado. Lista restante:", personajes);
    }

    // Lógica para VER MÁS [15, 21]
    if (e.target.classList.contains('btn-ver-mas')) {
        const encontrado = personajes.find(p => p.id === id); // Buscamos en el arreglo [21, 22]
        if (encontrado) {
            alert(`Descripción de ${encontrado.name}: ${encontrado.description}`); // Mostramos información [23]
        }
    }
});