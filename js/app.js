document.addEventListener('DOMContentLoaded', () => {
    cargarCategorias();

    document.getElementById('categorias').addEventListener('change', (e) => {
        const categoriaSeleccionada = e.target.value;
        cargarProductos(categoriaSeleccionada);
    });
});

function cargarCategorias() {
    const listaCategorias = document.getElementById('categorias');

fetch('https://dummyjson.com/recipes/tags')
    .then(respuesta => respuesta.json())
    .then(categorias => {

        categorias.forEach(categoria => {
        listaCategorias.appendChild(
        new Option(categoria, categoria)
            );
        });

        cargarProductos(categorias[0]);
        });
}

function cargarProductos(categoria) {
    const listaProducto = document.getElementById('listaProductos');

fetch(`https://dummyjson.com/recipes/tag/${categoria}`)
    .then(respuesta => respuesta.json())
    .then(datos => {

    listaProducto.innerHTML = '';

    datos.recipes.forEach(producto => {

        const tarjetaProducto = document.createElement('div');
        tarjetaProducto.classList.add('card');

    tarjetaProducto.innerHTML = `
        <img src="${producto.image}" alt="${producto.name}">
            <div>
            <h1 class="card-text-title">${producto.name}</h1>
            <h4>Cocina: ${producto.cuisine}</h4>
            <h4>dificultad : ${producto.difficulty}</h4>
            <p>ingredientes: ${producto.ingredients}</p>
            <p>instruciones: ${producto.instructions}</p>
            </div>
            `;

            listaProducto.appendChild(tarjetaProducto);
        });
    });
}