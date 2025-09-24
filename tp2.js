// ===========================================
// TRABAJO PRACTICO INTEGRADOR - MÓDULO 2
// Sistema de Gestión de Biblioteca
// ===========================================

// ===================== 1. ESTRUCTURA DE DATOS =====================

// Array de libros con 10 libros de ejemplo
let libros = [
    {id: 1, titulo: "Efecto Dominó", autor: "Nell", fecha: 2013, genero: "Thriller psicológico", disponible: true},
    {id: 2, titulo: "LDELI", autor: "Nell", fecha: 2014, genero: "Chick scream", disponible: true},
    {id: 3, titulo: "Descubrimientos al descubierto", autor: "Nell", fecha: 2015, genero: "Aventura", disponible: true},
    {id: 4, titulo: "Nueva Dirección Nueva Pesadilla", autor: "Nell", fecha: 2016, genero: "Drama", disponible: true},
    {id: 5, titulo: "Magia Mania Maldad", autor: "Nell", fecha: 2017, genero: "Realismo mágico", disponible: true},
    {id: 6, titulo: "La Hermandad Al Palo", autor: "Nell", fecha: 2018, genero: "Ciencia ficción", disponible: true},
    {id: 7, titulo: "Fundamentos Conurbanísticos", autor: "Nell", fecha: 2019, genero: "Ensayo", disponible: true},
    {id: 8, titulo: "Fundamentos Angelicales Aplicados a la Cotidianeidad", autor: "Nell", fecha: 2020, genero: "Ensayo", disponible: true},
    {id: 9, titulo: "Manual de Estrategias Ruludas", autor: "Nell", fecha: 2021, genero: "Guía", disponible: true},
    {id: 10, titulo: "Secretos del Cielo Adolescente", autor: "Nell", fecha: 2022, genero: "Novela", disponible: true},
];

// Array de usuarios con 5 usuarios de ejemplo
let usuarios = [
    {id: 1, nombre: "Marian", email: "ladivadenordelta@email.com", librosPrestados: []},
    {id: 2, nombre: "Marce", email: "marcenoestraidor@email.com", librosPrestados: []},
    {id: 3, nombre: "Hernan", email: "hernanprietcke@email.com", librosPrestados: []},
    {id: 4, nombre: "Analia", email: "Analia1998@email.com", librosPrestados: []},
    {id: 5, nombre: "Malena", email: "sicante@email.com", librosPrestados: []},
];

// ===================== 2. FUNCIONES DE GESTIÓN DE LIBROS =====================

// a) Agregar libro
function agregarLibro(id, titulo, autor, fecha, genero) {
    libros.push({id, titulo, autor, fecha, genero, disponible: true});
}

// b) Buscar libro por criterio
function buscarLibro(criterio, valor) {
    let resultados = [];
    for (let libro of libros) {
        if (libro[criterio] && libro[criterio].toString().toLowerCase() === valor.toString().toLowerCase()) {
            resultados.push(libro);
        }
    }
    return resultados;
}

// c) Ordenar libros (bubble sort)
function ordenarLibros(criterio) {
    let n = libros.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (libros[j][criterio] > libros[j + 1][criterio]) {
                let temp = libros[j];
                libros[j] = libros[j + 1];
                libros[j + 1] = temp;
            }
        }
    }
    console.log("Libros ordenados por " + criterio + ":", libros);
}

// d) Borrar libro
function borrarLibro(id) {
    libros = libros.filter(libro => libro.id !== id);
}

// ===================== 3. GESTIÓN DE USUARIOS =====================

// a) Registrar usuario
function registrarUsuario(nombre, email) {
    let id = usuarios.length ? usuarios[usuarios.length - 1].id + 1 : 1;
    usuarios.push({id, nombre, email, librosPrestados: []});
}

// b) Mostrar todos los usuarios
function mostrarTodosLosUsuarios() {
    return usuarios;
}

// c) Buscar usuario por email
function buscarUsuario(email) {
    return usuarios.find(usuario => usuario.email.toLowerCase() === email.toLowerCase());
}

// d) Borrar usuario
function borrarUsuario(nombre, email) {
    usuarios = usuarios.filter(usuario => !(usuario.nombre === nombre && usuario.email === email));
}

// ===================== 4. SISTEMA DE PRÉSTAMOS =====================

// a) Prestar libro
function prestarLibro(idLibro, idUsuario) {
    let libro = libros.find(lib => lib.id === idLibro);
    let usuario = usuarios.find(u => u.id === idUsuario);
    if (libro && libro.disponible && usuario) {
        libro.disponible = false;
        usuario.librosPrestados.push(idLibro);
        console.log(`El libro "${libro.titulo}" fue prestado a ${usuario.nombre}`);
    } else {
        console.log("No se puede prestar el libro (ya está prestado o usuario no existe)");
    }
}

// b) Devolver libro
function devolverLibro(idLibro, idUsuario) {
    let libro = libros.find(lib => lib.id === idLibro);
    let usuario = usuarios.find(u => u.id === idUsuario);
    if (libro && usuario && usuario.librosPrestados.includes(idLibro)) {
        libro.disponible = true;
        usuario.librosPrestados = usuario.librosPrestados.filter(id => id !== idLibro);
        console.log(`El libro "${libro.titulo}" fue devuelto por ${usuario.nombre}`);
    } else {
        console.log("No se puede devolver el libro (usuario o libro incorrecto)");
    }
}

// ===================== 5. REPORTES =====================

