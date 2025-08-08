// Contador de solicitudes
let solicitudes = 2;

function actualizarSolicitudes() {
    document.querySelector('#solicitudes-contador').textContent = solicitudes;
}

// Contador de conexiones
let conexiones = 500;
function actualizarConexiones() {
    document.querySelector('#conexiones-contador').textContent = conexiones;
}

// boton aceptar
document.querySelectorAll('.accept').forEach(btn => {
    btn.addEventListener('click', () => {
        if (solicitudes > 0) {
            solicitudes--;
            conexiones++;
            actualizarSolicitudes();
            actualizarConexiones();
        }
    });
});

// boton deny
document.querySelectorAll('.deny').forEach(btn => {
    btn.addEventListener('click', () => {
        if (solicitudes > 0) {
            solicitudes--;
            actualizarSolicitudes();
            
        }
    });
});

// Función para eliminar la solicitud
function eliminarSolicitud(boton) {
    const solicitud = boton.parentElement;
    solicitud.remove();
}

// Asignar la función a los botones de aceptar y rechazar
document.querySelectorAll('.accept, .deny').forEach(btn => {
    btn.addEventListener('click', function() {
        eliminarSolicitud(this);
    });
});

// Inicializar contadores al cargar
actualizarConexiones();
actualizarSolicitudes();

// hover en el boton cerrar sesion
const botonCerrarSesion = document.querySelector('.logout');
botonCerrarSesion.addEventListener('mouseover', () => {
    botonCerrarSesion.style.backgroundColor = '#31b6bbff'; // Cambia el color de fondo al pasar el mouse
});

botonCerrarSesion.addEventListener('mouseout', () => {
    botonCerrarSesion.style.backgroundColor = '#39c3e6'; // Restaura el color original al quitar el mouse
});


document.querySelector('#editar-perfil').addEventListener('click', function() {
    // Selecciona los elementos del perfil
    const nombre = document.querySelector('#nombre-perfil');
    const ubicacion = document.querySelector('#ubicacion-perfil');
    const titulo = document.querySelector('#titulo-perfil');
    const descripcion = document.querySelector('#descripcion-perfil');

    // Pide al usuario los nuevos valores
    const nuevoNombre = prompt('Editar nombre:', nombre.textContent);
    if (nuevoNombre) nombre.textContent = nuevoNombre;

    const nuevaUbicacion = prompt('Editar ubicación:', ubicacion.textContent);
    if (nuevaUbicacion) ubicacion.textContent = nuevaUbicacion;

    const nuevoTitulo = prompt('Editar título:', titulo.textContent);
    if (nuevoTitulo) titulo.textContent = nuevoTitulo;

    const nuevaDescripcion = prompt('Editar descripción:', descripcion.textContent);
    if (nuevaDescripcion) descripcion.textContent = nuevaDescripcion;
});