// Clase que representa cada aplicación de la tienda.
class Aplicacion {
  constructor(nombre, desarrollador, tamano, estado) {
    this.id = Date.now() + Math.random();
    this.nombre = nombre;
    this.desarrollador = desarrollador;
    this.tamano = Number(tamano);
    this.estado = estado;
  }

  // Cambia entre los dos estados posibles.
  cambiarEstado() {
    this.estado = this.estado === "Instalada" ? "No instalada" : "Instalada";
  }
}

// Clase que administra la colección de aplicaciones.
class TiendaSoftware {
  constructor() {
    this.aplicaciones = [];
  }

  agregarAplicacion(aplicacion) {
    this.aplicaciones.push(aplicacion);
  }

  eliminarAplicacion(id) {
    this.aplicaciones = this.aplicaciones.filter(app => app.id !== id);
  }

  buscarAplicacion(id) {
    return this.aplicaciones.find(app => app.id === id);
  }

  contarInstaladas() {
    return this.aplicaciones.filter(app => app.estado === "Instalada").length;
  }
}

// Instancia principal de la tienda.
const tienda = new TiendaSoftware();

// Elementos del HTML.
const formulario = document.getElementById("formulario-aplicacion");
const lista = document.getElementById("lista-aplicaciones");
const totalAplicaciones = document.getElementById("total-aplicaciones");
const contadorListado = document.getElementById("contador-listado");
const mensajeVacio = document.getElementById("mensaje-vacio");
const botonContar = document.getElementById("boton-contar");

// Escucha el envío del formulario y crea un nuevo objeto Aplicacion.
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const desarrollador = document.getElementById("desarrollador").value.trim();
  const tamano = Number(document.getElementById("tamano").value);
  const estado = document.getElementById("estado").value;

  if (!nombre || !desarrollador || !Number.isFinite(tamano) || tamano <= 0) {
    alert("Completá todos los campos con datos válidos.");
    return;
  }

  const nuevaAplicacion = new Aplicacion(nombre, desarrollador, tamano, estado);
  tienda.agregarAplicacion(nuevaAplicacion);

  formulario.reset();
  renderizarAplicaciones();
});

// Dibuja nuevamente las tarjetas según el contenido actual de la tienda.
function renderizarAplicaciones() {
  lista.innerHTML = "";

  tienda.aplicaciones.forEach((app) => {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    const cabecera = document.createElement("div");
    cabecera.className = "tarjeta-cabecera";

    const icono = document.createElement("div");
    icono.className = "aplicacion-icono";
    icono.textContent = app.nombre.charAt(0).toUpperCase();

    const estado = document.createElement("span");
    estado.className = `estado ${app.estado === "Instalada" ? "instalada" : "no-instalada"}`;
    estado.textContent = app.estado;

    cabecera.append(icono, estado);

    const titulo = document.createElement("h3");
    titulo.textContent = app.nombre;

    const desarrollador = document.createElement("p");
    desarrollador.className = "desarrollador";
    desarrollador.textContent = `Desarrollador: ${app.desarrollador}`;

    const detalles = document.createElement("div");
    detalles.className = "detalles";
    detalles.textContent = `Tamaño: ${app.tamano} MB`;

    const acciones = document.createElement("div");
    acciones.className = "acciones";

    const botonEstado = document.createElement("button");
    botonEstado.type = "button";
    botonEstado.className = "boton boton-estado";
    botonEstado.textContent = "Cambiar estado";
    botonEstado.addEventListener("click", () => {
      const aplicacion = tienda.buscarAplicacion(app.id);
      if (aplicacion) {
        aplicacion.cambiarEstado();
        renderizarAplicaciones();
      }
    });

    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.className = "boton boton-eliminar";
    botonEliminar.textContent = "Eliminar";
    botonEliminar.addEventListener("click", () => {
      tienda.eliminarAplicacion(app.id);
      renderizarAplicaciones();
    });

    acciones.append(botonEstado, botonEliminar);
    tarjeta.append(cabecera, titulo, desarrollador, detalles, acciones);
    lista.appendChild(tarjeta);
  });

  totalAplicaciones.textContent = tienda.aplicaciones.length;
  contadorListado.textContent =
    `${tienda.aplicaciones.length} ${tienda.aplicaciones.length === 1 ? "aplicación" : "aplicaciones"}`;
  mensajeVacio.hidden = tienda.aplicaciones.length > 0;
}

// Cuenta y muestra cuántas aplicaciones están instaladas.
botonContar.addEventListener("click", () => {
  const cantidad = tienda.contarInstaladas();
  alert(`Actualmente hay ${cantidad} aplicación(es) instalada(s).`);
});

// Estado inicial de la interfaz.
renderizarAplicaciones();