function generarReporteLibros() {
    let totalLibros = libros.length;
    let librosPrestados = libros.filter(lib => !lib.disponible).length;

    // Cantidad por género
    let librosPorGenero = libros.reduce((acc, lib) => {
        acc[lib.genero] = (acc[lib.genero] || 0) + 1;
        return acc;
    }, {});

    // Libro más antiguo y más nuevo
    let fechas = libros.map(lib => lib.fecha);
    let libroAntiguo = libros.find(lib => lib.fecha === Math.min(...fechas));
    let libroNuevo = libros.find(lib => lib.fecha === Math.max(...fechas));

    console.log("REPORTE DE LIBROS:");
    console.log("Total de libros:", totalLibros);
    console.log("Libros prestados:", librosPrestados);
    console.log("Libros por género:", librosPorGenero);
    console.log("Libro más antiguo:", libroAntiguo);
    console.log("Libro más nuevo:", libroNuevo);
}

// ===================== 6. IDENTIFICACIÓN AVANZADA DE LIBROS =====================

function librosConPalabrasEnTitulo() {
    let resultado = libros.filter(lib => /^[A-Za-z]+\s[A-Za-z]+/.test(lib.titulo));
    let titulos = resultado.map(lib => lib.titulo);
    console.log("Libros con más de una palabra en el título:", titulos);
    return titulos;
}

// ===================== 7. CÁLCULOS ESTADÍSTICOS =====================

function calcularEstadisticas() {
    let fechas = libros.map(lib => lib.fecha);
    let promedio = fechas.reduce((a, b) => a + b, 0) / fechas.length;

    // Fecha más frecuente
    let freq = {};
    fechas.forEach(fecha => freq[fecha] = (freq[fecha] || 0) + 1);
    let fechaFrecuente = Object.keys(freq).reduce((a, b) => freq[a] > freq[b] ? a : b);

    let diferencia = Math.max(...fechas) - Math.min(...fechas);

    console.log("ESTADÍSTICAS DE LIBROS:");
    console.log("Promedio de fechas:", promedio.toFixed(2));
    console.log("Fecha más frecuente:", fechaFrecuente);
    console.log("Diferencia entre libro más antiguo y más nuevo:", diferencia);
}

// ===================== 8. MANEJO DE CADENAS =====================

function normalizarDatos() {
    libros = libros.map(lib => ({...lib, titulo: lib.titulo.toUpperCase(), autor: lib.autor.trim()}));
    usuarios = usuarios.map(u => ({...u, email: u.email.toLowerCase()}));
    console.log("Datos normalizados.");
}

// ===================== 9. INTERFAZ DE USUARIO POR CONSOLA =====================

function menuPrincipal() {
    let opcion;
    do {
        opcion = prompt(
            "MENU PRINCIPAL:\n" +
            "1. Agregar libro\n" +
            "2. Buscar libro\n" +
            "3. Ordenar libros\n" +
            "4. Borrar libro\n" +
            "5. Registrar usuario\n" +
            "6. Mostrar usuarios\n" +
            "7. Buscar usuario\n" +
            "8. Borrar usuario\n" +
            "9. Prestar libro\n" +
            "10. Devolver libro\n" +
            "11. Generar reporte de libros\n" +
            "12. Libros con más de una palabra en título\n" +
            "13. Calcular estadísticas\n" +
            "14. Normalizar datos\n" +
            "0. Salir"
        );

        switch(opcion) {
            case "1":
                let id = parseInt(prompt("ID del libro:"));
                let titulo = prompt("Título:");
                let autor = prompt("Autor:");
                let fecha = parseInt(prompt("Fecha:"));
                let genero = prompt("Género:");
                agregarLibro(id, titulo, autor, fecha, genero);
                break;
            case "2":
                let criterio = prompt("Buscar por (titulo, autor, genero):");
                let valor = prompt("Valor a buscar:");
                console.log(buscarLibro(criterio, valor));
                break;
            case "3":
                let criterioOrden = prompt("Ordenar por (titulo, fecha):");
                ordenarLibros(criterioOrden);
                break;
            case "4":
                let idBorrar = parseInt(prompt("ID del libro a borrar:"));
                borrarLibro(idBorrar);
                break;
            case "5":
                let nombre = prompt("Nombre del usuario:");
                let email = prompt("Email:");
                registrarUsuario(nombre, email);
                break;
            case "6":
                console.log(mostrarTodosLosUsuarios());
                break;
            case "7":
                let emailBuscar = prompt("Email del usuario a buscar:");
                console.log(buscarUsuario(emailBuscar));
                break;
            case "8":
                let nombreBorrar = prompt("Nombre del usuario:");
                let emailBorrar = prompt("Email del usuario:");
                borrarUsuario(nombreBorrar, emailBorrar);
                break;
            case "9":
                let idLibroPrestar = parseInt(prompt("ID del libro:"));
                let idUsuarioPrestar = parseInt(prompt("ID del usuario:"));
                prestarLibro(idLibroPrestar, idUsuarioPrestar);
                break;
            case "10":
                let idLibroDevolver = parseInt(prompt("ID del libro:"));
                let idUsuarioDevolver = parseInt(prompt("ID del usuario:"));
                devolverLibro(idLibroDevolver, idUsuarioDevolver);
                break;
            case "11":
                generarReporteLibros();
                break;
            case "12":
                librosConPalabrasEnTitulo();
                break;
            case "13":
                calcularEstadisticas();
                break;
            case "14":
                normalizarDatos();
                break;
            case "0":
                console.log("Saliendo del sistema...");
                break;
            default:
                console.log("Opción inválida.");
        }
    } while(opcion !== "0");
}

// Para arrancar el menú en consola, descomentar la siguiente línea:
// menuPrincipal();